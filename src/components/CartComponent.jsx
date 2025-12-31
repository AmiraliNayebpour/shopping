import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function CartComponent({ item }) {
  const { data, isLoading, isError } = useFetch(
    `https://fakestoreapi.com/products/${item.id}`
  );

  const navigate = useNavigate();

  if (isLoading) return <p className="text-gray-500">Loading product...</p>;
  if (isError) return <p className="text-red-500">Error loading product.</p>;
  if (!data) return null;

  const totalPrice = (data.price * item.quantity).toFixed(2);



  

  return (
    <div className="max-w-3xl mx-auto mb-6 border rounded-xl bg-white p-5 shadow-sm">
      <div className="flex gap-4">
        <div
          className="w-32 h-32 flex items-center justify-center cursor-pointer"
          onClick={() => navigate(`/product/${item.id}`)}
        >
          <img
            src={data.image}
            alt={data.title}
            className="max-h-full object-contain"
          />
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-800">{data.title}</h2>

          <p className="text-sm text-gray-500 line-clamp-2 my-2">
            {data.description}
          </p>

          <p className="text-sm">
            Quantity: <span className="font-medium">{item.quantity}</span>
          </p>

          <p className="text-sm">
            Price:{" "}
            <span className="font-semibold text-sky-600">${totalPrice}</span>
          </p>
          <div className="text-sm">
            <div className="mt-4 flex flex-col items-center">
              <div className="flex items-center gap-3">
                <button
                  className="px-3 py-1 rounded-md bg-green-500 text-white"
                >
                  +
                </button>

                <span className="font-bold">{item.quantity}</span>

                <button
                  className="px-3 py-1 rounded-md bg-red-500 text-white"
                >
                  -
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
