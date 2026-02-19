import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import CartComponent from "../components/CartComponent";
import useCartStore from "../stores/useCartStore";
import useFetch from "../hooks/useFetch";
import { ArrowLeft, Lock, Truck, RotateCcw, ShieldCheck } from "lucide-react";

export default function Cart() {
  const navigate = useNavigate();
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);

  const {
    data: products,
    isLoading,
    isError,
  } = useFetch("https://fakestoreapi.com/products");

  const [promo, setPromo] = useState("");

  const { itemsCount, subtotal } = useMemo(() => {
    const itemsCount = cart.reduce((sum, x) => sum + x.quantity, 0);

    if (!Array.isArray(products)) return { itemsCount, subtotal: 0 };

    const map = new Map(products.map((p) => [p.id, Number(p.price || 0)]));
    const subtotal = cart.reduce((sum, x) => {
      const price = map.get(x.id) || 0;
      return sum + price * x.quantity;
    }, 0);

    return { itemsCount, subtotal };
  }, [cart, products]);

  const shipping = subtotal > 0 ? 0 : 0;
  const tax = subtotal > 0 ? subtotal * 0.08 : 0;
  const total = subtotal + shipping + tax;

  const qualifyFreeShipping = subtotal >= 75;

  if (cart.length === 0) {
    return (
      <div
        className="min-h-[70vh] bg-[#0b0f17] flex items-center justify-center px-4"
        dir="rtl"
      >
        <div className="max-w-lg w-full rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
          <h2 className="text-white text-xl font-extrabold">
            سبد خرید خالی است!
          </h2>
          <p className="mt-2 text-white/60 text-sm">
            برای شروع خرید، محصولات را به سبد اضافه کنید.
          </p>
          <button
            onClick={() => navigate("/allproducts")}
            className="mt-6 h-11 px-6 rounded-xl bg-orange-600 text-white font-extrabold hover:bg-orange-500 transition"
          >
            رفتن به فروشگاه
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0b0f17] min-h-screen text-white" dir="rtl">
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-xs text-white/40">
            <NavLink to="/" className="hover:text-white/70 transition">
              خانه
            </NavLink>
            <span className="mx-2">/</span>
            <span className="text-white/70">سبد خرید</span>
          </div>

          <h1 className="mt-2 text-3xl md:text-4xl font-extrabold">سبد خرید</h1>
          <p className="mt-2 text-sm text-white/40">
            {itemsCount} آیتم در سبد شما
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2">
            <div className="grid grid-cols-12 gap-4 text-xs text-white/45 pb-4 border-b border-white/10">
              <div className="col-span-6">محصول</div>
              <div className="col-span-2">قیمت</div>
              <div className="col-span-2">تعداد</div>
              <div className="col-span-2 text-left">جمع</div>
            </div>

            <div className="divide-y divide-white/10">
              {cart.map((item) => (
                <CartComponent key={item.id} item={item} />
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigate("/allproducts")}
                className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white transition"
              >
                <ArrowLeft className="h-4 w-4" />
                ادامه خرید
              </button>

              <button
                type="button"
                onClick={() => clearCart()}
                className="text-sm text-red-500 hover:text-red-400 transition"
              >
                پاک کردن سبد
              </button>
            </div>
          </section>

          <aside className="lg:col-span-1">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sticky top-6">
              <h2 className="text-white font-extrabold">خلاصه سفارش</h2>

              <div className="mt-5">
                <div className="text-xs text-white/60 mb-2">کد تخفیف</div>
                <div className="flex items-center gap-2">
                  <input
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="کد را وارد کنید"
                    className="h-11 flex-1 rounded-xl bg-black/20 border border-orange-500/70 px-4 text-sm text-white
                               placeholder:text-white/30 outline-none
                               focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500"
                  />
                  <button
                    type="button"
                    className="h-11 px-4 rounded-xl bg-white/10 border border-white/10 text-white/80
                               hover:bg-white/15 transition text-sm font-bold"
                  >
                    اعمال
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-white/35">
                  نمونه: <span className="text-white/55">STRIDE20</span> برای
                  ۲۰٪ تخفیف
                </p>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between text-white/55">
                  <span>جمع جزء</span>
                  <span className="text-white">${subtotal.toFixed(0)}</span>
                </div>

                <div className="flex items-center justify-between text-white/55">
                  <span>ارسال</span>
                  <span className="text-white">
                    {shipping === 0 ? "رایگان" : `$${shipping}`}
                  </span>
                </div>

                {qualifyFreeShipping && (
                  <div className="text-[11px] text-emerald-400">
                    سفارش شما شامل ارسال رایگان است ✅
                  </div>
                )}

                <div className="flex items-center justify-between text-white/55">
                  <span>مالیات تقریبی</span>
                  <span className="text-white">${tax.toFixed(0)}</span>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-white font-bold">مجموع</span>
                  <span className="text-white font-extrabold text-lg">
                    ${total.toFixed(0)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="mt-6 h-12 w-full rounded-full bg-orange-600 text-white font-extrabold
                           hover:bg-orange-500 transition shadow-lg shadow-orange-600/25"
              >
                ادامه برای پرداخت
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/45">
                <Lock className="h-4 w-4" />
                پرداخت امن
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 opacity-70">
                {["VISA", "MC", "AMEX", "PayPal"].map((x) => (
                  <span
                    key={x}
                    className="h-8 px-3 rounded-md border border-white/10 bg-white/5 text-[10px]
                               font-extrabold text-white/70 inline-flex items-center justify-center"
                  >
                    {x}
                  </span>
                ))}
              </div>

              {isLoading && (
                <p className="mt-4 text-xs text-white/40 text-center">
                  در حال محاسبه قیمت‌ها...
                </p>
              )}
              {isError && (
                <p className="mt-4 text-xs text-red-200 text-center">
                  خطا در دریافت قیمت‌ها
                </p>
              )}
            </div>
          </aside>
        </div>

        <div className="mt-14 border-t border-white/10 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white/70">
            <Feature
              icon={Truck}
              title="ارسال رایگان"
              desc="برای سفارش‌های بالای ۷۵ دلار"
            />
            <Feature
              icon={RotateCcw}
              title="مرجوعی ۶۰ روزه"
              desc="مرجوعی و تعویض آسان"
            />
            <Feature
              icon={ShieldCheck}
              title="پرداخت امن"
              desc="پرداخت رمزنگاری‌شده با SSL"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
      <span className="h-11 w-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
        <Icon className="h-5 w-5 text-orange-300" />
      </span>
      <div>
        <div className="text-sm font-extrabold text-white">{title}</div>
        <div className="text-xs text-white/45 mt-1">{desc}</div>
      </div>
    </div>
  );
}
