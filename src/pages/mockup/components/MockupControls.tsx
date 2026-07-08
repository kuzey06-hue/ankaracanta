import type { BagDimensions } from './BagMockupCanvas';

interface Props {
  dimensions: BagDimensions;
  onChange: (dims: BagDimensions) => void;
  showHandles: boolean;
  onToggleHandles: (v: boolean) => void;
  showShadow: boolean;
  onToggleShadow: (v: boolean) => void;
  backgroundColor: string;
  onBgChange: (v: string) => void;
  handleColor: string;
  onHandleColorChange: (v: string) => void;
  realistic: boolean;
  onToggleRealistic: (v: boolean) => void;
}

const PRESETS: { label: string; dims: BagDimensions }[] = [
  { label: '25 x 40 x 8', dims: { width: 25, height: 40, gusset: 8, topFold: 5, bottomFold: 8 } },
  { label: '32 x 45 x 10', dims: { width: 32, height: 45, gusset: 10, topFold: 5, bottomFold: 10 } },
  { label: '40 x 35 x 12', dims: { width: 40, height: 35, gusset: 12, topFold: 5, bottomFold: 12 } },
  { label: '30 x 50 x 10', dims: { width: 30, height: 50, gusset: 10, topFold: 5, bottomFold: 10 } },
  { label: '35 x 55 x 12', dims: { width: 35, height: 55, gusset: 12, topFold: 5, bottomFold: 12 } },
];

const BG_OPTIONS = [
  { label: 'Stüdyo', value: '#e7e4e0' },
  { label: 'Açık Gri', value: '#cfccc7' },
  { label: 'Koyu Gri', value: '#2d2d2d' },
  { label: 'Siyah', value: '#1a1a1a' },
];

const HANDLE_COLORS = [
  { label: 'Siyah', value: '#141414' },
  { label: 'Beyaz', value: '#e6e1d8' },
  { label: 'Kraft', value: '#b2905f' },
  { label: 'Gri', value: '#7a7a7a' },
];

export default function MockupControls({
  dimensions,
  onChange,
  showHandles,
  onToggleHandles,
  showShadow,
  onToggleShadow,
  backgroundColor,
  onBgChange,
  handleColor,
  onHandleColorChange,
  realistic,
  onToggleRealistic,
}: Props) {
  const update = (key: keyof BagDimensions, value: string) => {
    const n = parseFloat(value);
    if (!isNaN(n) && n >= 0 && n <= 200) {
      onChange({ ...dimensions, [key]: n });
    } else if (value === '') {
      onChange({ ...dimensions, [key]: 0 });
    }
  };

  const fields: { key: keyof BagDimensions; label: string; unit: string }[] = [
    { key: 'width', label: 'Çanta Eni', unit: 'cm' },
    { key: 'height', label: 'Çanta Yüksekliği', unit: 'cm' },
    { key: 'gusset', label: 'Körük Derinliği', unit: 'cm' },
    { key: 'topFold', label: 'Üst Kıvırma', unit: 'cm' },
    { key: 'bottomFold', label: 'Alt Kapama', unit: 'cm' },
  ];

  return (
    <div className="space-y-5">
      {/* Presets */}
      <div>
        <p className="text-xs font-semibold text-background-400 uppercase tracking-wider mb-2.5">
          Hazır Ölçüler
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              onClick={() => onChange(preset.dims)}
              className="px-3 py-1.5 rounded-lg border border-background-700/60 text-xs font-medium text-background-300 hover:border-accent-500/60 hover:text-accent-400 hover:bg-accent-900/20 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dimension inputs */}
      <div>
        <p className="text-xs font-semibold text-background-400 uppercase tracking-wider mb-2.5">
          Ölçüler (cm)
        </p>
        <div className="space-y-2.5">
          {fields.map((f) => (
            <div key={f.key} className="flex items-center gap-3">
              <label className="text-xs font-medium text-background-300 w-28 flex-shrink-0">
                {f.label}
              </label>
              <div className="relative flex-1">
                <input
                  type="number"
                  min="0"
                  max="200"
                  step="0.5"
                  value={dimensions[f.key] || ''}
                  onChange={(e) => update(f.key, e.target.value)}
                  className="w-full pl-3 pr-10 py-2 rounded-lg border border-background-700/60 bg-background-800 text-sm text-background-100 placeholder:text-background-600 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500/60 transition-all"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-background-500 font-medium">
                  {f.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Handle (rope) Color */}
      <div>
        <p className="text-xs font-semibold text-background-400 uppercase tracking-wider mb-2.5">
          İp / Askı Rengi
        </p>
        <div className="flex flex-wrap gap-2">
          {HANDLE_COLORS.map((c) => (
            <button
              key={c.value}
              onClick={() => onHandleColorChange(c.value)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                handleColor === c.value
                  ? 'border-accent-500 bg-accent-900/30 text-accent-400'
                  : 'border-background-700/60 text-background-300 hover:border-background-600'
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-background-700"
                style={{ backgroundColor: c.value }}
              />
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Background */}
      <div>
        <p className="text-xs font-semibold text-background-400 uppercase tracking-wider mb-2.5">
          Arka Plan
        </p>
        <div className="flex flex-wrap gap-2">
          {BG_OPTIONS.map((bg) => (
            <button
              key={bg.value}
              onClick={() => onBgChange(bg.value)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                backgroundColor === bg.value
                  ? 'border-accent-500 bg-accent-900/30 text-accent-400'
                  : 'border-background-700/60 text-background-300 hover:border-background-600'
              }`}
            >
              {bg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div>
        <p className="text-xs font-semibold text-background-400 uppercase tracking-wider mb-2.5">
          Görünüm
        </p>
        <div className="space-y-2">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm text-background-300">İp / Askı</span>
            <button
              onClick={() => onToggleHandles(!showHandles)}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer ${
                showHandles ? 'bg-accent-500' : 'bg-background-700'
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-background-50 shadow-sm transition-transform duration-200 ${
                  showHandles ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm text-background-300">Gölge</span>
            <button
              onClick={() => onToggleShadow(!showShadow)}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer ${
                showShadow ? 'bg-accent-500' : 'bg-background-700'
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-background-50 shadow-sm transition-transform duration-200 ${
                  showShadow ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="flex items-center gap-1.5 text-sm text-background-300">
              <i className="ri-sparkling-2-line w-4 h-4 flex items-center justify-center text-accent-400"></i>
              Gerçekçi Render
            </span>
            <button
              onClick={() => onToggleRealistic(!realistic)}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer ${
                realistic ? 'bg-accent-500' : 'bg-background-700'
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-background-50 shadow-sm transition-transform duration-200 ${
                  realistic ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </label>
        </div>
        {realistic && (
          <p className="mt-2 text-[11px] leading-relaxed text-background-500">
            Karton dokusu, stüdyo arka planı, zemin yansıması ve grain eklenir.
          </p>
        )}
      </div>
    </div>
  );
}
