import { useNavigate } from "react-router-dom";

export default function SingleProduct({
  category,
  description,
  id,
  image,
  price,
  count,
  rate,
  title,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${id}`)}
      className="group cursor-pointer border rounded-xl bg-white p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="w-full aspect-square flex items-center justify-center mb-4">
        <img
          src={image}
          alt={title}
          className="max-h-full object-contain group-hover:scale-105 transition-transform duration-200"
        />
      </div>

      {/* Title */}
      <h2 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">
        {title}
      </h2>

      {/* Rating */}
      {rate && (
        <div className="text-xs text-gray-500 mb-2">
          ⭐ {rate} <span className="text-gray-400">({count})</span>
        </div>
      )}

      {/* Price */}
      <div className="text-lg font-semibold text-sky-600">
        ${price}
      </div>
    </div>
  );
}