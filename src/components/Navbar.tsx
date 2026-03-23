import { useState, useEffect } from "react";
import { useLang } from "@/context/LanguageContext";
import { getWhatsAppLink } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const { t, toggleLang, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#menu", label: t("Menu", "القائمة") },
    { href: "#about", label: t("About", "عنا") },
    { href: "#gallery", label: t("Gallery", "المعرض") },
    { href: "#contact", label: t("Contact", "تواصل") },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl shadow-[var(--shadow-soft)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow flex items-center justify-between h-16 md:h-20 px-5">
        <a href="#" className="font-display text-xl md:text-2xl font-bold tracking-tight text-foreground">
          {t("ZONA Café", "مقهى زونا")}
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggleLang}
            className="text-xs font-medium px-3 py-1.5 rounded-full border border-border hover:bg-secondary transition-colors"
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>
          <a
            href={getWhatsAppLink(t("Hi! I'd like to place an order.", "مرحبا! أريد تقديم طلب."))}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn text-xs px-4 py-2"
          >
            <WhatsAppIcon className="w-4 h-4" />
            {t("Order Now", "اطلب الآن")}
          </a>
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleLang}
            className="text-xs font-medium px-2.5 py-1 rounded-full border border-border"
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-foreground">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border animate-fade-up">
          <div className="flex flex-col gap-1 p-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium py-3 text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href={getWhatsAppLink(t("Hi! I'd like to place an order.", "مرحبا! أريد تقديم طلب."))}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn justify-center mt-3"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {t("Order on WhatsApp", "اطلب عبر واتساب")}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
