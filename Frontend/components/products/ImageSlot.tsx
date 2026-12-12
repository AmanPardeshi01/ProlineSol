import type { IconName } from "@/lib/data";
import { Icon } from "../Icons";

/**
 * Product or category image. Shows `src` when it is set (a file under
 * /public, such as /images/products/mech-bearings.jpg, or a full https URL).
 * When `src` is empty it renders a neutral placeholder frame instead, so the
 * layout holds until real images are added.
 */
export function ImageSlot({
  src,
  alt,
  icon,
  className = "",
}: {
  src?: string;
  alt: string;
  icon: IconName;
  className?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`block w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center bg-gradient-to-br from-sky to-mist text-navy/25 ${className}`}
    >
      <Icon name={icon} className="h-10 w-10" />
    </div>
  );
}
