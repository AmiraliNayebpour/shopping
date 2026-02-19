import { Apple, Play } from "lucide-react";

export default function HomeGalleryStrip() {
  return (
    <section
      className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-[#0b0f17]"
      dir="rtl"
    >
      <div className="relative overflow-hidden">
        <div className="bg-orange-600">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative px-4 sm:px-6 lg:px-8 py-18">
            <div className="max-w-5xl mx-auto text-center text-white">
              <h2 className="text-3xl md:text-5xl font-extrabold">
                آماده‌ای سطح بازیت رو ببری بالا؟
              </h2>

              <p className="mt-4 text-sm md:text-base text-white/90 max-w-3xl mx-auto leading-7">
                عضو باشگاه شو و ۱۵٪ تخفیف اولین خریدت رو بگیر. علاوه بر این،
                دسترسی زودتر به محصولات جدید و پیشنهادهای ویژه فقط برای اعضا.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="w-full sm:w-90">
                  <input
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    className="w-full h-12 rounded-full px-5 text-sm outline-none
                               bg-white/15 border border-white/25 text-white placeholder:text-white/70
                               focus:bg-white/20 focus:border-white/40"
                  />
                </div>

                <button
                  type="button"
                  className="h-12 px-8 rounded-full bg-white text-orange-600 font-extrabold
                             hover:bg-white/90 transition"
                >
                  دریافت ۱۵٪ تخفیف
                </button>
              </div>

              <p className="mt-4 text-xs text-white/85">
                بدون اسپم. هر زمان خواستی لغو می‌کنی.
              </p>

              <div className="mt-12">
                <div className="text-sm font-semibold text-white/95">
                  دانلود اپلیکیشن
                </div>

                <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    className="h-12 px-6 rounded-xl bg-black/25 border border-white/20
                               hover:bg-black/30 transition text-white flex items-center gap-3"
                  >
                    <Apple className="h-5 w-5" />
                    <span className="text-right leading-4">
                      <span className="block text-[10px] text-white/70">
                        Download on the
                      </span>
                      <span className="block text-sm font-extrabold">
                        App Store
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="h-12 px-6 rounded-xl bg-black/25 border border-white/20
                               hover:bg-black/30 transition text-white flex items-center gap-3"
                  >
                    <Play className="h-5 w-5" />
                    <span className="text-right leading-4">
                      <span className="block text-[10px] text-white/70">
                        Get it on
                      </span>
                      <span className="block text-sm font-extrabold">
                        Google Play
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0b0f17] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="text-white font-extrabold text-lg">
                  عضویت در باشگاه
                </div>
                <div className="mt-2 text-white/55 text-sm">
                  ۱۵٪ تخفیف اولین خرید + دسترسی زودتر به محصولات جدید.
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید"
                  className="h-12 w-full md:w-85 rounded-xl
                             bg-white/5 border border-white/10 px-4 text-sm text-white
                             placeholder:text-white/40 outline-none
                             focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
                />

                <button
                  type="button"
                  className="h-12 px-8 rounded-xl bg-orange-500 text-white font-extrabold
                             hover:bg-orange-600 transition"
                >
                  عضویت
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
