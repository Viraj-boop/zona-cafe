import { useLang } from "@/context/LanguageContext";
import aboutImg from "@/assets/about-cafe.jpg";

const About = () => {
  const { t } = useLang();

  return (
    <section id="about" className="section-padding">
      <div className="container-narrow grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card)]">
          <img
            src={aboutImg}
            alt={t("ZONA Café interior", "داخل مقهى زونا")}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="text-sm font-medium tracking-[0.15em] uppercase gold-accent mb-3">
            {t("Our Story", "قصتنا")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            {t("A Taste of Kuwait's Finest", "تذوّق أجمل ما في الكويت")}
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {t(
              "Born in the heart of Kuwait, ZONA Café blends artisan coffee culture with warm Arabian hospitality. Every cup is crafted from single-origin beans, roasted to perfection by our master baristas.",
              "وُلد مقهى زونا في قلب الكويت، ليمزج ثقافة القهوة الحرفية بدفء الضيافة العربية. كل كوب يُحضّر من حبوب أحادية المصدر، محمّصة بإتقان على يد خبرائنا."
            )}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            {t(
              "From our signature lattes to handcrafted desserts, every detail reflects our passion for quality and the art of slow living in a fast world.",
              "من اللاتيه المميز إلى الحلويات المصنوعة يدوياً، كل تفصيلة تعكس شغفنا بالجودة وفن الحياة الهادئة في عالم سريع."
            )}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
