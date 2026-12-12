# Proline backend

This folder contains the PHP and MySQL backend for the Proline storefront and the staff admin. It runs on Hostinger Single web hosting, alongside the static storefront in `public_html/`.

## Folder layout

| Path | Purpose |
| --- | --- |
| `api/` | Public JSON endpoints used by the storefront: catalogue, order, enquiry |
| `admin/` | Staff admin pages (login, dashboard, orders, enquiries, products, settings, users, audit log) |
| `lib/` | Shared PHP code: database, authentication, validation, audit, uploads, settings |
| `sql/` | Database schema and the initial product catalogue |
| `uploads/` | Product and category images uploaded from the admin. PHP execution is disabled here |
| `config/` | Created by the installer. Holds database credentials and the app secret. Never publish this folder |
| `install.php` | One-time installer. Delete it after installation |

## Requirements

PHP 8.3 with the `pdo_mysql`, `fileinfo`, `mbstring` and `openssl` extensions. In hPanel, open Advanced, then PHP Configuration, select PHP 8.3 for the domain, and confirm these extensions are enabled. MySQL or MariaDB is provided by the hosting plan.

## Installation on Hostinger

1. In hPanel, open Databases, then MySQL Databases. Create a database and a database user, grant the user all privileges on that database, and note the host name, database name, user name and password.
2. Upload the contents of this folder to `public_html/backend/` using the File Manager or FTP. Upload the folder contents, not the folder itself, so that `public_html/backend/install.php` exists.
3. Open `https://your-domain.com/backend/install.php` in a browser. Enter the database details, the company name, the notification email (new orders and enquiries are sent here), and the first owner account with a password of at least 12 characters.
4. The installer creates the tables, the owner account, the default settings and the 50-product catalogue. It writes `config/config.php` and `config/install.lock`, then attempts to delete itself. Confirm that `install.php` is gone. If it remains, delete it manually.
5. Sign in at `https://your-domain.com/backend/admin/login.php`. Open Settings and confirm the company details, then open Users and add each staff member with the role they need.

The installer creates `config/` if it is missing, so the PHP process must be allowed to write to the backend folder. If it cannot create or write the config, create `backend/config/`, set its permission to 755 in File Manager, and run the installer again.

## Security checklist

Keep `app.cors_origins` empty in production. The storefront and the backend share one domain, so cross-origin access is not needed. Do not expose the `config/`, `lib/` or `sql/` folders; the included `.htaccess` blocks them, but confirm by opening `https://your-domain.com/backend/config/config.php`, which should return a 403 or 404. Enable HTTPS in hPanel and keep the redirect to HTTPS on. Use a strong, unique password for each staff account, and disable accounts that no longer need access rather than deleting them, so that the audit log remains readable.

## Staff notifications

New orders and enquiries are sent to the notification email address using PHP `mail()`. Hostinger sends this mail from the hosting server. To reduce the chance that these emails land in spam, create an SPF record for the domain in hPanel that includes Hostinger's sending server, and send a test order from the storefront to confirm delivery. The admin still shows every new record, so a missed email does not lose an order.

## Backups

Check hPanel for the backup options included in the current plan, and keep a copy you control in any case. In phpMyAdmin, select the database and choose Export, using the Quick method in SQL format. Download the `backend/uploads/` folder through File Manager as a zip file. Store both copies off the server, and repeat them at least monthly and before any major change.

## Data protection

Orders and enquiries store the customer's name, company, phone, email and address, and the time consent was given. The consent wording shown on the storefront must match the privacy notice. Staff can remove personal data from a single order or enquiry with the Remove personal data action. This removes personal fields and internal notes, and keeps the record and product lines for accounting. The audit log records actions and identifiers, not personal details. IP addresses are stored only as keyed hashes.

## Roles

Owner has full access, including settings, users and the audit log. Catalogue editor manages categories and products. Sales and orders manages orders and enquiries. Admin pages check permissions on every request, and the sidebar only shows the pages a user can open.

## Known limits

Creating new product categories requires a change to the storefront and a rebuild, because category web addresses are fixed. Password resets set a new password but do not end sessions that are already open; sessions expire after 30 minutes of inactivity. The order detail page shows the quoted total excluding taxes and freight, which the staff member confirms with the customer. The catalogue is seeded from `sql/catalogue.json`. Editing products in the admin changes the live catalogue immediately.

## Verification status

The PHP files pass syntax checks with PHP 8.3, and the pure validation and text helpers pass unit checks. The database-backed flows (installer, order and enquiry submission, admin actions, image uploads) have not yet been run against a live MySQL database. Run through the checklist above on the Hostinger staging domain before go-live, and test one order, one enquiry, one product image upload and one user sign-in.
