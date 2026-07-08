import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    const honeypot = formData.get('company_alt');
    if (honeypot && String(honeypot).trim() !== '') {
      // Bot detected - show fake success
      setStatus('success');
      form.reset();
      return;
    }

    // Remove honeypot from payload
    formData.delete('company_alt');

    try {
      const response = await fetch('https://readdy.ai/api/form/d936p6d568obap8dato0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as never).toString(),
      });

      const responseText = await response.text();
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }

      const serverMsg = parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText;

      if (response.ok && parsed?.code === 'OK') {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMsg(serverMsg || 'Bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Bağlantı hatası. Lütfen daha sonra tekrar deneyin.');
    }
  };

  return (
    <div className="min-h-screen bg-background-50 pt-20 md:pt-24">
      <div className="bg-primary-700 py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-background-50 mb-3">
            İletişim
          </h1>
          <p className="text-sm md:text-base text-background-200/80 max-w-2xl mx-auto">
            Fiyat teklifi, sipariş veya bilgi almak için bize ulaşın. 
            En kısa sürede size dönüş yapacağız.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground-800 mb-6">
              İletişim Bilgileri
            </h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <i className="ri-map-pin-line w-5 h-5 flex items-center justify-center text-primary-600 text-lg"></i>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-foreground-800 mb-1">Adres</h3>
                  <p className="text-sm text-foreground-500 leading-relaxed">
                    Ankara, Türkiye
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <i className="ri-phone-line w-5 h-5 flex items-center justify-center text-primary-600 text-lg"></i>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-foreground-800 mb-1">Telefon</h3>
                  <a href="tel:+903121234567" className="text-sm text-foreground-500 hover:text-primary-600 transition-colors cursor-pointer">
                    +90 312 123 45 67
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <i className="ri-mail-line w-5 h-5 flex items-center justify-center text-primary-600 text-lg"></i>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-foreground-800 mb-1">E-posta</h3>
                  <a href="mailto:info@ankarakartoncanta.com" className="text-sm text-foreground-500 hover:text-primary-600 transition-colors cursor-pointer">
                    info@ankarakartoncanta.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <i className="ri-time-line w-5 h-5 flex items-center justify-center text-primary-600 text-lg"></i>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-sm text-foreground-800 mb-1">Çalışma Saatleri</h3>
                  <p className="text-sm text-foreground-500 leading-relaxed">
                    Hafta İçi: 08:30 - 18:00<br />
                    Cumartesi: 09:00 - 14:00
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-5 bg-background-100 rounded-xl border border-background-200/50">
              <h3 className="font-heading font-semibold text-sm text-foreground-800 mb-2">
                WhatsApp Hattı
              </h3>
              <p className="text-sm text-foreground-500 mb-3">
                Hızlı bilgi almak için WhatsApp üzerinden de bize ulaşabilirsiniz.
              </p>
              <a
                href="https://wa.me/903121234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-full whitespace-nowrap transition-colors cursor-pointer"
              >
                <i className="ri-whatsapp-line w-4 h-4 inline-flex items-center justify-center"></i>
                WhatsApp'tan Yaz
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background-100 rounded-xl border border-background-200/70 p-6 md:p-8">
            <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground-800 mb-2">
              Bize Yazın
            </h2>
            <p className="text-sm text-foreground-500 mb-6">
              Aşağıdaki formu doldurun, en kısa sürede size dönüş yapalım.
            </p>

            {status === 'success' ? (
              <div className="bg-primary-50 rounded-xl p-6 text-center border border-primary-200/50">
                <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-3">
                  <i className="ri-check-line w-7 h-7 flex items-center justify-center text-primary-600 text-2xl"></i>
                </div>
                <h3 className="font-heading font-semibold text-base text-primary-800 mb-1">
                  Mesajınız Gönderildi!
                </h3>
                <p className="text-sm text-primary-600 mb-4">
                  En kısa sürede size dönüş yapacağız.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-5 py-2 bg-primary-500 hover:bg-primary-600 text-background-50 text-sm font-medium rounded-full whitespace-nowrap transition-colors cursor-pointer"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                data-readdy-form
                id="contact-form"
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground-700 mb-1.5">
                      Ad Soyad <span className="text-accent-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-3.5 py-2.5 bg-background-50 border border-background-300/60 rounded-lg text-sm text-foreground-800 placeholder-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-colors"
                      placeholder="Adınız ve soyadınız"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground-700 mb-1.5">
                      E-posta <span className="text-accent-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-3.5 py-2.5 bg-background-50 border border-background-300/60 rounded-lg text-sm text-foreground-800 placeholder-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-colors"
                      placeholder="ornek@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground-700 mb-1.5">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-3.5 py-2.5 bg-background-50 border border-background-300/60 rounded-lg text-sm text-foreground-800 placeholder-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-colors"
                      placeholder="05XX XXX XX XX"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground-700 mb-1.5">
                      Konu
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-3.5 py-2.5 bg-background-50 border border-background-300/60 rounded-lg text-sm text-foreground-800 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-colors cursor-pointer"
                    >
                      <option value="Fiyat Teklifi">Fiyat Teklifi</option>
                      <option value="Sipariş">Sipariş</option>
                      <option value="Bilgi Talebi">Bilgi Talebi</option>
                      <option value="Tasarım Danışmanlığı">Tasarım Danışmanlığı</option>
                      <option value="Diğer">Diğer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground-700 mb-1.5">
                    Mesajınız <span className="text-accent-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    maxLength={500}
                    className="w-full px-3.5 py-2.5 bg-background-50 border border-background-300/60 rounded-lg text-sm text-foreground-800 placeholder-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-colors resize-none"
                    placeholder="İhtiyacınız olan çanta tipi, miktar ve diğer detayları yazabilirsiniz..."
                  ></textarea>
                  <p className="text-xs text-foreground-400 mt-1">Maksimum 500 karakter</p>
                </div>

                {/* Honeypot */}
                <div className="company-alt-field">
                  <input
                    type="text"
                    name="company_alt"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    readOnly
                    className="company-alt-input"
                  />
                </div>

                {status === 'error' && (
                  <div className="bg-red-50 rounded-lg p-3 border border-red-200/50">
                    <p className="text-sm text-red-600 flex items-center gap-2">
                      <i className="ri-error-warning-line w-4 h-4 flex items-center justify-center"></i>
                      {errorMsg}
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full px-6 py-3 bg-primary-500 hover:bg-primary-600 disabled:bg-primary-300 text-background-50 font-medium rounded-full whitespace-nowrap transition-all duration-200 text-sm md:text-base cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <i className="ri-loader-4-line w-5 h-5 flex items-center justify-center animate-spin"></i>
                      Gönderiliyor...
                    </>
                  ) : (
                    <>
                      Gönder
                      <i className="ri-send-plane-line w-4 h-4 inline-flex items-center justify-center"></i>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}