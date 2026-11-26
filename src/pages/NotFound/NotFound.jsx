import { Link } from 'react-router-dom';
import usePageMeta from '../../hooks/usePageMeta';
export default function NotFound() {
  usePageMeta('الصفحة غير موجودة');
  return <div className="mx-auto w-full max-w-6xl px-4 text-center py-12"><h1 className="text-8xl text-primary">404</h1><p className="text-lg">الصفحة التي تبحث عنها غير موجودة.</p><Link to="/" className="btn btn-primary">العودة للرئيسية</Link></div>;
}
