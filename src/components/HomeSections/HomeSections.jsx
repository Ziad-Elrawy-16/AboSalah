import { Gem, Ruler, Sparkles, CalendarCheck } from "lucide-react";
import { useSite } from "../../context/SiteContext";

export const Section = ({ title, children, alt }) => (
  <section className={`py-12 md:py-16 ${alt ? "bg-base-200" : ""}`}>
    <div className="mx-auto w-full max-w-6xl px-4">
      <h2 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">
        {title}
      </h2>
      {children}
    </div>
  </section>
);
export function About() {
  return (
    <Section title="عن المتجر">
      <p className="max-w-3xl text-lg">
        Abo Salah للبدل متجر متخصص في البدل الرجالي وبدل الأطفال. نختار خاماتنا
        بعناية ونقدّم مقاسات متنوعة وتصميمات تناسب كل مناسبة، مع إمكانية حجز
        موعد قياس يناسبك قبل الزيارة.
      </p>
    </Section>
  );
}
export function WhyUs() {
  const items = [
    [Gem, "خامات عالية الجودة"],
    [Ruler, "مقاسات متنوعة"],
    [Sparkles, "تصميمات أنيقة"],
    [CalendarCheck, "حجز قياس بسهولة"],
  ];
  return (
    <Section title="لماذا تختارنا" alt>
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {items.map(([Icon, t]) => (
          <div
            key={t}
            className="flex h-full flex-col items-start gap-2 border border-base-300 bg-base-100 p-5"
          >
            <Icon className="text-primary" size={28} />
            <div>{t}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
export function HowItWorks() {
  const steps = [
    "تصفّح البدل المتاحة",
    "اختر البدلة المناسبة",
    "حدّد موعد القياس",
    "زُر المحل وجرّبها",
  ];
  return (
    <Section title="كيف نعمل">
      <ol className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s} className="border-t-4 border-primary pt-3 text-lg">
            <span className="block font-serif text-4xl text-primary">
              {(i + 1).toLocaleString("ar-EG")}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </Section>
  );
}
// Add real customer reviews here as ['الاسم', 'نص الرأي']. The section stays hidden while the list is empty.
const TESTIMONIALS = [];
export function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <Section title="آراء العملاء" alt>
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map(([n, q]) => (
          <figure
            key={n}
            className="m-0 h-full border border-base-300 bg-base-100 p-5"
          >
            <blockquote className="mb-2">{q}</blockquote>
            <figcaption className="font-bold text-primary">{n}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
export function ContactSection() {
  const s = useSite().settings;
  const wa = s.whatsapp?.replace(/\D/g, "");
  const link = "text-primary hover:underline";
  return (
    <Section title="تواصل معنا">
      <div className="grid gap-4 md:grid-cols-2">
        <ul className="space-y-2">
          {s.phone && (
            <li>
              الهاتف:{" "}
              <a className={link} href={`tel:${s.phone}`} dir="ltr">
                {s.phone}
              </a>
            </li>
          )}
          {wa && (
            <li>
              واتساب:{" "}
              <a
                className={link}
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noreferrer"
                dir="ltr"
              >
                {s.whatsapp}
              </a>
            </li>
          )}
          {s.address && (
            <li>
              العنوان: {s.address} —{" "}
              <a
                className={link}
                href={`https://maps.google.com/?q=${encodeURIComponent(s.address)}`}
                target="_blank"
                rel="noreferrer"
              >
                افتح على الخريطة
              </a>
            </li>
          )}
          {s.workingHours && <li>المواعيد: {s.workingHours}</li>}
        </ul>
        <div className="flex items-start gap-4">
          {s.social?.facebook && (
            <a
              className={link}
              href={s.social.facebook}
              target="_blank"
              rel="noreferrer"
            >
              فيسبوك
            </a>
          )}
          {s.social?.instagram && (
            <a
              className={link}
              href={s.social.instagram}
              target="_blank"
              rel="noreferrer"
            >
              إنستجرام
            </a>
          )}
          {s.social?.tiktok && (
            <a
              className={link}
              href={s.social.tiktok}
              target="_blank"
              rel="noreferrer"
            >
              تيك توك
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
