import { useLang } from "@/context/LanguageContext";
import { getWhatsAppLink } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const { t } = useLang();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt={t("ZONA Café interior", "داخل مقهى زونا")}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-2xl mx-auto">
        <p className="text-gold-light text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4 animate-fade-up">
          {t("ZONA Café · Kuwait", "مقهى زونا · الكويت")}
        </p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-up-delay-1">
          {t("Order Your Favorites Instantly", "اطلب مفضلاتك فوراً")}
        </h1>
        <p className="text-primary-foreground/80 text-base md:text-lg mb-10 animate-fade-up-delay-2">
          {t("Fresh. Fast. Delivered via WhatsApp.", "طازج. سريع. يصلك عبر واتساب.")}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up-delay-3">
          <a
            href={getWhatsAppLink(t("Hi! I'd like to place an order.", "مرحبا! أريد تقديم طلب."))}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn text-base px-8 py-4 shadow-lg"
          >
            <WhatsAppIcon className="w-5 h-5" />
            {t("Order on WhatsApp", "اطلب عبر واتساب")}
          </a>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-medium text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/10 transition-all duration-300"
          >
            {t("View Menu", "القائمة")}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center pt-2">
          <div className="w-1 h-2.5 rounded-full bg-primary-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
