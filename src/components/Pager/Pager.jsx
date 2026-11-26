import { Pagination } from '@heroui/pagination';
export default function Pager({ page, pages, onChange }) {
  if (!pages || pages <= 1) return null;
  return <div className="mt-6 flex justify-center"><Pagination total={pages} page={page} onChange={onChange} color="primary" showControls isCompact /></div>;
}
