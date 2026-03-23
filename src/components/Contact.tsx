import { useLang } from "@/context/LanguageContext";
import { getWhatsAppLink } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";
import { Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const { t } = useLang();

  return (
    <section id="contact" className="section-padding">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <p className="text-sm font-medium tracking-[0.15em] uppercase gold-accent mb-3">
            {t("Contact", "تواصل معنا")}
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("Visit Us Today", "زُرنا اليوم")}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card)] aspect-[4/3]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111541.44073408845!2d47.91!3d29.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf9c59fa2e3413%3A0x6d2e7e88c7194c88!2sKuwait%20City!5e0!3m2!1sen!2skw!4v1700000000000"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {t("Location", "الموقع")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("Kuwait City, Kuwait", "مدينة الكويت، الكويت")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {t("Phone", "الهاتف")}
                </h3>
                <a href="tel:+9655756926" className="text-sm text-muted-foreground hover:text-gold transition-colors">
                  +965 5756 926
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {t("Opening Hours", "ساعات العمل")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("Daily: 7:00 AM – 11:00 PM", "يومياً: ٧:٠٠ ص – ١١:٠٠ م")}
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppLink(t("Hi! I'd like to place an order.", "مرحبا! أريد تقديم طلب."))}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn justify-center text-base px-8 py-4 mt-2"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {t("Order on WhatsApp", "اطلب عبر واتساب")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
