import { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { getOrderLink, getOrderLinkAr } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

import menuCoffee from "@/assets/menu-coffee.jpg";
import menuCoffee2 from "@/assets/menu-coffee2.jpg";
import menuCoffee3 from "@/assets/menu-coffee3.jpg";
import menuDessert from "@/assets/menu-dessert.jpg";
import menuDessert2 from "@/assets/menu-dessert2.jpg";
import menuSnack from "@/assets/menu-snack.jpg";
import menuSnack2 from "@/assets/menu-snack2.jpg";

interface MenuItem {
  nameEn: string;
  nameAr: string;
  price: string;
  image: string;
  category: string;
}

const items: MenuItem[] = [
  { nameEn: "Signature Latte", nameAr: "لاتيه مميز", price: "1.500 KD", image: menuCoffee, category: "coffee" },
  { nameEn: "Spanish Latte", nameAr: "لاتيه إسباني", price: "1.750 KD", image: menuCoffee2, category: "coffee" },
  { nameEn: "Matcha Latte", nameAr: "ماتشا لاتيه", price: "2.000 KD", image: menuCoffee3, category: "coffee" },
  { nameEn: "Tiramisu", nameAr: "تيراميسو", price: "2.250 KD", image: menuDessert, category: "desserts" },
  { nameEn: "Chocolate Lava Cake", nameAr: "كيك اللافا بالشوكولاتة", price: "2.500 KD", image: menuDessert2, category: "desserts" },
  { nameEn: "Avocado Toast", nameAr: "توست الأفوكادو", price: "2.000 KD", image: menuSnack, category: "snacks" },
  { nameEn: "Club Sandwich", nameAr: "كلوب ساندويتش", price: "2.750 KD", image: menuSnack2, category: "snacks" },
];

const categories = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "coffee", en: "Coffee", ar: "قهوة" },
  { id: "desserts", en: "Desserts", ar: "حلويات" },
  { id: "snacks", en: "Snacks", ar: "وجبات خفيفة" },
];

const MenuSection = () => {
  const { t, lang } = useLang();
  const [active, setActive] = useState("all");

  const filtered = active === "all" ? items : items.filter((i) => i.category === active);

  return (
    <section id="menu" className="section-padding bg-secondary">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-[0.15em] uppercase gold-accent mb-3">
            {t("Our Menu", "قائمتنا")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("Crafted with Love", "صُنعت بحب")}
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === c.id
                  ? "bg-foreground text-primary-foreground shadow-md"
                  : "bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              {t(c.en, c.ar)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const name = lang === "en" ? item.nameEn : item.nameAr;
            const orderLink = lang === "en" ? getOrderLink(item.nameEn) : getOrderLinkAr(item.nameAr);
            return (
              <div key={item.nameEn} className="card-premium group">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-lg font-semibold text-foreground">{name}</h3>
                    <span className="text-sm font-semibold gold-accent">{item.price}</span>
                  </div>
                  <a
                    href={orderLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-btn-outline w-full justify-center"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    {t("Order on WhatsApp", "اطلب عبر واتساب")}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
