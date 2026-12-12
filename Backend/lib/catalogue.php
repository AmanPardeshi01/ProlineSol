<?php
/**
 * Public catalogue: active groups with their active products.
 * Brand names are shown only when the brand is flagged as authorised.
 */
function public_image_url(?string $path): ?string
{
    if ($path === null || $path === '') {
        return null;
    }
    return rtrim((string) config('app.public_base'), '/') . '/' . ltrim($path, '/');
}

function catalogue_public(): array
{
    $groups = db_all(
        'SELECT id, slug, title, icon, summary, image_path FROM product_groups
          WHERE active = 1 ORDER BY sort_order, id'
    );
    $products = db_all(
        'SELECT p.group_id, p.public_id, p.name, p.description, p.part_number, p.brand,
                p.brand_authorised, p.lead_time, p.image_path
           FROM products p JOIN product_groups g ON g.id = p.group_id
          WHERE p.active = 1 AND g.active = 1
          ORDER BY p.sort_order, p.id'
    );

    $byGroup = [];
    foreach ($products as $p) {
        $byGroup[(int) $p['group_id']][] = [
            'id' => $p['public_id'],
            'name' => $p['name'],
            'description' => $p['description'],
            'image' => public_image_url($p['image_path']),
            'partNumber' => $p['part_number'] ?: null,
            'brand' => (int) $p['brand_authorised'] === 1 ? ($p['brand'] ?: null) : null,
            'leadTime' => $p['lead_time'] ?: null,
        ];
    }

    $out = [];
    foreach ($groups as $g) {
        $out[] = [
            'slug' => $g['slug'],
            'title' => $g['title'],
            'icon' => $g['icon'],
            'summary' => $g['summary'],
            'image' => public_image_url($g['image_path']),
            'products' => $byGroup[(int) $g['id']] ?? [],
        ];
    }
    return $out;
}
