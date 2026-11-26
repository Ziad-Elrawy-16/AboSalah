import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import QuantityInput from "../QuantityInput/QuantityInput";
import { formatPrice } from "../../utils/labels";

export default function CartItemRow({ item, onQty, onRemove }) {
  return (
    <div className="grid grid-cols-[72px_1fr] items-center gap-4 border border-base-300 bg-base-100 p-4 sm:grid-cols-[84px_1fr_auto]">
      <div className="h-[90px] w-[72px] overflow-hidden bg-base-200 sm:h-[104px] sm:w-[84px]">
        {item.image ? (
          <img
            className="h-full w-full object-cover"
            src={item.image}
            alt={item.name}
          />
        ) : (
          <div className="grid h-full place-items-center text-xs text-primary">
            Abo Salah للبدل
          </div>
        )}
      </div>
      <div>
        <Link to={`/product/${item.productId}`} className="block font-bold">
          {item.name}
        </Link>
        <div className="text-sm text-base-content/60">
          {[
            item.size && `المقاس ${item.size}`,
            item.color && `اللون ${item.color}`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </div>
        <div className="text-primary">{formatPrice(item.price)}</div>
      </div>
      <div className="col-span-full flex items-center justify-between gap-2 sm:col-span-1 sm:flex-col sm:items-end">
        <QuantityInput
          value={item.qty}
          max={item.stock || 99}
          onChange={(n) => onQty(item.key, n)}
        />
        {item.price > 0 && (
          <div className="text-sm">
            الإجمالي: {formatPrice(item.price * item.qty)}
          </div>
        )}
        <button
          type="button"
          className="btn btn-link btn-xs gap-1 text-error"
          onClick={() => onRemove(item.key)}
          aria-label={`حذف ${item.name} من السلة`}
        >
          <Trash2 size={16} /> حذف
        </button>
      </div>
    </div>
  );
}
