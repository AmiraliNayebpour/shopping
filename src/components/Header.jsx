import { NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, User } from "lucide-react";
import useCartStore from "../stores/useCartStore";
import useUserStore from "../stores/useUserStore";

export default function Header() {
  const navigate = useNavigate();

  const totalQuantity = useCartStore((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0),
  );

  const { isLoggedIn } = useUserStore();

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? "text-white" : "text-white/65 hover:text-white"
    }`;

  const iconBtn =
    "h-10 w-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition inline-flex items-center justify-center text-white/75 hover:text-white";

  return (
    <header className="w-full bg-[#0b0f17] text-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-3 select-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-orange-500 to-orange-600">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>

            <span className="text-lg font-extrabold tracking-wide">
              StyleHub
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7">
            <NavLink to="/" className={navClass}>
              خانه
            </NavLink>

            <NavLink to="/allproducts" className={navClass}>
              فروشگاه
            </NavLink>

            <NavLink to="/aboutus" className={navClass}>
              درباره ما
            </NavLink>

            <NavLink to="/contactus" className={navClass}>
              تماس با ما
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className={iconBtn}
              aria-label={isLoggedIn ? "پروفایل" : "ورود"}
              onClick={() => navigate(isLoggedIn ? "/profile" : "/login")}
            >
              <User className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => navigate("/cart")}
              className={`${iconBtn} relative`}
              aria-label="سبد خرید"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1.5 rounded-full bg-amber-500 text-[11px] font-extrabold text-black inline-flex items-center justify-center">
                  {totalQuantity}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-white/10" />
    </header>
  );
}
