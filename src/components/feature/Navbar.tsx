import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  const navItems = [
    { label: 'Ana Sayfa', path: '/' },
    {
      label: 'Ebatlar',
      path: '/ebatlar',
      children: [
        { label: 'Dikey Karton Çanta', path: '/ebatlar/dikey' },
        { label: 'Yatay Karton Çanta', path: '/ebatlar/yatay' },
        { label: 'El Geçme / Zarf', path: '/ebatlar/el-gecme' },
        { label: 'Battal Boy', path: '/ebatlar/battal' },
        { label: 'Geniş Körüklü', path: '/ebatlar/genis-koruk' },
        { label: 'Mekik Kutu', path: '/ebatlar/mekik-kutu' },
      ],
    },
    {
      label: 'Fiyatlar (A.Bristol)',
      path: '/fiyatlar/abristol',
      children: [
        { label: 'Dikey Fiyatları', path: '/fiyatlar/abristol?tip=dikey' },
        { label: 'Yatay Fiyatları', path: '/fiyatlar/abristol?tip=yatay' },
        { label: 'El Geçme Fiyatları', path: '/fiyatlar/abristol?tip=el-gecme' },
        { label: 'Battal Boy Fiyatları', path: '/fiyatlar/abristol?tip=battal' },
        { label: 'Geniş Körüklü Fiyatları', path: '/fiyatlar/abristol?tip=genis-koruk' },
        { label: 'Mekik Kutu Fiyatları', path: '/fiyatlar/abristol?tip=mekik-kutu' },
      ],
    },
    {
      label: 'Fiyatlar (Kraft)',
      path: '/fiyatlar/kraft',
      children: [
        { label: 'Dikey Fiyatları', path: '/fiyatlar/kraft?tip=dikey' },
        { label: 'Yatay Fiyatları', path: '/fiyatlar/kraft?tip=yatay' },
        { label: 'El Geçme Fiyatları', path: '/fiyatlar/kraft?tip=el-gecme' },
        { label: 'Battal Boy Fiyatları', path: '/fiyatlar/kraft?tip=battal' },
        { label: 'Geniş Körüklü Fiyatları', path: '/fiyatlar/kraft?tip=genis-koruk' },
        { label: 'Mekik Kutu Fiyatları', path: '/fiyatlar/kraft?tip=mekik-kutu' },
      ],
    },
    {
      label: 'Ürünler',
      path: '/urunler',
      children: [
        { label: 'Karton Çantalar', path: '/urunler/karton' },
        { label: 'Kraft Çantalar', path: '/urunler/kraft' },
      ],
    },
    { label: 'Hesap Makinesi', path: '/hesaplama' },
    { label: 'Mockup', path: '/mockup' },
    { label: 'Hakkımızda', path: '/hakkimizda' },
    { label: 'İletişim', path: '/iletisim' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const isHomePage = location.pathname === '/';
  const showSolidBg = scrolled || !isHomePage;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolidBg
          ? 'bg-background-50/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="w-full">
        <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0 cursor-pointer">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary-500 flex items-center justify-center">
              <i className="ri-shopping-bag-3-line text-background-50 text-xl md:text-2xl w-6 h-6 flex items-center justify-center"></i>
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-bold text-sm md:text-lg leading-tight transition-colors duration-300 ${showSolidBg ? 'text-primary-700' : 'text-background-50'}`}>
                Ankara Karton
              </span>
              <span className={`font-heading text-xs md:text-sm leading-tight transition-colors duration-300 ${showSolidBg ? 'text-primary-500' : 'text-background-100'}`}>
                Çanta
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer flex items-center gap-1 ${
                    isActive(item.path)
                      ? showSolidBg
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-background-50 bg-white/15'
                      : showSolidBg
                        ? 'text-foreground-700 hover:text-primary-600 hover:bg-primary-50/50'
                        : 'text-background-100 hover:text-background-50 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <i className="ri-arrow-down-s-line w-4 h-4 flex items-center justify-center text-xs"></i>
                  )}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-background-50 rounded-lg shadow-lg border border-background-200/70 py-2 overflow-hidden">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.path}
                        className="block px-4 py-2 text-sm text-foreground-700 hover:text-primary-600 hover:bg-primary-50/40 transition-colors cursor-pointer"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
              showSolidBg
                ? 'text-foreground-700 hover:bg-background-100'
                : 'text-background-50 hover:bg-white/15'
            }`}
          >
            <i className={`${mobileOpen ? 'ri-close-line' : 'ri-menu-line'} w-6 h-6 flex items-center justify-center text-xl`}></i>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-background-50/98 backdrop-blur-md border-t border-background-200/70 max-h-[calc(100vh-80px)] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    to={item.path}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive(item.path)
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-foreground-700 hover:bg-background-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-primary-200 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.path}
                          className="block px-3 py-2 rounded-md text-sm text-foreground-600 hover:text-primary-600 hover:bg-primary-50/30 transition-colors cursor-pointer"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}