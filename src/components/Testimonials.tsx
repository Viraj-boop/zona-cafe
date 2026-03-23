import { useLang } from "@/context/LanguageContext";
import { Star } from "lucide-react";

const reviews = [
  {
    nameEn: "Sara Al-Mutairi",
    nameAr: "سارة المطيري",
    en: "The best latte in Kuwait, hands down. Ordering via WhatsApp is so convenient!",
    ar: "أفضل لاتيه في الكويت بلا منافس. الطلب عبر واتساب سهل جداً!",
  },
  {
    nameEn: "Ahmed Al-Sabah",
    nameAr: "أحمد الصباح",
    en: "Premium quality and incredibly fast delivery. ZONA never disappoints.",
    ar: "جودة عالية وتوصيل سريع جداً. نخيل لا يخيّب ظنك أبداً.",
  },
  {
    nameEn: "Fatima Hassan",
    nameAr: "فاطمة حسن",
    en: "Their chocolate lava cake is heavenly. I order it every week!",
    ar: "كيك اللافا بالشوكولاتة خيالي. أطلبه كل أسبوع!",
  },
];

const Testimonials = () => {
  const { t, lang } = useLang();

  return (
    <section className="section-padding bg-secondary">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-[0.15em] uppercase gold-accent mb-3">
            {t("Testimonials", "آراء العملاء")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("What Our Guests Say", "ماذا يقول ضيوفنا")}
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.nameEn} className="card-premium p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                "{lang === "en" ? r.en : r.ar}"
              </p>
              <p className="font-display font-semibold text-foreground">
                {lang === "en" ? r.nameEn : r.nameAr}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
