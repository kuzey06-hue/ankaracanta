import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';

interface InputValues {
  en: string;
  yukseklik: string;
  koruk: string;
  ustKivirma: string;
  altKapama: string;
  yapistirma: string;
  adet: string;
  kagitFiyat: string;
  baskiToplam: string;
  ipBirim: string;
  iscilikBirim: string;
  fireOrani: string;
}

interface Results {
  acikEn: number;
  acikBoy: number;
  tekCantaM2: number;
  fireliAlan: number;
  birimSatisFiyati: number;
  toplamSatisFiyati: number;
}

const PRESETS = [
  { label: '25 × 40 × 8', en: '25', yukseklik: '40', koruk: '8' },
  { label: '32 × 45 × 10', en: '32', yukseklik: '45', koruk: '10' },
  { label: '40 × 35 × 12', en: '40', yukseklik: '35', koruk: '12' },
];

const DEFAULTS: InputValues = {
  en: '25',
  yukseklik: '40',
  koruk: '8',
  ustKivirma: '5',
  altKapama: '8',
  yapistirma: '2',
  adet: '1000',
  kagitFiyat: '15',
  baskiToplam: '6000',
  ipBirim: '1.50',
  iscilikBirim: '5',
  fireOrani: '10',
};

const KAR_ORANI = 30;

function toNum(v: string): number {
  const n = parseFloat(v.replace(',', '.'));
  return isNaN(n) || n < 0 ? 0 : n;
}

function fmtTL(v: number): string {
  return v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtM2(v: number): string {
  return v.toLocaleString('tr-TR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
}

function fmtCm(v: number): string {
  return v.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function compute(values: InputValues): Results {
  const en = toNum(values.en);
  const yukseklik = toNum(values.yukseklik);
  const koruk = toNum(values.koruk);
  const ustKivirma = toNum(values.ustKivirma);
  const altKapama = toNum(values.altKapama);
  const yapistirma = toNum(values.yapistirma);
  const adet = toNum(values.adet);
  const kagitFiyat = toNum(values.kagitFiyat);
  const baskiToplam = toNum(values.baskiToplam);
  const ipBirim = toNum(values.ipBirim);
  const iscilikBirim = toNum(values.iscilikBirim);
  const fireOrani = toNum(values.fireOrani);

  const acikEn = 2 * en + 2 * koruk + yapistirma;
  const acikBoy = yukseklik + ustKivirma + altKapama;
  const tekCantaM2 = (acikEn / 100) * (acikBoy / 100);
  const toplamAlan = tekCantaM2 * adet;
  const fireliAlan = toplamAlan * (1 + fireOrani / 100);
  const kagitMaliyeti = fireliAlan * kagitFiyat;
  const aksesuarMaliyeti = ipBirim * adet;
  const iscilikMaliyeti = iscilikBirim * adet;
  const toplamMaliyet = kagitMaliyeti + baskiToplam + aksesuarMaliyeti + iscilikMaliyeti;
  const toplamSatisFiyati = toplamMaliyet * (1 + KAR_ORANI / 100);
  const birimSatisFiyati = adet > 0 ? toplamSatisFiyati / adet : 0;

  return {
    acikEn,
    acikBoy,
    tekCantaM2,
    fireliAlan,
    birimSatisFiyati,
    toplamSatisFiyati,
  };
}

export default function CalculatorPage() {
  const [values, setValues] = useState<InputValues>(DEFAULTS);
  const results = useMemo(() => compute(values), [values]);

  const handle = (field: keyof InputValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((p) => ({ ...p, [field]: e.target.value }));
  };

  const applyPreset = useCallback((preset: typeof PRESETS[number]) => {
    setValues((p) => ({
      ...p,
      en: preset.en,
      yukseklik: preset.yukseklik,
      koruk: preset.koruk,
      altKapama: preset.koruk,
    }));
  }, []);

  const hasInput = toNum(values.en) > 0 && toNum(values.yukseklik) > 0 && toNum(values.adet) > 0;

  const inputs: { field: keyof InputValues; label: string; unit: string; placeholder: string }[] = [
    { field: 'en', label: 'Çanta Eni', unit: 'cm', placeholder: '25' },
    { field: 'yukseklik', label: 'Çanta Yüksekliği', unit: 'cm', placeholder: '40' },
    { field: 'koruk', label: 'Körük', unit: 'cm', placeholder: '8' },
    { field: 'ustKivirma', label: 'Üst Kıvırma Payı', unit: 'cm', placeholder: '5' },
    { field: 'altKapama', label: 'Alt Kapama Payı', unit: 'cm', placeholder: '8' },
    { field: 'yapistirma', label: 'Yapıştırma Payı', unit: 'cm', placeholder: '2' },
    { field: 'adet', label: 'Adet', unit: 'adet', placeholder: '3000' },
    { field: 'kagitFiyat', label: 'Kağıt m² Fiyatı', unit: 'TL', placeholder: '8.50' },
    { field: 'baskiToplam', label: 'Baskı Toplam Maliyeti', unit: 'TL', placeholder: '6000' },
    { field: 'ipBirim', label: 'İp / Aksesuar Birim Maliyeti', unit: 'TL/adet', placeholder: '1.50' },
    { field: 'iscilikBirim', label: 'İşçilik Birim Maliyeti', unit: 'TL/adet', placeholder: '1.20' },
    { field: 'fireOrani', label: 'Fire Oranı', unit: '%', placeholder: '10' },
  ];

  const resultCards = [
    { label: 'Açık Baskı Ölçüsü', value: hasInput ? `${fmtCm(results.acikEn)} × ${fmtCm(results.acikBoy)} cm` : '—', dim: false },
    { label: 'Tek Çanta Alanı', value: hasInput ? `${fmtM2(results.tekCantaM2)} m²` : '—', dim: false },
    { label: 'Fire Dahil Toplam m²', value: hasInput ? `${fmtM2(results.fireliAlan)} m²` : '—', dim: false },
    { label: 'Tavsiye Toplam Satış Fiyatı', value: hasInput ? `${fmtTL(results.toplamSatisFiyati)} TL` : '—', dim: true },
    { label: 'Tavsiye Birim Satış Fiyatı', value: hasInput ? `${fmtTL(results.birimSatisFiyati)} TL` : '—', dim: true },
  ];

  return (
    <div className="min-h-screen bg-background-50">
      {/* ========== HEADER ========== */}
      <section className="pt-28 pb-8 md:pt-36 md:pb-10 px-4 md:px-8 bg-background-50 border-b border-background-200/60">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold text-accent-600 uppercase tracking-[0.15em] mb-2">
            Fiyat Hesaplama
          </p>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-950 mb-3">
            Karton Çanta Fiyat Teklifi
          </h1>
          <p className="text-sm md:text-base text-foreground-500 max-w-2xl leading-relaxed">
            Çanta ölçülerinizi ve adet bilgisini girin; size özel fiyat teklifiniz anında hesaplansın.
          </p>
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="py-8 md:py-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">

            {/* ===== LEFT: FORM ===== */}
            <div className="w-full lg:w-[520px] lg:flex-shrink-0">
              <div className="bg-background-50 border border-background-200/70 rounded-xl overflow-hidden sticky top-24">

                {/* Preset buttons */}
                <div className="px-5 md:px-6 pt-5 pb-4 border-b border-background-200/50">
                  <p className="text-xs font-semibold text-foreground-400 uppercase tracking-wider mb-3">
                    Hazır Ölçüler
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PRESETS.map((p) => (
                      <button
                        key={p.label}
                        onClick={() => applyPreset(p)}
                        className="px-4 py-2 rounded-lg border border-background-300/60 text-sm font-medium text-foreground-600 hover:border-accent-400/60 hover:text-accent-700 hover:bg-accent-50/60 transition-all duration-200 cursor-pointer whitespace-nowrap"
                      >
                        {p.label}
                      </button>
                    ))}
                    <button
                      onClick={() => setValues(DEFAULTS)}
                      className="px-4 py-2 rounded-lg border border-background-300/60 text-sm font-medium text-foreground-400 hover:text-foreground-600 hover:bg-background-100 transition-all duration-200 cursor-pointer whitespace-nowrap"
                    >
                      Sıfırla
                    </button>
                  </div>
                </div>

                {/* Input fields */}
                <div className="p-5 md:p-6">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                    {inputs.map((f) => (
                      <div key={f.field} className={f.field === 'adet' || f.field === 'baskiToplam' ? 'col-span-2 sm:col-span-1' : ''}>
                        <label className="block text-xs font-medium text-foreground-500 mb-1.5">
                          {f.label}
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="decimal"
                            value={values[f.field]}
                            onChange={handle(f.field)}
                            placeholder={f.placeholder}
                            className="w-full pl-3 pr-12 py-2.5 rounded-lg border border-background-300/60 bg-background-50 text-sm text-foreground-800 placeholder:text-foreground-300 focus:outline-none focus:ring-2 focus:ring-accent-400/40 focus:border-accent-400/60 transition-all"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-foreground-400 font-medium">
                            {f.unit}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ===== RIGHT: RESULTS ===== */}
            <div className="flex-1">
              <div className="bg-background-50 border border-background-200/70 rounded-xl p-5 md:p-6">
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-background-200/60">
                  <div>
                    <h2 className="font-heading font-semibold text-lg text-foreground-800">
                      Fiyat Teklifiniz
                    </h2>
                    <p className="text-xs text-foreground-400 mt-0.5">
                      {hasInput ? 'Ölçülere göre anlık hesaplanır' : 'Sonuçları görmek için ölçü girin'}
                    </p>
                  </div>
                </div>

                {/* Metric cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {resultCards.map((card, i) => (
                    <div
                      key={card.label}
                      className={`rounded-lg border p-4 transition-all duration-300 ${
                        card.dim
                          ? 'bg-accent-50/60 border-accent-200/60'
                          : 'bg-background-100/60 border-background-200/50'
                      }`}
                    >
                      <p className="text-xs text-foreground-400 font-medium mb-1">{card.label}</p>
                      <p
                        className={`font-heading font-bold text-lg md:text-xl ${
                          card.dim ? 'text-accent-700' : 'text-foreground-900'
                        }`}
                      >
                        {card.value}
                      </p>
                    </div>
                  ))}
                </div>

                {hasInput && (
                  <p className="mt-5 pt-4 border-t border-background-200/50 text-xs text-foreground-400 text-center">
                    Fiyatlar KDV hariçtir. Verdiğiniz ölçülere göre otomatik hesaplanmıştır.
                  </p>
                )}
              </div>

              {/* Formula reference */}
              <div className="mt-4 bg-background-100/60 border border-background-200/50 rounded-xl p-4 md:p-5">
                <p className="text-xs font-semibold text-foreground-400 uppercase tracking-wider mb-3">
                  Hesaplama Referansı
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                  {[
                    'Açık En = (2 × En) + (2 × Körük) + Yapıştırma Payı',
                    'Açık Boy = Yükseklik + Üst Kıvırma + Alt Kapama',
                    'Tek Çanta m² = (Açık En / 100) × (Açık Boy / 100)',
                    'Fireli Alan = Toplam Alan × (1 + Fire / 100)',
                    'Satış fiyatı; kağıt, baskı, aksesuar ve işçilik maliyetleri toplamı üzerinden hesaplanır.',
                  ].map((f) => (
                    <p key={f} className="text-xs text-foreground-500 leading-relaxed font-mono">
                      {f}
                    </p>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-12 md:py-16 px-4 md:px-8 bg-primary-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-background-50 mb-3">
            Fiyatınızı Aldınız, Şimdi Sipariş Verin
          </h2>
          <p className="text-sm md:text-base text-background-200/70 mb-6 leading-relaxed">
            Ölçülerinizi ve fiyat teklifinizi bize iletin, 
            siparişinizi hemen başlatalım.
          </p>
          <Link
            to="/iletisim"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent-500 hover:bg-accent-600 text-background-50 font-semibold rounded-lg whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer"
          >
            Sipariş Ver
            <span className="text-base">&rarr;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}