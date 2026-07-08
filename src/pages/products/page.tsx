import { useParams, Link } from 'react-router-dom';
import { bagCategories } from '@/mocks/products';

export default function Products() {
  const { type } = useParams();
  const filtered = type ? bagCategories.filter((c) => c.id === type || (type === 'karton' && c.id !== 'mekik-kutu') || (type === 'kraft')) : bagCategories;

  return (
    <div className="min-h-screen bg-background-50 pt-20 md:pt-24">
      <div className="bg-primary-700 py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-background-50 mb-3">
            {type === 'karton' ? 'Karton Çantalar' : type === 'kraft' ? 'Kraft Çantalar' : 'Ürünlerimiz'}
          </h1>
          <p className="text-sm md:text-base text-background-200/80 max-w-2xl mx-auto">
            {type === 'karton'
              ? 'A.Bristol kartondan üretilen premium karton çanta modellerimiz. Mat veya parlak selefon kaplama seçenekleri.'
              : type === 'kraft'
                ? 'Doğal kraft kağıdından üretilen çevre dostu çanta modellerimiz. Doğal görünüm, dayanıklı yapı.'
                : 'Tüm karton ve kraft çanta ürün yelpazemiz. Her sektöre uygun özel tasarım ve baskı çözümleri.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {filtered.map((cat) => (
            <Link
              key={cat.id}
              to={cat.route}
              className="group bg-background-50 rounded-xl overflow-hidden border border-background-200/70 hover:border-primary-300/60 hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-44 md:h-52 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  width={600}
                  height={400}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent"></div>
              </div>
              <div className="p-4 md:p-5">
                <h3 className="font-heading font-semibold text-base md:text-lg text-foreground-800 group-hover:text-primary-600 transition-colors mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs md:text-sm text-foreground-500 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}