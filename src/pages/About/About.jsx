import {
  About as AboutSection,
  WhyUs,
  HowItWorks,
} from "../../components/HomeSections/HomeSections";
import usePageMeta from "../../hooks/usePageMeta";
export default function About() {
  usePageMeta("من نحن", "تعرف على Abo Salah للبدل.");
  return (
    <>
      <AboutSection />
      <WhyUs />
      <HowItWorks />
    </>
  );
}
