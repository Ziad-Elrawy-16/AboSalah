import { Link } from 'react-router-dom';
export default function CategoryCard({ to, title, text }) {
  return (
    <Link to={to} className="block h-full border border-primary bg-neutral p-8 text-white transition hover:-translate-y-1">
      <h3 className="font-serif text-3xl font-bold">{title}</h3><p className="mb-4 mt-1 opacity-85">{text}</p><span className="text-primary">تصفح المجموعة</span>
    </Link>
  );
}
