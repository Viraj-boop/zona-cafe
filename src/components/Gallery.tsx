import { useLang } from "@/context/LanguageContext";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";

const images = [g1, g2, g3, g4];

const Gallery = () => {
  const { t } = useLang();

  return (
    <section id="gallery" className="section-padding">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-[0.15em] uppercase gold-accent mb-3">
            {t("Gallery", "المعرض")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("A Glimpse Inside", "لمحة من الداخل")}
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`rounded-2xl overflow-hidden group cursor-pointer ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={img}
                alt={t(`Gallery image ${i + 1}`, `صورة المعرض ${i + 1}`)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
