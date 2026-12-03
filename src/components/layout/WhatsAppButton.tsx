import { Icon } from "../ui/Icon";
import { whatsappLink } from "@/lib/site";
export function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Discuter sur WhatsApp"
      className="fixed bottom-20 right-4 lg:bottom-5 lg:right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition">
      <Icon name="whatsapp" className="w-7 h-7" />
    </a>
  );
}
