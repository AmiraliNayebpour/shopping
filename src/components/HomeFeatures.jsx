import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "الکساندرا چن",
    role: "مشتری وفادار",
    text: "اینجا تبدیل شده به انتخاب همیشگی من برای خرید باکیفیت. توجه به جزئیات و پشتیبانی مشتری واقعاً عالیه.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    rating: 5,
  },
  {
    name: "مارکوس جانسون",
    role: "خریدار حرفه‌ای",
    text: "بالاخره یه فروشگاه پیدا کردم که کیفیت و استایل رو با هم داره. هر خریدی فراتر از انتظارم بوده.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    rating: 5,
  },
  {
    name: "سوفی ویلیامز",
    role: "مشتری راضی",
    text: "این خرید یکی از بهترین تجربه‌هام بود. هم کیفیت عالی، هم حس لوکس و حرفه‌ای. واقعاً ارزشش رو داشت.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80",
    rating: 5,
  },
];

const STATS = [
  { value: "50K+", label: "مشتری خوشحال" },
  { value: "4.9/5", label: "میانگین امتیاز" },
  { value: "15K+", label: "نظر ۵ ستاره" },
  { value: "98%", label: "پیشنهاد می‌کنند" },
];

function StarsRow({ count = 5 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

export default function HomeFeatures() {
  return (
    <section
      className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-[#0b0f17]"
      dir="rtl"
    >
      <div className="px-4 sm:px-6 lg:px-8 py-18">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <span
              className="inline-flex items-center rounded-full px-4 py-2 text-xs font-bold
                             bg-orange-500/10 text-orange-300 border border-orange-500/20"
            >
              رضایت مشتریان
            </span>

            <h2 className="mt-5 text-3xl md:text-4xl font-extrabold text-white">
              نظر مشتریان ما
            </h2>

            <p className="mt-3 text-sm md:text-base text-white/55 max-w-2xl mx-auto leading-7">
              به جمع مشتریان راضی ما بپیوندید و با خیال راحت خرید کنید.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur
                           hover:bg-white/8 hover:border-white/20 transition p-7"
              >
                <StarsRow count={t.rating} />

                <p className="mt-5 text-sm leading-7 text-white/70">
                  “{t.text}”
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />

                  <div>
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 h-px w-full bg-white/10" />

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`text-center px-4 ${
                  i !== 0 ? "md:border-r md:border-white/10" : ""
                }`}
              >
                <div className="text-3xl md:text-4xl font-extrabold text-white">
                  {s.value}
                </div>
                <div className="mt-2 text-xs md:text-sm text-white/40">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
