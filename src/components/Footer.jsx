import { NavLink } from "react-router-dom";
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import visa from "../assets/banks/Visa.png";
import mc from "../assets/banks/MC.png";
import amex from "../assets/banks/Amex.png";

export default function Footer() {
  const year = new Date().getFullYear();

  const linkClass = "text-sm text-white/55 hover:text-orange-400 transition";

  const titleClass = "text-sm font-extrabold text-white";

  return (
    <footer className="bg-[#0b0f17] text-white" dir="rtl">
      <div className="h-px w-full bg-white/10" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-orange-500 to-orange-600 shadow-lg shadow-orange-500/30">
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>

              <span className="text-xl font-extrabold tracking-wide">
                StyleHub
              </span>
            </div>

            <p className="text-sm text-white/55 leading-7 max-w-sm">
              فروشگاهی مدرن برای تجربه خرید سریع، امن و متفاوت. محصولات باکیفیت
              برای استایل روزمره و حرفه‌ای شما.
            </p>

            <div className="flex items-center gap-3 pt-2" dir="ltr">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-full border border-white/10 bg-white/5
                             hover:bg-orange-500/15 hover:border-orange-500/30
                             transition flex items-center justify-center
                             text-white/70 hover:text-orange-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h3 className={titleClass}>فروشگاه</h3>
            <ul className="space-y-3">
              <li>
                <NavLink className={linkClass} to="/allproducts">
                  تمامی محصولات
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/allproducts">
                  جدیدترین‌ها
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/allproducts">
                  پرفروش‌ترین‌ها
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/allproducts">
                  محصولات ویژه
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/allproducts">
                  تخفیف‌ها
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className={titleClass}>راهنما</h3>
            <ul className="space-y-3">
              <li>
                <NavLink className={linkClass} to="/#faq">
                  سوالات متداول
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/#returns">
                  ارسال و مرجوعی
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/#size-guide">
                  راهنمای سایز
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/contactus">
                  تماس با ما
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/#orders">
                  پیگیری سفارش
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className={titleClass}>درباره ما</h3>
            <ul className="space-y-3">
              <li>
                <NavLink className={linkClass} to="/aboutus">
                  داستان ما
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/aboutus">
                  مسئولیت اجتماعی
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/aboutus">
                  همکاری با ما
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/aboutus">
                  فرصت‌های شغلی
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/aboutus">
                  نمایندگی‌ها
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xs text-white/45">
            © {year} استایل هاب. تمامی حقوق محفوظ است.
          </div>

          <div className="flex items-center gap-6">
            <NavLink
              className="text-xs text-white/45 hover:text-orange-400 transition"
              to="/privacy"
            >
              حریم خصوصی
            </NavLink>

            <NavLink
              className="text-xs text-white/45 hover:text-orange-400 transition"
              to="/terms"
            >
              قوانین و مقررات
            </NavLink>

            <div className="flex items-center gap-2" dir="ltr">
              {[visa, mc, amex].map((icon, i) => (
                <span
                  key={i}
                  className="h-8 w-12 rounded-md border border-white/10 bg-white/5
                             flex items-center justify-center"
                >
                  <img
                    src={icon}
                    alt="payment"
                    className="h-6 object-contain opacity-90"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
