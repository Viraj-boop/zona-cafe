import { useLang } from "@/context/LanguageContext";
import { Zap, Leaf, Crown, MessageCircle } from "lucide-react";

const cards = [
  {
    icon: Zap,
    en: "Fast Delivery",
    ar: "توصيل سريع",
    descEn: "Your order arrives fresh and fast, straight to your door.",
    descAr: "طلبك يصل طازجاً وسريعاً إلى بابك.",
  },
  {
    icon: Leaf,
    en: "Fresh Ingredients",
    ar: "مكونات طازجة",
    descEn: "We source only the finest, freshest ingredients daily.",
    descAr: "نستخدم أجود المكونات الطازجة يومياً.",
  },
  {
    icon: Crown,
    en: "Premium Experience",
    ar: "تجربة فاخرة",
    descEn: "Every sip and bite is crafted for perfection.",
    descAr: "كل رشفة ولقمة مصنوعة بإتقان.",
  },
  {
    icon: MessageCircle,
    en: "Easy WhatsApp Ordering",
    ar: "طلب سهل عبر واتساب",
    descEn: "Two taps and your order is on its way.",
    descAr: "نقرتان وطلبك في الطريق.",
  },
];

const WhyChooseUs = () => {
  const { t } = useLang();

  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-[0.15em] uppercase gold-accent mb-3">
            {t("Why ZONA", "لماذا زونا")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("Why Choose Us", "لماذا تختارنا")}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <div key={c.en} className="card-premium p-8 text-center group">
              <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                <c.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {t(c.en, c.ar)}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(c.descEn, c.descAr)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
