import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import usePostLogin from "../hooks/usePostLogin";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  username: yup
    .string()
    .min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد")
    .required("نام کاربری الزامی است"),
  password: yup
    .string()
    .min(4, "رمز عبور باید حداقل ۴ کاراکتر باشد")
    .required("رمز عبور الزامی است"),
});

export default function Login() {
  const navigate = useNavigate();
  const { mutate, isPending, isError, error } = usePostLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  function submitHandler(formData) {
    mutate(formData, {
      onSuccess: () => navigate("/admin"),
    });
  }

  return (
    <div
      className="min-h-[calc(100vh-140px)] w-full bg-[#070A10] text-white"
      dir="rtl"
    >
      <div className="relative min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-10">
        <div className="absolute inset-0 bg-[#070A10]" />
        <div className="absolute inset-0 opacity-[0.10] bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="absolute -top-40 -right-40 h-130 w-130 rounded-full bg-orange-500/20 blur-[140px]" />
        <div className="absolute -bottom-44 -left-44 h-130 w-130 rounded-full bg-amber-500/10 blur-[160px]" />

        <div className="relative w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-white/3 backdrop-blur-xl shadow-[0_25px_80px_rgba(0,0,0,0.55)]">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-[#0B0F17]" />
              <div className="absolute -right-16 top-0 h-130 w-130 rounded-full border-38 border-orange-500/80 blur-[0.5px]" />
              <div className="absolute -right-28 top-40 h-130 w-130 rounded-full border-46 border-orange-400/70 blur-[0.5px]" />
              <div className="absolute inset-0 bg-linear-to-l from-black/0 via-black/10 to-black/35" />
              <div className="absolute bottom-6 left-6 text-xs text-white/40">
                v1.0.0
              </div>
            </div>

            <div className="relative p-7 sm:p-10">
              <div className="flex items-center justify-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_18px_rgba(249,115,22,0.6)]" />
                </span>
              </div>

              <h1 className="mt-5 text-center text-3xl font-extrabold">
                خوش آمدید
              </h1>
              <p className="mt-2 text-center text-sm text-white/55 leading-7">
                برای ادامه، نام کاربری و رمز عبور خود را وارد کنید.
              </p>

              {isError && (
                <div className="mt-6 rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                  {String(error?.message || "خطا در ورود. دوباره تلاش کنید.")}
                </div>
              )}

              <form
                onSubmit={handleSubmit(submitHandler)}
                className="mt-8 space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-white/80">
                    ایمیل / نام کاربری
                  </label>
                  <input
                    type="text"
                    placeholder="مثلاً: johnd"
                    {...register("username")}
                    className={`mt-2 h-11 w-full rounded-2xl border bg-white/4 px-4 text-sm text-white placeholder:text-white/35
                                outline-none transition
                                focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20
                                ${errors.username ? "border-red-400/60" : "border-white/10"}`}
                  />
                  {errors.username && (
                    <p className="mt-2 text-xs text-red-200">
                      {errors.username.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-white/80">
                    رمز عبور
                  </label>
                  <input
                    type="password"
                    placeholder="مثلاً: m38rmF$"
                    {...register("password")}
                    className={`mt-2 h-11 w-full rounded-2xl border bg-white/4 px-4 text-sm text-white placeholder:text-white/35
                                outline-none transition
                                focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20
                                ${errors.password ? "border-red-400/60" : "border-white/10"}`}
                  />
                  {errors.password && (
                    <p className="mt-2 text-xs text-red-200">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1 text-sm text-white/70">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-white/20 bg-white/10 accent-orange-500"
                    />
                    مرا به خاطر بسپار
                  </label>

                  <button
                    type="button"
                    onClick={() => alert("فعلاً پیاده‌سازی نشده 🙂")}
                    className="text-white/65 hover:text-white transition"
                  >
                    فراموشی رمز عبور
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="mt-2 w-full h-11 rounded-2xl bg-orange-500 text-white font-extrabold
                             shadow-[0_18px_45px_rgba(249,115,22,0.25)]
                             hover:bg-orange-400 transition
                             disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isPending ? "در حال ورود..." : "ادامه"}
                </button>

                <div className="relative py-2">
                  <div className="h-px w-full bg-white/10" />
                  <div className="absolute inset-x-0 -top-2 flex justify-center">
                    <span className="px-3 text-[11px] text-white/40 bg-[#0B0F17]">
                      یا
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="w-full h-11 rounded-2xl border border-white/10 bg-white/5
                             text-white/80 font-bold hover:bg-white/10 transition"
                >
                  ساخت حساب جدید
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="w-full h-11 rounded-2xl border border-white/10 bg-white/5
                             text-white/80 font-bold hover:bg-white/10 transition"
                >
                  بازگشت به صفحه اصلی
                </button>

                <div className="mt-2 rounded-2xl border border-white/10 bg-white/3 p-4 text-xs text-white/75">
                  <div className="font-extrabold mb-2 text-white/85">
                    اطلاعات تست:
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">نام کاربری:</span>
                    <span className="font-mono">johnd</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-white/50">رمز عبور:</span>
                    <span className="font-mono">m38rmF$</span>
                  </div>
                </div>
              </form>

              <p className="mt-6 text-center text-[11px] text-white/35 leading-6">
                با ورود، شما قوانین و حریم خصوصی را می‌پذیرید.
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-white/10" />
        </div>
      </div>
    </div>
  );
}
