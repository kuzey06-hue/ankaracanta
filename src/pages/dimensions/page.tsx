import { Link } from 'react-router-dom';
import { bagCategories } from '@/mocks/products';

export default function Dimensions() {
  return (
    <div className="min-h-screen bg-background-50 pt-20 md:pt-24">
      {/* Header */}
      <div className="bg-primary-700 py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-background-50 mb-3">
            Çanta Ebatları
          </h1>
          <p className="text-sm md:text-base text-background-200/80 max-w-2xl mx-auto">
            Tüm karton ve kraft çanta modellerimizin detaylı ölçü bilgileri. 
            Genişlik x Yükseklik x Derinlik (cm) formatında sunulmuştur.
          </p>
        </div>
      </div>

      {/* Category Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {bagCategories.map((cat) => (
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
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading font-semibold text-base md:text-lg text-foreground-800 group-hover:text-primary-600 transition-colors">
                    {cat.name}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center text-primary-500 group-hover:text-background-50 transition-colors text-sm"></i>
                  </div>
                </div>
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