import { Heart, Leaf, Star, ShieldCheck, Zap, Globe2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import about from "../assets/About.jpg";

const STATS = [
  { value: "500K+", label: "مشتری راضی" },
  { value: "200+", label: "مدل کفش" },
  { value: "15", label: "کشور" },
  { value: "4.9", label: "میانگین امتیاز" },
];

const VALUES = [
  {
    icon: Zap,
    title: "نوآوری",
    desc: "مرزها را با متریال و تکنولوژی‌های جدید جابه‌جا می‌کنیم تا بهترین تجربه را بسازیم.",
  },
  {
    icon: Heart,
    title: "محبت به مشتری",
    desc: "بازخورد شما مسیر ما را شکل می‌دهد و باعث بهتر شدن محصولات و خدماتمان می‌شود.",
  },
  {
    icon: Leaf,
    title: "پایداری",
    desc: "متعهد به کاهش اثر محیط‌زیستی با متریال پایدار و تولید مسئولانه هستیم.",
  },
];

const TESTIMONIALS = [
  {
    name: "مارکوس چن",
    role: "دونده ماراتن",
    text: "Stride واقعاً تجربه دویدن من رو متحول کرد. Velocity Runner Pro کمک کرد رکوردم رو بهتر کنم.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    rating: 5,
  },
  {
    name: "امیلی رودریگز",
    role: "مربی فیتنس",
    text: "برای کلاس‌هام همیشه Stride می‌پوشم. هم شیکه هم راحت، و بعد از روز طولانی پا درد نمی‌گیرم.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80",
    rating: 5,
  },
  {
    name: "دیوید کیم",
    role: "علاقه‌مند به کتونی",
    text: "کیفیت و توجه به جزئیات عالیه. ۱۵ ساله کتونی جمع می‌کنم و Stride شده برند ثابت من.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    rating: 5,
  },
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

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-extrabold text-orange-500">
        {value}
      </div>
      <div className="mt-2 text-sm text-white/55">{label}</div>
    </div>
  );
}

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <main dir="rtl" className="min-h-screen bg-[#0b0f17] text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-[#0b0f17]" />
        <div className="absolute inset-0 bg-linear-to-l from-orange-500/15 via-transparent to-transparent" />
        <div className="absolute -top-24 -right-24 h-130 w-130 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-130 w-130 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-2 text-xs text-orange-200">
              داستان ما
            </span>

            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight">
              ما به قدرتِ
              <br />
              <span className="text-orange-500">یک قدمِ درست</span>
              <br />
              باور داریم
            </h1>

            <p className="mt-5 text-sm md:text-base leading-7 text-white/60">
              از سال ۲۰۱۸، Stride با یک ایده ساده شروع شد: کفش نباید شما را بین
              استایل و راحتی مجبور به انتخاب کند. هر محصول برای حرکت با شما،
              حمایت از شما و بهتر دیده شدن شما ساخته می‌شود.
            </p>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-black/35">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              {STATS.map((s) => (
                <Stat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="absolute inset-0 bg-linear-to-b from-[#0b0f17] via-[#0c1422] to-[#0b0f17]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs font-extrabold tracking-widest text-orange-500">
                ماموریت ما
              </div>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">
                هر قدم مهم است
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/60">
                ما روی ساخت محصولاتی تمرکز می‌کنیم که فقط ظاهر خوب ندارند—بلکه
                حس فوق‌العاده‌ای هم می‌دهند و عملکرد را بهتر می‌کنند.
              </p>

              <p className="mt-4 text-sm leading-7 text-white/60">
                با طراحان و متخصصان متریال همکاری می‌کنیم تا راحتی، دوام و
                پشتیبانی بی‌نقص ارائه شود؛ از ورزشکارها تا استفاده روزمره.
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-start gap-3">
                    <span className="h-10 w-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                      <ShieldCheck className="h-5 w-5 text-orange-300" />
                    </span>
                    <div>
                      <div className="font-extrabold">کیفیت اول</div>
                      <div className="mt-1 text-xs text-white/55 leading-6">
                        متریال ممتاز، تست دقیق
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-start gap-3">
                    <span className="h-10 w-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                      <Globe2 className="h-5 w-5 text-orange-300" />
                    </span>
                    <div>
                      <div className="font-extrabold">اکو-فرندلی</div>
                      <div className="mt-1 text-xs text-white/55 leading-6">
                        مواد بازیافتی و پایدار
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                <div className="relative overflow-hidden rounded-2xl aspect-4/3 bg-black/30">
                  <img
                    src={about}
                    alt="About"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent" />

                  <div className="absolute bottom-4 right-4 rounded-2xl border border-white/10 bg-[#0f1a2d]/75 backdrop-blur px-4 py-3">
                    <div className="text-xs text-white/60">از سال ۲۰۱۸</div>
                    <div className="text-xl font-extrabold">۶ سال</div>
                    <div className="mt-1 text-xs text-white/55">
                      نوآوری مداوم
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-orange-500/15 blur-3xl" />
              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-orange-500/15 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/10">
        <div className="absolute inset-0 bg-linear-to-b from-[#0b0f17] via-[#0c1422] to-[#0b0f17]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="text-xs font-extrabold tracking-widest text-orange-500">
              ارزش‌های ما
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">
              چه چیزی ما را جلو می‌برد
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-7
                             shadow-[0_10px_30px_rgba(0,0,0,0.25)]
                             hover:bg-white/10 hover:border-white/20 transition"
                >
                  <div className="h-12 w-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-orange-300" />
                  </div>

                  <div className="mt-6 text-lg font-extrabold">{v.title}</div>
                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/10">
        <div className="absolute inset-0 bg-linear-to-b from-[#0b0f17] via-[#0c1422] to-[#0b0f17]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="text-xs font-extrabold tracking-widest text-orange-500">
              نظرات
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">
              محبوب بین ورزشکارها و علاقه‌مندان
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-7
                           hover:bg-white/10 hover:border-white/20 transition"
              >
                <StarsRow count={t.rating} />
                <p className="mt-5 text-sm leading-7 text-white/70">
                  “{t.text}”
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-extrabold">{t.name}</div>
                    <div className="text-xs text-white/50">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/10">
        <div className="absolute inset-0 bg-linear-to-b from-[#0b0f17] via-[#0c1422] to-[#0b0f17]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-[32px] bg-orange-600 overflow-hidden">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.35) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />
            <div className="relative px-6 sm:px-10 py-12 sm:py-14 text-center">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                آماده‌ای بهترین انتخابت رو پیدا کنی؟
              </h3>
              <p className="mt-4 text-white/85 leading-7 max-w-2xl mx-auto">
                کالکشن ما رو ببین و وارد دنیای راحتی و استایل شو. ارسال رایگان
                برای سفارش‌های بالای ۷۵ دلار.
              </p>

              <div className="mt-9 flex items-center justify-center">
                <button
                  onClick={() => navigate("/allproducts")}
                  className="h-12 px-9 rounded-full bg-white text-orange-700 font-extrabold
                             hover:bg-white/90 transition inline-flex items-center gap-2"
                >
                  مشاهده محصولات
                  <span className="text-orange-600">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
