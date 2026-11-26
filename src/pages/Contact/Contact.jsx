import { ContactSection } from "../../components/HomeSections/HomeSections";
import usePageMeta from "../../hooks/usePageMeta";
export default function Contact() {
  usePageMeta("اتصل بنا", "طرق التواصل مع Abo Salah للبدل.");
  return <ContactSection />;
}
