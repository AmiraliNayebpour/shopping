import Header from "./components/Header";

export default function Layout({ children }) {
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-slate-100">
      <Header />
      <main className="px-4 py-6" dir="rtl">{children}</main>
    </div>
    </>
  );
}
