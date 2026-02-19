import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const FAQS = [
  {
    q: "شرایط مرجوعی شما چیست؟",
    a: "تا ۷ روز بعد از تحویل، اگر محصول استفاده نشده باشد امکان مرجوعی دارید.",
  },
  {
    q: "ارسال چقدر زمان می‌برد؟",
    a: "معمولاً بین ۲ تا ۴ روز کاری (بسته به شهر مقصد و شلوغی ارسال).",
  },
  {
    q: "چطور سفارشم را پیگیری کنم؟",
    a: "از بخش «پیگیری سفارش» در حساب کاربری یا از طریق پشتیبانی با شماره سفارش.",
  },
  {
    q: "آیا امکان تغییر یا لغو سفارش وجود دارد؟",
    a: "تا قبل از ارسال، امکان تغییر/لغو وجود دارد. سریع با پشتیبانی تماس بگیرید.",
  },
];

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen((s) => !s)}
      className="w-full text-right rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition px-5 py-4"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm font-extrabold text-white">{item.q}</div>
        <ChevronDown
          className={`h-4 w-4 text-white/60 transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>

      {open && (
        <div className="mt-3 text-xs leading-6 text-white/60">{item.a}</div>
      )}
    </button>
  );
}

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-[#0b0f17] text-white" dir="rtl">
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 border border-orange-500/20 px-4 py-2 text-xs text-orange-200">
              پشتیبانی و ارتباط با ما
            </span>

            <h1 className="mt-5 text-3xl md:text-5xl font-extrabold">
              در تماس باشید
            </h1>

            <p className="mt-3 text-sm text-white/55 max-w-2xl mx-auto leading-7">
              سؤال دارید؟ نیاز به پیگیری سفارش دارید؟ یا فقط می‌خواید پیشنهاد
              بدید؟ ما خیلی سریع پاسخ می‌دیم.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <ContactCard
              icon={Mail}
              title="ایمیل"
              desc="پاسخ‌گویی در کمتر از ۲۴ ساعت"
              value="support@trendstore.com"
            />
            <ContactCard
              icon={Phone}
              title="تماس"
              desc="شنبه تا پنجشنبه — ۸ تا ۱۸"
              value="۰۹۱۲-۱۲۳-۴۵۶۷"
            />
            <ContactCard
              icon={MessageCircle}
              title="چت آنلاین"
              desc="پشتیبانی سریع ۲۴/۷"
              value="شروع گفتگو"
              isLink
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <h2 className="text-xl font-extrabold">ارسال پیام</h2>
            <p className="mt-2 text-sm text-white/55 leading-7">
              فرم زیر را پر کنید؛ تیم ما معمولاً در کمتر از ۲۴ ساعت پاسخ می‌دهد.
            </p>

            <form className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/70">نام</label>
                  <input
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm outline-none
                               focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500/40"
                    placeholder="مثلاً علی"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70">نام خانوادگی</label>
                  <input
                    className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm outline-none
                               focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500/40"
                    placeholder="مثلاً رضایی"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/70">ایمیل</label>
                <input
                  className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm outline-none
                             focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500/40"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-xs text-white/70">موضوع</label>
                <select
                  className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm outline-none
                             focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500/40"
                >
                  <option>سؤال عمومی</option>
                  <option>پیگیری سفارش</option>
                  <option>مرجوعی و تعویض</option>
                  <option>همکاری / پیشنهاد</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-white/70">پیام</label>
                <textarea
                  className="mt-2 min-h-36 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none
                             focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500/40"
                  placeholder="پیام خود را بنویسید..."
                />
              </div>

              <button
                type="button"
                className="h-12 w-full rounded-xl bg-orange-600 text-white font-extrabold
                           hover:bg-orange-500 transition shadow-lg shadow-orange-600/25"
              >
                ارسال پیام
              </button>

              <p className="text-[11px] text-white/40 leading-6">
                با ارسال پیام، قوانین حریم خصوصی را می‌پذیرید.
              </p>
            </form>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <h2 className="text-xl font-extrabold">سوالات متداول</h2>
            <p className="mt-2 text-sm text-white/55">
              پاسخ سوالات رایج را اینجا پیدا کنید.
            </p>

            <div className="mt-6 space-y-3">
              {FAQS.map((f, i) => (
                <FaqItem key={i} item={f} />
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-extrabold">هنوز سوال دارید؟</div>
              <div className="mt-2 text-xs text-white/60 leading-6">
                اگر جواب موردنظر را پیدا نکردید، از چت آنلاین کمک بگیرید.
              </div>
              <button
                type="button"
                className="mt-3 text-sm text-orange-300 hover:text-orange-200 transition"
              >
                شروع چت آنلاین →
              </button>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-7">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-xl font-extrabold">بازدید حضوری</h2>
              <p className="mt-2 text-sm text-white/55 leading-7">
                اگر دوست دارید محصول را از نزدیک ببینید یا راهنمایی دقیق‌تری
                بگیرید، حضوری هم در خدمتیم.
              </p>

              <div className="mt-6 space-y-4">
                <InfoRow
                  icon={MapPin}
                  title="آدرس"
                  desc="تهران، خیابان مثال، پلاک ۱۲۳"
                />
                <InfoRow
                  icon={Clock}
                  title="ساعات کاری"
                  desc={
                    <>
                      شنبه تا پنجشنبه: ۱۰ تا ۲۰
                      <br />
                      جمعه: ۱۲ تا ۱۷
                    </>
                  }
                />
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 min-h-56 flex items-center justify-center relative overflow-hidden">
              <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-500/15 blur-[90px]" />
              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-orange-500/10 blur-[90px]" />
              <div className="relative text-white/45 text-sm">
                Map Placeholder
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <div className="text-sm font-extrabold">عضویت در خبرنامه</div>
              <div className="mt-1 text-xs text-white/55">
                تخفیف‌ها، محصولات جدید و پیشنهادهای ویژه را دریافت کنید.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                className="h-11 w-full md:w-72 rounded-xl border border-white/10 bg-black/20 px-4 text-sm outline-none
                           focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500/40"
              />

              <button
                type="button"
                className="h-11 px-7 rounded-xl bg-orange-600 text-white font-extrabold hover:bg-orange-500 transition"
              >
                عضویت
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ContactCard({ icon: Icon, title, desc, value, isLink = false }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center hover:bg-white/10 transition">
      <div className="mx-auto h-11 w-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
        <Icon className="h-5 w-5 text-orange-200" />
      </div>

      <div className="mt-4 font-extrabold">{title}</div>
      <div className="mt-2 text-xs text-white/55">{desc}</div>

      <div
        className={`mt-3 text-sm ${
          isLink ? "text-orange-300 hover:text-orange-200" : "text-orange-200"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <span className="h-10 w-10 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
        <Icon className="h-5 w-5 text-orange-200" />
      </span>

      <div>
        <div className="text-sm font-extrabold">{title}</div>
        <div className="mt-1 text-xs text-white/55 leading-6">{desc}</div>
      </div>
    </div>
  );
}
