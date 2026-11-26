import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/labels";
export default function ProductCard({ product: p }) {
  const inStock = p.isAvailable && p.totalStock > 0;
  return (
    <div className="flex flex-col overflow-hidden border border-base-300 bg-base-100 transition hover:shadow-lg h-full">
      <div className="relative aspect-[4/5] bg-base-200">
        {p.images?.[0] ? (
          <img src={p.images[0]} alt={p.name} loading="lazy" />
        ) : (
          <div className="grid h-full place-items-center font-serif text-xl text-primary">
            Abo Salah للبدل
          </div>
        )}
        <span
          className={`badge absolute start-2 top-2 ${inStock ? "badge-success text-white" : "badge-error text-white"}`}
        >
          {inStock ? "متوفر" : "غير متوفر"}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-base font-semibold mb-0">{p.name}</h3>
        <div className="text-primary font-bold">{formatPrice(p.price)}</div>
        <div className="text-sm text-base-content/60">
          {p.sizes.length
            ? `المقاسات: ${
                p.sizes
                  .filter((s) => s.stock > 0)
                  .map((s) => s.size)
                  .join(" · ") || "—"
              }`
            : "لا توجد مقاسات"}
        </div>
        <div className="text-sm text-base-content/60">
          الكمية المتاحة: {p.totalStock}
        </div>
        {p.colors?.length > 0 && (
          <div className="flex gap-1" aria-label="الألوان المتاحة">
            {p.colors.map((c) => (
              <span
                key={c.name}
                className="inline-block h-4 w-4 rounded-full border border-base-content/30 align-middle"
                style={{ background: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        )}
        <p className="text-sm mb-0 line-clamp-2">{p.description}</p>
        <Link
          to={`/product/${p._id}`}
          className="btn btn-secondary btn-sm mt-auto"
        >
          عرض التفاصيل
        </Link>
      </div>
    </div>
  );
}
