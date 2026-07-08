import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary-800 text-background-100">
      {/* Main footer content */}
      <div className="px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center">
                <i className="ri-shopping-bag-3-line text-background-50 text-xl w-6 h-6 flex items-center justify-center"></i>
              </div>
              <span className="font-heading font-bold text-lg text-background-50">Ankara Karton Çanta</span>
            </div>
            <p className="text-sm text-background-200 leading-relaxed mb-4">
              Ankara merkezli karton ve kraft çanta imalatçısı. Özel baskılı,
              uygun fiyatlı çanta üretimi. 1000, 3000, 5000 adet sipariş seçenekleri.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-primary-700 flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer">
                <i className="ri-facebook-fill w-4 h-4 flex items-center justify-center text-background-50"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary-700 flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer">
                <i className="ri-instagram-line w-4 h-4 flex items-center justify-center text-background-50"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary-700 flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer">
                <i className="ri-whatsapp-line w-4 h-4 flex items-center justify-center text-background-50"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-background-50 mb-4 text-sm uppercase tracking-wide">
              Hızlı Bağlantılar
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/ebatlar" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Çanta Ebatları
                </Link>
              </li>
              <li>
                <Link to="/fiyatlar/abristol" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  A.Bristol Fiyatları
                </Link>
              </li>
              <li>
                <Link to="/fiyatlar/kraft" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Kraft Fiyatları
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Ürünlerimiz
                </Link>
              </li>
              <li>
                <Link to="/hakkimizda" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Hakkımızda
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Types */}
          <div>
            <h4 className="font-heading font-semibold text-background-50 mb-4 text-sm uppercase tracking-wide">
              Çanta Çeşitleri
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/ebatlar/dikey" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Dikey Karton Çanta
                </Link>
              </li>
              <li>
                <Link to="/ebatlar/yatay" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Yatay Karton Çanta
                </Link>
              </li>
              <li>
                <Link to="/ebatlar/el-gecme" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  El Geçme / Zarf
                </Link>
              </li>
              <li>
                <Link to="/ebatlar/battal" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Battal Boy Çanta
                </Link>
              </li>
              <li>
                <Link to="/ebatlar/genis-koruk" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Geniş Körüklü Çanta
                </Link>
              </li>
              <li>
                <Link to="/ebatlar/mekik-kutu" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  Mekik Kutu
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-background-50 mb-4 text-sm uppercase tracking-wide">
              İletişim
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                  <i className="ri-map-pin-line text-accent-400 w-4 h-4 flex items-center justify-center"></i>
                </div>
                <span className="text-sm text-background-200">
                  Ankara, Türkiye
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line text-accent-400 w-4 h-4 flex items-center justify-center"></i>
                </div>
                <a href="tel:+903126667224" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  +90 312 666 72 24
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-accent-400 w-4 h-4 flex items-center justify-center"></i>
                </div>
                <a href="mailto:info@ankarakartoncanta.com" className="text-sm text-background-200 hover:text-background-50 transition-colors cursor-pointer">
                  info@ankarakartoncanta.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-time-line text-accent-400 w-4 h-4 flex items-center justify-center"></i>
                </div>
                <span className="text-sm text-background-200">
                  Hafta içi 08:30 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-700/50 px-4 md:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-background-300">
            © 2026 Ankara Karton Çanta. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-background-300">
            Sitemizde yer alan görsellerin izinsiz kullanılması yasaktır.
          </p>
        </div>
      </div>
    </footer>
  );
}
