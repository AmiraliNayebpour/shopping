import { useNavigate } from "react-router-dom";
import { BadgePercent, Truck, RotateCcw } from "lucide-react";
import productImage from "../assets/products/product1.jpg";

const heroProduct = productImage;

export default function WelcomeBanner() {
  const navigate = useNavigate();

  return (
    <section
      className="w-screen relative left-1/2 right-1/2 -mx-[50vw]"
      dir="rtl"
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl min-h-115 md:min-h-130 bg-[#0b0f17]">
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-red-500/20 blur-3xl" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="pointer-events-none absolute inset-0 bg-linear-to-l from-black/55 via-black/30 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
              <div className="order-1 lg:order-1">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 text-xs text-white/80 backdrop-blur">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/20 border border-orange-500/25">
                    <BadgePercent className="h-3.5 w-3.5 text-orange-300" />
                  </span>
                  کالکشن جدید ۱۴۰۴
                </div>

                <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight text-white">
                  قدم بزن به سمت
                  <br />
                  <span className="text-orange-400">بهترین استایل</span>
                </h1>

                <p className="mt-5 text-sm md:text-base text-white/70 leading-7 max-w-xl">
                  محصولات پریمیوم برای هر لحظه‌ی روز. از استایل شیک روزمره تا
                  انتخاب‌های خاص و متفاوت.
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate("/allproducts")}
                    className="h-12 px-8 rounded-full bg-orange-500 text-black font-extrabold
                               hover:bg-orange-400 transition shadow-lg shadow-orange-500/20"
                  >
                    خرید کن
                  </button>

                  <div className="hidden sm:flex items-center gap-2 text-xs text-white/50">
                    <span className="h-px w-10 bg-white/15" />
                    ارسال سریع • پرداخت امن
                  </div>
                </div>

                <div className="mt-12 grid grid-cols-3 max-w-xl divide-x-reverse divide-x divide-white/10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur px-6 py-5">
                  <div className="text-center px-3">
                    <div className="text-white text-2xl font-extrabold">
                      50K+
                    </div>
                    <div className="mt-1 text-xs text-white/55">
                      مشتری خوشحال
                    </div>
                  </div>

                  <div className="text-center px-3">
                    <div className="text-white text-2xl font-extrabold">
                      4.9<span className="text-yellow-300">★</span>
                    </div>
                    <div className="mt-1 text-xs text-white/55">
                      میانگین امتیاز
                    </div>
                  </div>

                  <div className="text-center px-3">
                    <div className="text-white text-2xl font-extrabold">
                      300+
                    </div>
                    <div className="mt-1 text-xs text-white/55">مدل موجود</div>
                  </div>
                </div>
              </div>

              <div className="order-2 lg:order-2 relative">
                <div className="relative mx-auto max-w-130">
                  <div
                    className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40
                               border border-white/10 bg-white/5 backdrop-blur
                               rotate-6 will-change-transform"
                  >
                    <img
                      src={heroProduct}
                      alt="محصول ویژه"
                      className="h-80 md:h-95 w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />

                    <div className="absolute top-5 left-5 h-16 w-16 rounded-full bg-orange-500 text-black font-extrabold text-sm flex items-center justify-center text-center leading-4 shadow-lg">
                      تا
                      <br />
                      40%
                      <br />
                      off
                    </div>
                  </div>

                  <div className="absolute -left-4 md:-left-10 top-24 w-55 rounded-2xl bg-white/6 border border-white/12 backdrop-blur px-4 py-3 shadow-lg">
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-xl bg-emerald-500/15 border border-emerald-500/20 inline-flex items-center justify-center">
                        <Truck className="h-5 w-5 text-emerald-300" />
                      </span>
                      <div>
                        <div className="text-white text-sm font-extrabold">
                          ارسال رایگان
                        </div>
                        <div className="text-white/55 text-xs mt-0.5">
                          سفارش‌های بالای ۷۵$
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -right-4 md:-right-10 bottom-16 w-55 rounded-2xl bg-white/6 border border-white/12 backdrop-blur px-4 py-3 shadow-lg">
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-xl bg-orange-500/15 border border-orange-500/20 inline-flex items-center justify-center">
                        <RotateCcw className="h-5 w-5 text-orange-300" />
                      </span>
                      <div>
                        <div className="text-white text-sm font-extrabold">
                          مرجوعی آسان
                        </div>
                        <div className="text-white/55 text-xs mt-0.5">
                          ضمانت ۶۰ روزه
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-0 animate-[float_6s_ease-in-out_infinite]" />
                </div>

                <style>{`
                  @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                  }
                `}</style>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
