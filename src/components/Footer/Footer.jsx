import { Link } from "react-router-dom";
import { useSite } from "../../context/SiteContext";
import { categoryPath } from "../../utils/categories";
import Brand from "../Brand/Brand";

export default function Footer() {
  const { settings: s, categories } = useSite();
  const link = "opacity-85 transition hover:text-primary";
  return (
    <footer className="border-t-[3px] border-primary bg-neutral text-neutral-content">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="mb-2 font-serif text-2xl font-bold text-white">
              <Brand compact />
            </div>
            <p className="opacity-75">
              بدل رجالي وأطفال بخامات عالية الجودة. احجز موعد القياس وتعالَ
              جرّبها في المحل.
            </p>
          </div>
          <div>
            <h6 className="mb-2 font-bold text-primary">روابط</h6>
            <ul className="space-y-1">
              {categories.map((c) => (
                <li key={c._id}>
                  <Link className={link} to={categoryPath(c.slug)}>
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link className={link} to="/about">
                  من نحن
                </Link>
              </li>
              <li>
                <Link className={link} to="/contact">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h6 className="mb-2 font-bold text-primary">تواصل معنا</h6>
            <ul className="space-y-1 opacity-75">
              {s.phone && (
                <li dir="ltr" className="text-end">
                  {s.phone}
                </li>
              )}
              {s.address && <li>{s.address}</li>}
              {s.workingHours && <li>{s.workingHours}</li>}
            </ul>
          </div>
        </div>
        <hr className="my-6 border-white/20" />
        <small className="opacity-75">
          © {new Date().getFullYear()} Abo Salah للبدل. جميع الحقوق محفوظة.
        </small>
      </div>
    </footer>
  );
}
