import { useParams, Link } from 'react-router-dom';

export default function Prices() {
  const { material } = useParams();
  const isKraft = material === 'kraft';
  const title = isKraft ? 'Kraft Çanta Fiyatları' : 'A.Bristol Karton Çanta Fiyatları';

  return (
    <div className="min-h-screen bg-background-50 pt-20 md:pt-24">
      <div className="bg-primary-700 py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Link
              to={isKraft ? '/fiyatlar/abristol' : '/fiyatlar/kraft'}
              className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border border-background-50/30 text-background-50 hover:bg-background-50/15"
            >
              {isKraft ? 'A.Bristol Fiyatları' : 'Kraft Fiyatları'}
            </Link>
            <span className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-accent-500 text-background-50">
              {title}
            </span>
          </div>
          <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-background-50 mb-3">
            {title}
          </h1>
          <p className="text-sm md:text-base text-background-200/80 max-w-2xl">
            {isKraft
              ? 'Doğal kraft kağıdından üretilen çevre dostu çanta fiyatları. Mat görünüm, doğal doku.'
              : '230 gr./m² A.Bristol kartondan üretilen premium çanta fiyatları. Mat veya parlak selefon kaplama.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        {/* Dikey */}
        <div className="mb-10 md:mb-14">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground-800 mb-4 flex items-center gap-2">
            <i className="ri-shopping-bag-line w-6 h-6 flex items-center justify-center text-primary-500"></i>
            Dikey Çanta Fiyatları
          </h2>
          <div className="bg-background-100 rounded-xl border border-background-200/70 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary-50 border-b border-background-200/70">
                    <th className="px-4 py-3 text-left font-semibold text-primary-700">Kod</th>
                    <th className="px-4 py-3 text-left font-semibold text-primary-700">Ebatlar</th>
                    <th className="px-4 py-3 text-right font-semibold text-primary-700">1000 Adet</th>
                    <th className="px-4 py-3 text-right font-semibold text-primary-700">3000 Adet</th>
                    <th className="px-4 py-3 text-right font-semibold text-primary-700">5000 Adet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-background-200/50">
                  {[
                    { code: isKraft ? 'D1-K' : 'D1', dim: '13 x 18.5 x 8', p1000: isKraft ? 9.50 : 8.20, p3000: isKraft ? 7.10 : 6.15, p5000: isKraft ? 6.30 : 5.40 },
                    { code: isKraft ? 'D2-K' : 'D2', dim: '17 x 25 x 6.5', p1000: isKraft ? 11.50 : 10.50, p3000: isKraft ? 8.80 : 7.41, p5000: isKraft ? 7.90 : 6.80 },
                    { code: isKraft ? 'D3-K' : 'D3', dim: '23.5 x 26 x 8', p1000: isKraft ? 16.80 : 15.20, p3000: isKraft ? 12.60 : 11.46, p5000: isKraft ? 11.40 : 10.30 },
                    { code: isKraft ? 'D5-K' : 'D5', dim: '24.5 x 37.5 x 9', p1000: isKraft ? 20.00 : 18.00, p3000: isKraft ? 15.10 : 13.67, p5000: isKraft ? 13.60 : 12.20 },
                    { code: isKraft ? 'D6-K' : 'D6', dim: '31 x 41 x 12', p1000: isKraft ? 28.50 : 26.50, p3000: isKraft ? 21.50 : 20.00, p5000: isKraft ? 19.40 : 18.50 },
                  ].map((row) => (
                    <tr key={row.code} className="hover:bg-background-50/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground-800">{row.code}</td>
                      <td className="px-4 py-3 text-foreground-600">{row.dim}</td>
                      <td className="px-4 py-3 text-right font-semibold text-foreground-700">{row.p1000.toFixed(2)} TL</td>
                      <td className="px-4 py-3 text-right font-bold text-accent-600">{row.p3000.toFixed(2)} TL</td>
                      <td className="px-4 py-3 text-right font-semibold text-foreground-700">{row.p5000.toFixed(2)} TL</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Yatay */}
        <div className="mb-10 md:mb-14">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground-800 mb-4 flex items-center gap-2">
            <i className="ri-shopping-bag-3-line w-6 h-6 flex items-center justify-center text-primary-500"></i>
            Yatay Çanta Fiyatları
          </h2>
          <div className="bg-background-100 rounded-xl border border-background-200/70 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary-50 border-b border-background-200/70">
                    <th className="px-4 py-3 text-left font-semibold text-primary-700">Kod</th>
                    <th className="px-4 py-3 text-left font-semibold text-primary-700">Ebatlar</th>
                    <th className="px-4 py-3 text-right font-semibold text-primary-700">1000 Adet</th>
                    <th className="px-4 py-3 text-right font-semibold text-primary-700">3000 Adet</th>
                    <th className="px-4 py-3 text-right font-semibold text-primary-700">5000 Adet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-background-200/50">
                  {[
                    { code: isKraft ? 'Y2-K' : 'Y2', dim: '25 x 23 x 8', p1000: isKraft ? 16.80 : 15.20, p3000: isKraft ? 12.60 : 11.46, p5000: isKraft ? 11.40 : 10.30 },
                    { code: isKraft ? 'Y3-K' : 'Y3', dim: '35 x 23 x 12', p1000: isKraft ? 24.00 : 22.00, p3000: isKraft ? 18.20 : 16.95, p5000: isKraft ? 16.40 : 15.50 },
                    { code: isKraft ? 'Y5-K' : 'Y5', dim: '42 x 32 x 10', p1000: isKraft ? 28.50 : 26.50, p3000: isKraft ? 21.50 : 20.00, p5000: isKraft ? 19.40 : 18.50 },
                    { code: isKraft ? 'Y6-K' : 'Y6', dim: '55 x 37.5 x 11', p1000: isKraft ? 32.00 : 30.00, p3000: isKraft ? 24.40 : 23.20, p5000: isKraft ? 22.00 : 21.00 },
                  ].map((row) => (
                    <tr key={row.code} className="hover:bg-background-50/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground-800">{row.code}</td>
                      <td className="px-4 py-3 text-foreground-600">{row.dim}</td>
                      <td className="px-4 py-3 text-right font-semibold text-foreground-700">{row.p1000.toFixed(2)} TL</td>
                      <td className="px-4 py-3 text-right font-bold text-accent-600">{row.p3000.toFixed(2)} TL</td>
                      <td className="px-4 py-3 text-right font-semibold text-foreground-700">{row.p5000.toFixed(2)} TL</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-accent-50 rounded-xl p-5 md:p-6 border border-accent-200/50">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center flex-shrink-0">
              <i className="ri-information-line w-5 h-5 flex items-center justify-center text-accent-700"></i>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-base text-accent-900 mb-1">Fiyat Bilgisi</h3>
              <p className="text-xs md:text-sm text-accent-700 leading-relaxed">
                Fiyatlara KDV dahil değildir. Baskı ücreti fiyatlara dahildir (tek renk baskı). 
                Tam renkli baskı için fiyat farkı uygulanır. Kargo ücreti alıcıya aittir. 
                Detaylı teklif için iletişim sayfamızdan bize ulaşabilirsiniz.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}