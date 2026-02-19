import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";

export default function SingleProduct({
  id,
  image,
  price,
  rate,
  title,
  category,

  isDiscounted = false,
  discountPercent = 0,
}) {
  const navigate = useNavigate();

  const finalPrice = Number(price || 0);
  const percent = Number(discountPercent || 0);
  const oldPrice =
    isDiscounted && percent > 0
      ? (finalPrice / (1 - percent / 100)).toFixed(0)
      : null;

  return (
    <div
      onClick={() => navigate(`/product/${id}`)}
      className="group cursor-pointer rounded-3xl overflow-hidden
             bg-white/5 border border-white/10
             hover:bg-white/10 hover:border-white/20
             transition-all duration-300"
      dir="ltr"
    >
      <div className="relative w-full aspect-4/3 bg-black/30 overflow-hidden">
        {isDiscounted && percent > 0 && (
          <span
            className="absolute top-3 left-3 z-10
                   rounded-full bg-orange-500 text-black
                   text-xs font-extrabold px-3 py-1 shadow"
          >
            -{percent}%
          </span>
        )}

        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full
                 object-contain p-6
                 group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/55">{category}</span>

          {!!rate && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-white/80">{Number(rate).toFixed(1)}</span>
            </div>
          )}
        </div>

        <h2 className="mt-2 text-base font-semibold text-white line-clamp-2">
          {title}
        </h2>

        <div className="mt-3 flex items-end gap-2">
          <span className="text-lg font-extrabold text-white">
            ${finalPrice}
          </span>

          {oldPrice && (
            <span className="text-sm text-white/40 line-through">
              ${oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
