import { Link } from "react-router-dom";
import SuitIcon from "../SuitIcon/SuitIcon";

export default function Hero() {
  return (
    <section className="flex min-h-[72vh] items-center border-b-4 border-primary bg-hero-gradient text-white">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <h1 className="mb-4 font-serif text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            أناقتك تبدأ من هنا
          </h1>
          <p className="mb-8 max-w-xl text-xl opacity-90">
            Abo Salah للبدل الرجالي والأطفال – اختار إطلالتك المثالية من مجموعة
            مميزة من أحدث تصميمات البدل.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/men" className="btn btn-primary btn-lg">
              اكتشف البدل الرجالي
            </Link>
            <Link
              to="/kids"
              className="btn btn-outline btn-lg border-white text-white hover:border-white hover:bg-white hover:text-secondary"
            >
              اكتشف بدل الأطفال
            </Link>
          </div>
        </div>
        <div
          className="hidden border border-primary p-3 md:block"
          aria-hidden="true"
        >
          <div className="grid aspect-[4/5] place-items-center border border-primary/50 text-primary">
            <SuitIcon className="w-1/2" />
          </div>
        </div>
      </div>
    </section>
  );
}
