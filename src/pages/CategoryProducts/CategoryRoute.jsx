import { useParams } from 'react-router-dom';
import CategoryProducts from './CategoryProducts';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import NotFound from '../NotFound/NotFound';
import { useSite } from '../../context/SiteContext';

// Used for /men, /kids (fixed slug + fallback title) and /category/:slug (title comes from the API).
export default function CategoryRoute({ slug: fixedSlug, fallbackTitle }) {
  const { slug: paramSlug } = useParams();
  const slug = fixedSlug || paramSlug;
  const { categories, loaded } = useSite();
  if (!loaded) return <LoadingSpinner />;
  const cat = categories.find(c => c.slug === slug);
  if (!cat && !fallbackTitle) return <NotFound />;
  return <CategoryProducts key={slug} slug={slug} title={cat?.name || fallbackTitle} />;
}
