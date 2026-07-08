import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-background-50 pt-20 md:pt-24">
      <div className="bg-primary-700 py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-background-50 mb-3">
            Hakkımızda
          </h1>
          <p className="text-sm md:text-base text-background-200/80 max-w-2xl mx-auto">
            Ankara merkezli karton ve kraft çanta imalatçısı. Kalite, hız ve uygun fiyat garantisi.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="bg-background-50 rounded-xl border border-background-200/70 p-6 md:p-10">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground-800 mb-4">
            Ankara Karton Çanta
          </h2>
          <div className="space-y-4 text-sm md:text-base text-foreground-600 leading-relaxed">
            <p>
              2008 yılından bu yana Ankara merkezli karton ve kraft çanta imalatı yapmaktayız. 
              Yılların getirdiği tecrübe ve birikimle Türkiye genelinde birçok işletmeye 
              özel baskılı çanta çözümleri sunuyoruz.
            </p>
            <p>
              Üretimimizde 230 gr./m² A.Bristol karton ve 160-210 gr./m² kraft karton 
              malzemeleri kullanmaktayız. Tüm çantalarımızda 32-50 cm uzunluğunda PP kulup 
              ve taban takviyesi standart olarak uygulanmaktadır.
            </p>
            <p>
              Mat veya parlak selefon kaplama seçenekleriyle, tek renkten tam renkli baskıya 
              kadar geniş bir yelpazede hizmet vermekteyiz. 1000, 3000 ve 5000 adetlik 
              sipariş seçenekleriyle her ölçekte işletmeye hitap ediyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {[
              { label: 'Kuruluş Yılı', value: '2008' },
              { label: 'Günlük Kapasite', value: '10.000+' },
              { label: 'Teslimat Süresi', value: '7-14 Gün' },
            ].map((stat) => (
              <div key={stat.label} className="bg-background-100 rounded-lg p-4 text-center border border-background-200/50">
                <div className="font-heading text-xl md:text-2xl font-bold text-primary-600 mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-foreground-500">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-background-200/50">
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-background-50 font-medium rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer"
            >
              Bize Ulaşın
              <i className="ri-arrow-right-line w-4 h-4 inline-flex items-center justify-center"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}