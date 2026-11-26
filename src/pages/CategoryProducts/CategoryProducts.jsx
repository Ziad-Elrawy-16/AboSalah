import { useMemo, useState } from "react";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import ProductFilters from "../../components/ProductFilters/ProductFilters";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import Pager from "../../components/Pager/Pager";
import useFetch from "../../hooks/useFetch";
import usePageMeta from "../../hooks/usePageMeta";
import useDebounce from "../../hooks/useDebounce";
import { listAll } from "../../services/productService";
import {
  INITIAL_FILTERS,
  applyFilters,
  buildOptions,
} from "../../utils/productFilters";

const PER_PAGE = 12;

// Loads the whole category once, then filters / sorts / paginates in the browser.
export default function CategoryProducts({ slug, title }) {
  usePageMeta(title, `تصفح ${title} في Abo Salah للبدل`);
  const {
    data: all,
    loading,
    error,
  } = useFetch(() => listAll({ category: slug }), [slug]);
  const [f, setF] = useState(INITIAL_FILTERS),
    [page, setPage] = useState(1);
  const search = useDebounce(f.search);
  const options = useMemo(() => buildOptions(all || []), [all]);
  const filtered = useMemo(
    () => applyFilters(all || [], { ...f, search }),
    [all, f, search],
  );
  const pages = Math.ceil(filtered.length / PER_PAGE);
  const change = (k, v) => {
    setF((p) => ({ ...p, [k]: v }));
    setPage(1);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="mb-6 border-s-4 border-primary ps-3 font-serif text-3xl font-bold">
        {title}
      </h1>
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="alert alert-error">{error}</div>
      ) : (
        <>
          <ProductFilters
            f={f}
            onChange={change}
            onReset={() => {
              setF(INITIAL_FILTERS);
              setPage(1);
            }}
            options={options}
            total={filtered.length}
          />
          <ProductGrid
            items={filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)}
          />
          <Pager page={page} pages={pages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
