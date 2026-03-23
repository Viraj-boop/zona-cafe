import { useLang } from "@/context/LanguageContext";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="bg-foreground text-primary-foreground/70 py-12 px-5">
      <div className="container-narrow">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-xl font-bold text-primary-foreground mb-3">
              {t("ZONA Café", "مقهى زونا")}
            </h3>
            <p className="text-sm leading-relaxed">
              {t(
                "Premium coffee & dining in the heart of Kuwait.",
                "قهوة فاخرة ومأكولات في قلب الكويت."
              )}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-3">
              {t("Quick Links", "روابط سريعة")}
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: "#menu", en: "Menu", ar: "القائمة" },
                { href: "#about", en: "About", ar: "عنا" },
                { href: "#gallery", en: "Gallery", ar: "المعرض" },
                { href: "#contact", en: "Contact", ar: "تواصل" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm hover:text-primary-foreground transition-colors"
                >
                  {t(l.en, l.ar)}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-primary-foreground text-sm mb-3">
              {t("Follow Us", "تابعنا")}
            </h4>
            <div className="flex gap-4">
              {["Instagram", "Twitter", "TikTok"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-sm hover:text-gold transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="text-xs">
            © {new Date().getFullYear()} {t("ZONA Café. All rights reserved.", "مقهى زونا. جميع الحقوق محفوظة.")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
