import { getWhatsAppLink } from "@/lib/whatsapp";
import { useLang } from "@/context/LanguageContext";
import WhatsAppIcon from "./WhatsAppIcon";

const FloatingWhatsApp = () => {
  const { t, isRTL } = useLang();

  return (
    <a
      href={getWhatsAppLink(t("Hi! I'd like to place an order.", "مرحبا! أريد تقديم طلب."))}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 ${
        isRTL ? "left-6" : "right-6"
      }`}
      aria-label="Order on WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7 text-warm-white" />
    </a>
  );
};

export default FloatingWhatsApp;
