import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProducts, bagCategories } from '@/mocks/products';

export default function Home() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* ========== HERO SECTION ========== */}
      <section className="relative h-[500px] md:h-[680px] lg:h-[720px] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Abstract%20artistic%20paper%20texture%20background%20with%20warm%20earth%20tones%2C%20cream%20and%20sage%20green%20colors%2C%20organic%20flowing%20shapes%2C%20subtle%20paper%20bag%20silhouettes%2C%20elegant%20minimalist%20design%2C%20soft%20natural%20lighting%2C%20premium%20packaging%20brand%20aesthetic%2C%20no%20text&width=1600&height=900&seq=hero-bg&orientation=landscape"
            alt="Ankara Karton Çanta - Hero Background"
            className="w-full h-full object-cover"
            width={1600}
            height={900}
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/70 via-primary-800/50 to-primary-900/80"></div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 md:px-8 pt-20">
          <div className="max-w-4xl">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-background-50 leading-tight mb-4 md:mb-6">
              Ankara Karton Çanta
            </h1>
            <p className="text-base md:text-xl lg:text-2xl text-background-100/90 font-body mb-2 md:mb-4">
              Özel Baskılı Karton ve Kraft Çanta İmalatı
            </p>
            <p className="text-sm md:text-base text-background-200/80 font-body mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed">
              1000, 3000, 5000 adet sipariş seçenekleri ile Türkiye genelinde 
              hızlı teslimat, kaliteli işçilik ve uygun fiyat garantisi.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <Link
                to="/ebatlar"
                className="px-6 md:px-8 py-3 md:py-3.5 bg-primary-500 hover:bg-primary-600 text-background-50 font-medium rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer shadow-lg"
              >
                Çanta Ebatları
                <i className="ri-arrow-right-line ml-2 w-4 h-4 inline-flex items-center justify-center"></i>
              </Link>
              <Link
                to="/fiyatlar/abristol"
                className="px-6 md:px-8 py-3 md:py-3.5 bg-background-50/15 hover:bg-background-50/25 text-background-50 font-medium rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base border border-background-50/30 cursor-pointer backdrop-blur-sm"
              >
                Fiyat Listesi
              </Link>
            </div>
          </div>

          {/* Hero bottom stats */}
          <div className="absolute bottom-8 md:bottom-12 left-0 right-0 px-4">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
              {[
                { label: 'Yıllık Deneyim', value: '15+' },
                { label: 'Mutlu Müşteri', value: '2000+' },
                { label: 'Çanta Çeşidi', value: '50+' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-heading text-xl md:text-2xl font-bold text-accent-400">{stat.value}</div>
                  <div className="text-xs md:text-sm text-background-200/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <section className="py-12 md:py-20 px-4 md:px-8 bg-background-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-xs font-medium rounded-full mb-3">
              Öne Çıkan Ürünler
            </span>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground-950 mb-3">
              Popüler Karton ve Kraft Çanta Modelleri
            </h2>
            <p className="text-sm md:text-base text-foreground-600 max-w-2xl mx-auto">
              En çok tercih edilen çanta ölçüleri ve fiyatları. Tüm modellerde 
              özel baskı ve logo uygulaması mevcuttur.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-background-50 border border-background-200/70 rounded-xl overflow-hidden hover:shadow-md transition-all duration-300"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Dimensions header */}
                <div className="px-3 md:px-4 py-2.5 border-b border-background-200/50 bg-background-100/50">
                  <span className="font-heading font-semibold text-sm md:text-base text-foreground-800">
                    {product.dimensions}
                  </span>
                </div>

                {/* Image */}
                <div className="relative h-48 md:h-56 overflow-hidden bg-background-100">
                  <img
                    src={product.image}
                    alt={`${product.name} - ${product.dimensions}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={400}
                    height={500}
                  />
                  {/* Material badge */}
                  <div className="absolute top-2 right-2 px-2 py-1 bg-primary-500/90 text-background-50 text-xs rounded-md font-medium">
                    {product.materialType === 'abristol' ? 'A.Bristol' : 'Kraft'}
                  </div>
                </div>

                {/* Info */}
                <div className="p-3 md:p-4">
                  <div className="text-xs font-semibold text-primary-600 mb-1">
                    {product.priceGroup}
                  </div>
                  <p className="text-xs text-foreground-500 leading-relaxed mb-1 line-clamp-2">
                    {product.material}
                  </p>
                  <p className="text-xs text-foreground-400 mb-3">
                    {product.spec}
                  </p>

                  {/* Price row */}
                  <div className="flex items-baseline justify-between pt-2 border-t border-background-200/50">
                    <span className="text-xs text-foreground-500">
                      3000 Adet
                    </span>
                    <span className="font-heading text-lg md:text-xl font-bold text-accent-600">
                      {product.unitPrice3000.toFixed(2)} TL
                    </span>
                  </div>
                  {hoveredProduct === product.id && (
                    <div className="mt-2 space-y-1 pt-2 border-t border-background-200/30 animate-in fade-in duration-200">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-foreground-400">1000 Adet</span>
                        <span className="text-sm font-semibold text-foreground-600">{product.unitPrice1000.toFixed(2)} TL</span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-foreground-400">5000 Adet</span>
                        <span className="text-sm font-semibold text-foreground-600">{product.unitPrice5000.toFixed(2)} TL</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:mt-10">
            <Link
              to="/fiyatlar/abristol"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-background-50 font-medium rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer shadow-md"
            >
              Tüm Fiyatları Gör
              <i className="ri-arrow-right-line w-4 h-4 inline-flex items-center justify-center"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== PRODUCT CATEGORIES ========== */}
      <section className="py-12 md:py-20 px-4 md:px-8 bg-background-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <span className="inline-block px-4 py-1.5 bg-accent-100 text-accent-800 text-xs font-medium rounded-full mb-3">
              Kategoriler
            </span>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground-950 mb-3">
              Çanta Çeşitlerimiz
            </h2>
            <p className="text-sm md:text-base text-foreground-600 max-w-2xl mx-auto">
              İhtiyacınıza en uygun karton ve kraft çanta modelini seçin. 
              Her kategori için detaylı ebat ve fiyat bilgisi mevcuttur.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {bagCategories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.route}
                className="group bg-background-50 rounded-xl overflow-hidden border border-background-200/70 hover:border-primary-300/60 hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={600}
                    height={400}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent"></div>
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
                  <div className="flex items-center gap-2 mt-3">
                    {cat.types.map((type) => (
                      <span
                        key={type}
                        className="px-2 py-0.5 bg-background-100 text-foreground-500 text-xs rounded-md"
                      >
                        {type === 'abristol' ? 'A.Bristol' : 'Kraft'}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="py-12 md:py-20 px-4 md:px-8 bg-primary-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-background-50 mb-3">
              Neden Bizi Tercih Etmelisiniz?
            </h2>
            <p className="text-sm md:text-base text-background-200/70 max-w-2xl mx-auto">
              15 yılı aşkın deneyimimizle Türkiye'nin her yerine kaliteli 
              karton çanta üretimi ve teslimatı yapıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                icon: 'ri-flashlight-fill',
                title: 'Hızlı Teslimat',
                desc: 'Sipariş onayından sonra 7-14 iş günü içinde teslimat. Acil siparişler için öncelikli üretim imkanı.',
              },
              {
                icon: 'ri-paint-brush-line',
                title: 'Özel Baskı',
                desc: 'Mat veya parlak selefon kaplama seçenekleri. Tek renkten tam renkli baskıya kadar tüm seçenekler.',
              },
              {
                icon: 'ri-shield-check-line',
                title: 'Kalite Garantisi',
                desc: '230 gr./m² A.Bristol ve 160-210 gr./m² Kraft karton malzeme. PP kulup ve taban takviyesi standart.',
              },
              {
                icon: 'ri-customer-service-2-line',
                title: 'Profesyonel Destek',
                desc: 'Ücretsiz tasarım danışmanlığı. Sipariş öncesi numune gönderimi. Türkiye geneli kargo imkanı.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-primary-700/50 rounded-xl p-5 md:p-6 border border-primary-600/30 hover:border-primary-500/50 transition-all duration-300"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary-600/60 flex items-center justify-center mb-4">
                  <i className={`${feature.icon} w-6 h-6 md:w-7 md:h-7 flex items-center justify-center text-accent-400 text-lg md:text-xl`}></i>
                </div>
                <h3 className="font-heading font-semibold text-base md:text-lg text-background-50 mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm text-background-200/70 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA SECTION ========== */}
      <section className="relative py-16 md:py-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Warm%20golden%20hour%20light%20on%20stacked%20paper%20shopping%20bags%20in%20neutral%20earth%20tones%2C%20cream%20beige%20and%20soft%20brown%20colors%2C%20artistic%20packaging%20photography%2C%20soft%20shadows%2C%20elegant%20minimalist%20composition%2C%20warm%20ambient%20lighting%2C%20no%20text%20no%20logos&width=1600&height=700&seq=cta-bg&orientation=landscape"
            alt="CTA Background"
            className="w-full h-full object-cover"
            width={1600}
            height={700}
          />
          <div className="absolute inset-0 bg-primary-900/60"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-5xl font-bold text-background-50 mb-4 md:mb-6 leading-tight">
            Size Özel Teklif Alın
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-background-100/90 mb-6 md:mb-8 leading-relaxed">
            İhtiyacınıza özel karton çanta çözümleri için hemen iletişime geçin. 
            Ücretsiz fiyat teklifi ve tasarım danışmanlığı sunuyoruz.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <Link
              to="/iletisim"
              className="px-7 md:px-10 py-3.5 md:py-4 bg-accent-500 hover:bg-accent-600 text-background-50 font-semibold rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer shadow-lg"
            >
              Teklif İste
              <i className="ri-arrow-right-line ml-2 w-4 h-4 inline-flex items-center justify-center"></i>
            </Link>
            <a
              href="tel:+903121234567"
              className="px-7 md:px-10 py-3.5 md:py-4 bg-background-50/15 hover:bg-background-50/25 text-background-50 font-semibold rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base border border-background-50/30 cursor-pointer backdrop-blur-sm"
            >
              <i className="ri-phone-line mr-2 w-4 h-4 inline-flex items-center justify-center"></i>
              Hemen Ara
            </a>
          </div>
        </div>
      </section>

      {/* ========== PROCESS / HOW TO ORDER ========== */}
      <section className="py-12 md:py-20 px-4 md:px-8 bg-background-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground-950 mb-3">
              Sipariş Süreci
            </h2>
            <p className="text-sm md:text-base text-foreground-600 max-w-2xl mx-auto">
              4 basit adımda özel baskılı karton çantalarınızı teslim alın.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                step: '01',
                title: 'Model Seçimi',
                desc: 'İhtiyacınıza uygun çanta tipi ve ebatını belirleyin. Tüm ölçüler için fiyat bilgisi mevcuttur.',
              },
              {
                step: '02',
                title: 'Tasarım Onayı',
                desc: 'Logonuzu ve tasarımınızı gönderin. Ücretsiz dijital mockup hazırlıyoruz.',
              },
              {
                step: '03',
                title: 'Üretim',
                desc: 'Onay sonrası 7-14 iş günü içinde özel baskılı çantalarınız üretilmeye başlanır.',
              },
              {
                step: '04',
                title: 'Teslimat',
                desc: 'Türkiye genelinde kargo veya kendi nakliyenizle teslimat. Güvenli paketleme garantisi.',
              },
            ].map((item, index) => (
              <div key={item.step} className="relative">
                <div className="bg-background-100 rounded-xl p-5 md:p-6 border border-background-200/70 h-full">
                  <div className="font-heading text-3xl md:text-4xl font-bold text-primary-200 mb-3">
                    {item.step}
                  </div>
                  <h3 className="font-heading font-semibold text-base md:text-lg text-foreground-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-foreground-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <i className="ri-arrow-right-line w-6 h-6 flex items-center justify-center text-primary-300 text-xl"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}