import Hero from "../../components/Hero/Hero";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import {
  About,
  WhyUs,
  HowItWorks,
  Testimonials,
  ContactSection,
  Section,
} from "../../components/HomeSections/HomeSections";
import useFetch from "../../hooks/useFetch";
import usePageMeta from "../../hooks/usePageMeta";
import { useSite } from "../../context/SiteContext";
import { categoryPath } from "../../utils/categories";
import { list } from "../../services/productService";

export default function Home() {
  usePageMeta(
    "الرئيسية",
    "Abo Salah للبدل الرجالي والأطفال – أحدث تصميمات البدل واحجز موعد القياس.",
  );
  const { data, loading, error } = useFetch(
    () => list({ featured: true, limit: 4 }),
    [],
  );
  const { categories } = useSite();
  return (
    <>
      <Hero />
      <About />
      <Section title="التصنيفات" alt>
        <div className="grid grid-cols-12 gap-6">
          {categories.map((c) => (
            <div className="md:col-span-6 col-span-12" key={c._id}>
              <CategoryCard
                to={categoryPath(c.slug)}
                title={c.name}
                text={c.description || "اكتشف أحدث التصميمات."}
              />
            </div>
          ))}
        </div>
      </Section>
      <Section title="منتجات مميزة">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="alert alert-error">{error}</div>
        ) : (
          <ProductGrid items={data.items} />
        )}
      </Section>
      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <ContactSection />
    </>
  );
}
