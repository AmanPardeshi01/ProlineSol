import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppFab() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-0 rounded-full bg-gradient-to-br from-leaf to-leaf-dark p-4 text-white shadow-float transition-all duration-500 hover:gap-2 hover:pr-6 sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden="true"
        className="animate-ring absolute left-0 top-0 h-full w-14 rounded-full bg-leaf/60"
      />
      <WhatsAppIcon className="relative h-6 w-6 shrink-0" />
      <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-500 group-hover:max-w-[10rem] group-hover:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
}
