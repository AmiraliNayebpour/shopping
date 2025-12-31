import { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useCartFunction from "../hooks/useCartFunction";

export default function SingleProductData() {
  const { productId } = useParams();

  const { data, isLoading, isError } = useFetch(
    `https://fakestoreapi.com/products/${productId}`
  );

  const [quantity, setQuantity] = useState(0);



  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find((x) => x.id === Number(productId));
    setQuantity(item ? item.quantity : 0);
  }, [productId]);


  function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find((x) => x.id === Number(productId));
    if (item) {
      item.quantity += 1;
      setQuantity(item.quantity);
    } else {
      cart.push({ id: Number(productId), quantity: 1 });
      setQuantity(1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  }

  function increment() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find((x) => x.id === Number(productId));

    if (!item) {
      cart.push({ id: Number(productId), quantity: 1 });
      localStorage.setItem("cart", JSON.stringify(cart));
      setQuantity(1);
      return;
    }

    item.quantity += 1;
    localStorage.setItem("cart", JSON.stringify(cart));
    setQuantity(item.quantity);
    window.dispatchEvent(new Event("cartUpdated"));
  }

  function decrement() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find((x) => x.id === Number(productId));
    if (!item) return;

    item.quantity -= 1;

    if (item.quantity <= 0) {
      const newCart = cart.filter((x) => x.id !== Number(productId));
      localStorage.setItem("cart", JSON.stringify(newCart));
      setQuantity(0);
    } else {
      localStorage.setItem("cart", JSON.stringify(cart));
      setQuantity(item.quantity);
    }
    window.dispatchEvent(new Event("cartUpdated"));
  }


   if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-4" dir="rtl">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <p className="text-neutral-600 font-medium">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }
  if (isError) {
    return (
      <div className="max-w-5xl mx-auto p-4" dir="rtl">
        <div className="border border-red-200 bg-red-50 text-red-700 rounded-2xl p-6">
          خطا در دریافت اطلاعات محصول
          <div className="text-sm mt-2 opacity-80">{String(error || "")}</div>
        </div>
      </div>
    );
  }



  return (
    <div className="max-w-5xl mx-auto p-4" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded-2xl p-6 shadow-sm">
        <div className="bg-neutral-50 rounded-xl p-4">
          <img
            src={data.image}
            alt={data.title}
            className="w-full aspect-square object-contain"
          />
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-bold text-neutral-900">{data.title}</h1>

          <p className="text-sm text-neutral-600">{data.description}</p>

          <div className="flex items-center gap-4 text-sm">
            <span>⭐ {data.rating?.rate}</span>
            <span>({data.rating?.count} نظر)</span>
            <span className="text-neutral-500">{data.category}</span>
          </div>

          <div className="mt-4">
            <div className="text-2xl font-extrabold text-neutral-900">
              {Number(data.price).toLocaleString("en-US")} $
            </div>
          </div>


          {quantity === 0 ? (
            <button
              className="mt-4 w-full rounded-xl bg-rose-600 py-3 text-white font-bold hover:bg-rose-700"
              onClick={addToCart}
            >
              افزودن به سبد خرید
            </button>
          ) : (
            <div className="mt-4 flex flex-col items-center">
              <div className="flex items-center gap-3">
                <button
                  onClick={increment}
                  className="px-3 py-1 rounded-md bg-green-500 text-white"
                >
                  +
                </button>

                <span className="font-bold">{quantity}</span>

                <button
                  onClick={decrement}
                  className="px-3 py-1 rounded-md bg-red-500 text-white"
                >
                  -
                </button>
              </div>

              <div className="mt-2 text-green-600 font-bold">
                به سبد خرید اضافه شد!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
