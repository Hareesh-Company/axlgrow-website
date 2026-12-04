import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { links } from "@/content/site";

/** Floating WhatsApp shortcut, visible on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AXLGROW on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-[0_14px_34px_-10px_rgb(37_211_102/0.6)] transition-[padding,gap,transform] duration-300 hover:-translate-y-0.5 hover:gap-2.5 hover:pr-5 focus-visible:gap-2.5 focus-visible:pr-5 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">
        Chat with us
      </span>
    </a>
  );
}
