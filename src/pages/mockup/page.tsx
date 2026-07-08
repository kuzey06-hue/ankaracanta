import { useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import BagMockupCanvas, { type BagDimensions } from './components/BagMockupCanvas';
import MockupControls from './components/MockupControls';

const DEFAULT_DIMS: BagDimensions = {
  width: 25,
  height: 40,
  gusset: 8,
  topFold: 5,
  bottomFold: 8,
};

export default function MockupPage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imageName, setImageName] = useState<string>('');
  const [dimensions, setDimensions] = useState<BagDimensions>(DEFAULT_DIMS);
  const [showHandles, setShowHandles] = useState(true);
  const [showShadow, setShowShadow] = useState(true);
  const [backgroundColor, setBackgroundColor] = useState('#e7e4e0');
  const [handleColor, setHandleColor] = useState('#141414');
  const [realistic, setRealistic] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    setImageName(file.name);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => setImage(img);
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => setImage(img);
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const downloadMockup = useCallback(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'karton-canta-mockup.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, []);

  return (
    <div className="min-h-screen bg-background-950">
      {/* ========== HEADER ========== */}
      <section className="pt-28 pb-8 md:pt-36 md:pb-10 px-4 md:px-8 bg-background-950 border-b border-background-800/60">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs font-semibold text-accent-500 uppercase tracking-[0.15em] mb-2">
            Mockup Aracı
          </p>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-background-50 mb-3">
            Karton Çanta Mockup
          </h1>
          <p className="text-sm md:text-base text-background-400 max-w-2xl leading-relaxed">
            Logo veya tasarımınızı yükleyin, karton çanta üzerinde gerçekçi bir ön izleme görün.
            Ölçüleri ayarlayın, mockup'ı indirin.
          </p>
        </div>
      </section>

      {/* ========== MAIN ========== */}
      <section className="py-8 md:py-10 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col xl:flex-row gap-6 md:gap-8">

            {/* LEFT: Controls */}
            <div className="w-full xl:w-[300px] xl:flex-shrink-0">
              <div className="bg-background-900 border border-background-800/70 rounded-xl p-5 md:p-6 sticky top-24 space-y-6">

                {/* Upload */}
                <div>
                  <p className="text-xs font-semibold text-background-400 uppercase tracking-wider mb-2.5">
                    Tasarım Yükle
                  </p>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    className="border-2 border-dashed border-background-700/70 rounded-xl p-6 text-center cursor-pointer hover:border-accent-500/60 hover:bg-accent-900/20 transition-all duration-200"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFile}
                      className="hidden"
                    />
                    {image ? (
                      <div className="space-y-1">
                        <div className="w-10 h-10 mx-auto rounded-lg bg-accent-900/40 flex items-center justify-center">
                          <i className="ri-image-line w-5 h-5 flex items-center justify-center text-accent-400"></i>
                        </div>
                        <p className="text-sm font-medium text-background-200 truncate">
                          {imageName}
                        </p>
                        <p className="text-xs text-background-500">
                          Değiştirmek için tıklayın
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="w-10 h-10 mx-auto rounded-lg bg-background-800/70 flex items-center justify-center">
                          <i className="ri-upload-cloud-2-line w-5 h-5 flex items-center justify-center text-background-400"></i>
                        </div>
                        <p className="text-sm font-medium text-background-300">
                          Resim yüklemek için tıklayın
                        </p>
                        <p className="text-xs text-background-500">
                          PNG, JPG veya WEBP • Maks. 10MB
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dimension controls */}
                <MockupControls
                  dimensions={dimensions}
                  onChange={setDimensions}
                  showHandles={showHandles}
                  onToggleHandles={setShowHandles}
                  showShadow={showShadow}
                  onToggleShadow={setShowShadow}
                  backgroundColor={backgroundColor}
                  onBgChange={setBackgroundColor}
                  handleColor={handleColor}
                  onHandleColorChange={setHandleColor}
                  realistic={realistic}
                  onToggleRealistic={setRealistic}
                />

                {/* Download */}
                <button
                  onClick={downloadMockup}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-500 hover:bg-primary-600 text-background-50 font-medium rounded-lg whitespace-nowrap transition-all duration-200 text-sm cursor-pointer"
                >
                  <i className="ri-download-line w-4 h-4 flex items-center justify-center"></i>
                  Mockup'ı İndir (PNG)
                </button>
              </div>
            </div>

            {/* RIGHT: Preview */}
            <div className="flex-1 min-w-0">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading font-semibold text-lg text-background-100">
                    Canlı Ön İzleme
                  </h2>
                  <span className="text-xs text-background-500">
                    Ölçüler değiştikçe anlık güncellenir
                  </span>
                </div>
                <BagMockupCanvas
                  image={image}
                  dimensions={dimensions}
                  showHandles={showHandles}
                  showShadow={showShadow}
                  backgroundColor={backgroundColor}
                  handleColor={handleColor}
                  realistic={realistic}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========== TIPS ========== */}
      <section className="py-10 md:py-14 px-4 md:px-8 bg-background-900">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-heading text-xl md:text-2xl font-bold text-background-50 mb-2">
              Mockup Kullanım İpuçları
            </h2>
            <p className="text-sm text-background-400 max-w-xl mx-auto">
              En iyi sonucu almak için birkaç öneri
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                icon: 'ri-aspect-ratio-line',
                title: 'Doğru Oran',
                desc: 'Çanta en-boy oranına yakın bir tasarım yükleyin. Aşırı yatay veya dikey görseller kırpılabilir.',
              },
              {
                icon: 'ri-image-line',
                title: 'Yüksek Çözünürlük',
                desc: 'En az 1000px genişliğinde PNG veya JPG kullanın. Düşük çözünürlüklü görseller bulanık görünür.',
              },
              {
                icon: 'ri-palette-line',
                title: 'Şeffaf Arka Plan',
                desc: 'Logonuz için şeffaf arka planlı PNG kullanırsanız çanta yüzeyinde daha doğal durur.',
              },
            ].map((tip) => (
              <div
                key={tip.title}
                className="bg-background-950 rounded-xl p-5 border border-background-800/70"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-900/30 flex items-center justify-center mb-3">
                  <i className={`${tip.icon} w-5 h-5 flex items-center justify-center text-accent-400`}></i>
                </div>
                <h3 className="font-heading font-semibold text-sm text-background-100 mb-1.5">
                  {tip.title}
                </h3>
                <p className="text-xs text-background-400 leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-12 md:py-16 px-4 md:px-8 bg-primary-700">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-background-50 mb-3">
            Tasarımınız Hazır, Şimdi Sipariş Verin
          </h2>
          <p className="text-sm md:text-base text-background-200/70 mb-6 leading-relaxed">
            Mockup'ta gördüğünüz çantayı gerçeğe dönüştürmek için
            hemen fiyat teklifi alın.
          </p>
          <Link
            to="/hesaplama"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent-500 hover:bg-accent-600 text-background-50 font-semibold rounded-lg whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer"
          >
            Fiyat Hesapla
            <span className="text-base">&rarr;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
