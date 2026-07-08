import { useParams, Link } from 'react-router-dom';
import { bagCategories } from '@/mocks/products';

export default function DimensionDetail() {
  const { type } = useParams();
  const category = bagCategories.find((c) => c.id === type);

  if (!category) {
    return (
      <div className="min-h-screen bg-background-50 pt-20 md:pt-24 px-4">
        <div className="max-w-7xl mx-auto py-16 text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground-800 mb-4">Kategori Bulunamadı</h1>
          <Link to="/ebatlar" className="text-primary-600 hover:underline cursor-pointer">Tüm Ebatlara Dön</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50 pt-20 md:pt-24">
      <div className="bg-primary-700 py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <Link to="/ebatlar" className="text-sm text-background-200/70 hover:text-background-50 transition-colors cursor-pointer mb-3 inline-flex items-center gap-1">
            <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center"></i>
            Tüm Ebatlar
          </Link>
          <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-background-50 mb-3">
            {category.name} Ebatları
          </h1>
          <p className="text-sm md:text-base text-background-200/80 max-w-2xl">
            {category.description}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="bg-background-100 rounded-xl border border-background-200/70 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary-50 border-b border-background-200/70">
                  <th className="px-4 py-3 text-left font-semibold text-primary-700">Kod</th>
                  <th className="px-4 py-3 text-left font-semibold text-primary-700">Ebatlar (GxYxD cm)</th>
                  <th className="px-4 py-3 text-left font-semibold text-primary-700">Malzeme</th>
                  <th className="px-4 py-3 text-left font-semibold text-primary-700">Kulup</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-background-200/50">
                {[
                  { code: 'Örnek-1', dimensions: '17 x 25 x 6.5', material: '230 gr./m² A.Bristol', handle: '32 cm x 2, PP 5 mm' },
                  { code: 'Örnek-2', dimensions: '23.5 x 26 x 8', material: '230 gr./m² A.Bristol', handle: '32 cm x 2, PP 5 mm' },
                  { code: 'Örnek-3', dimensions: '24.5 x 37.5 x 9', material: '230 gr./m² A.Bristol', handle: '32 cm x 2, PP 5 mm' },
                ].map((row) => (
                  <tr key={row.code} className="hover:bg-background-50/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground-800">{row.code}</td>
                    <td className="px-4 py-3 text-foreground-600">{row.dimensions}</td>
                    <td className="px-4 py-3 text-foreground-600">{row.material}</td>
                    <td className="px-4 py-3 text-foreground-600">{row.handle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-xs text-foreground-400 mt-4">
          * Tüm ölçüler milimetrik hassasiyetle üretilmektedir. ±2 mm tolerans payı olabilir.
        </p>
      </div>
    </div>
  );
}