import { useEffect, useState } from "react";
import CartComponent from "../components/CartComponent";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const handler = () => {
      setCart(JSON.parse(localStorage.getItem("cart")) || []);
    };

    handler();
    window.addEventListener("cartUpdated", handler);
    return () => window.removeEventListener("cartUpdated", handler);
  }, []);

  if (cart.length === 0) {
    return (
      <h2 className="text-center mt-10 text-xl font-semibold">
        سبد خرید خالی است!
      </h2>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">سبد خرید</h1>

      {/* Products */}
      {cart.map((item) => (
        <CartComponent key={item.id} item={item} />
      ))}

      {/* Pay button at the end */}
      <div className="mt-10 flex justify-end">
        <button className="bg-rose-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-rose-700 transition-colors">
          پرداخت
        </button>
      </div>
    </div>
  );
}