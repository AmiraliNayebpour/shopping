import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useCartStore from "../stores/useCartStore";
import { X } from "lucide-react";

export default function CartComponent({ item }) {
  const { data, isLoading, isError } = useFetch(
    `https://fakestoreapi.com/products/${item.id}`,
  );

  const navigate = useNavigate();

  const addToCart = useCartStore((s) => s.addToCart);
  const decFromCart = useCartStore((s) => s.decFromCart);

  if (isLoading) {
    return (
      <div className="py-6">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
          <p className="text-white/60 text-sm">در حال بارگذاری محصول...</p>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="py-6">
        <div className="rounded-2xl bg-red-500/10 border border-red-500/20 p-5">
          <p className="text-red-200 text-sm">خطا در دریافت اطلاعات محصول</p>
        </div>
      </div>
    );
  }

  const unitPrice = Number(data.price || 0);
  const totalPrice = unitPrice * item.quantity;

  return (
    <div className="grid grid-cols-12 gap-4 py-6 items-center">
      <div className="col-span-6 flex items-center gap-4">
        <button
          onClick={() => navigate(`/product/${item.id}`)}
          className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 overflow-hidden shrink-0"
          type="button"
        >
          <img
            src={data.image}
            alt={data.title}
            className="h-full w-full object-cover"
          />
        </button>

        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-white line-clamp-1">
            {data.title}
          </h3>
          <p className="mt-1 text-xs text-white/45 line-clamp-1">
            {data.category}
          </p>
        </div>
      </div>

      <div className="col-span-2">
        <div className="text-sm font-extrabold">${unitPrice.toFixed(0)}</div>
      </div>

      <div className="col-span-2">
        <div className="inline-flex items-center rounded-lg border border-white/10 bg-black/20 overflow-hidden h-9">
          <button
            type="button"
            onClick={() => decFromCart(item.id)}
            className="w-9 h-full text-white/70 hover:bg-white/10 transition"
          >
            −
          </button>

          <div className="w-10 h-full flex items-center justify-center text-sm font-bold">
            {item.quantity}
          </div>

          <button
            type="button"
            onClick={() => addToCart(item.id)}
            className="w-9 h-full text-white/70 hover:bg-white/10 transition"
          >
            +
          </button>
        </div>
      </div>

      <div className="col-span-2 flex items-center justify-end gap-4">
        <div className="text-sm font-extrabold">${totalPrice.toFixed(0)}</div>
        <button
          type="button"
          className="text-white/35 hover:text-white/70 transition"
          title="Remove"
          onClick={(e) => e.preventDefault()}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
