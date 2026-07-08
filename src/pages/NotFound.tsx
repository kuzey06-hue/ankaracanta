import { useLocation, Link } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 bg-background-50 pt-20">
      <h1 className="absolute bottom-0 text-9xl md:text-[12rem] font-black text-background-100 select-none pointer-events-none z-0">
        404
      </h1>
      <div className="relative z-10">
        <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-6">
          <i className="ri-error-warning-line w-10 h-10 flex items-center justify-center text-primary-500 text-4xl"></i>
        </div>
        <h1 className="font-heading text-xl md:text-2xl font-semibold mt-6 text-foreground-800">
          Sayfa Bulunamadı
        </h1>
        <p className="mt-2 text-sm text-foreground-400 font-mono">{location.pathname}</p>
        <p className="mt-4 text-base md:text-lg text-foreground-500 max-w-md">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-background-50 font-medium rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer"
        >
          <i className="ri-home-line w-4 h-4 inline-flex items-center justify-center"></i>
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}