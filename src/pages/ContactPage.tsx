import { FormEvent, useState } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { buildWhatsAppOrderUrl } from '../utils/storeLogic';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || phone.trim().length < 6 || message.trim().length < 5) {
      setFormError('Please fill in your name, phone number, and message.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const whatsappDirectInquiryUrl = buildWhatsAppOrderUrl(
    BRAND_INFO.whatsappNumberRaw,
    `Hello TWINS FASHION,\nName: ${name || 'Customer'}\nPhone: ${phone || 'N/A'}\nMessage: ${message || 'I have a question about your collection.'}`
  );

  return (
    <div className="bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Header Banner */}
      <section className="bg-theme-banner text-theme-text border-b border-theme-border transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-theme-muted">
            TWINS FASHION / KISHOREGANJ
          </p>
          <h1 className="mt-1.5 sm:mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-theme-text">
            Contact Us
          </h1>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-theme-muted max-w-xl">
            Reach out for sizing assistance, order updates, or visit our store location in Kishoreganj, Bangladesh.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
          {/* Store Information & Direct Action Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-theme-surface border border-theme-border p-5 sm:p-8 space-y-5 sm:space-y-6 transition-colors duration-300">
              <div>
                <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-theme-muted">
                  Store Information
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold uppercase text-theme-text">
                  {BRAND_INFO.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-theme-text" />
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-theme-muted">
                      Address
                    </span>
                    <span className="font-medium text-theme-text select-text">{BRAND_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 mt-0.5 text-theme-text" />
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-theme-muted">
                      Phone
                    </span>
                    <a
                      href={BRAND_INFO.phoneTel}
                      className="font-mono font-medium text-theme-text hover:underline select-text"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 shrink-0 mt-0.5 text-theme-text" />
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-theme-muted">
                      WhatsApp
                    </span>
                    <a
                      href={BRAND_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-medium text-theme-text hover:underline select-text"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-theme-border grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                <a
                  href={BRAND_INFO.phoneTel}
                  className="h-11 px-4 bg-theme-accent text-theme-accent-fg text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  Call Now ({BRAND_INFO.phoneDisplay})
                </a>

                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 border border-theme-text bg-theme-input text-theme-text text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 hover:bg-theme-accent hover:text-theme-accent-fg transition-colors duration-300"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  Chat on WhatsApp
                </a>

                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 border border-theme-border-strong bg-theme-input text-theme-text text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 hover:border-theme-text transition-colors duration-300"
                >
                  Facebook Page
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-theme-surface border border-theme-border p-5 sm:p-8 transition-colors duration-300">
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-theme-text">
              Send Us A Message
            </h2>
            <p className="mt-1.5 text-sm text-theme-muted">
              Ask about product sizing, stock inquiries, or custom delivery requests.
            </p>

            {submitted ? (
              <div className="mt-6 p-5 sm:p-6 bg-theme-surface-alt border border-theme-border-strong space-y-4 animate-section-fade transition-colors duration-300">
                <div className="flex items-center gap-2.5 text-theme-text">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-display text-base font-bold uppercase">
                    Inquiry Ready
                  </h3>
                </div>
                <p className="text-sm text-theme-text-secondary select-text">
                  Thank you, <strong>{name}</strong>. For the fastest response from our store team, send your inquiry directly on WhatsApp or call {BRAND_INFO.phoneDisplay}.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <a
                    href={whatsappDirectInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto justify-center h-11 sm:h-10 px-5 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2 hover:bg-theme-accent-hover transition-colors duration-300"
                  >
                    Send on WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="w-full sm:w-auto justify-center h-11 sm:h-10 px-5 border border-theme-border-strong text-theme-text text-xs font-semibold tracking-[0.16em] uppercase hover:border-theme-text transition-colors duration-300"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 sm:mt-6 space-y-4 sm:space-y-5 animate-section-fade">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2 text-theme-text"
                    >
                      Your Name <span className="text-theme-danger">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full h-11 px-3.5 border border-theme-border-strong bg-theme-input text-theme-text placeholder:text-theme-muted text-base sm:text-sm focus:border-theme-text focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2 text-theme-text"
                    >
                      Phone / WhatsApp <span className="text-theme-danger">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXX-XXXXXX"
                      className="w-full h-11 px-3.5 border border-theme-border-strong bg-theme-input text-theme-text placeholder:text-theme-muted text-base sm:text-sm font-mono focus:border-theme-text focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2 text-theme-text"
                  >
                    Message <span className="text-theme-danger">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="w-full p-3.5 border border-theme-border-strong bg-theme-input text-theme-text placeholder:text-theme-muted text-base sm:text-sm focus:border-theme-text focus:outline-none transition-colors duration-300"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-theme-danger" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto h-12 px-8 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase hover:bg-theme-accent-hover transition-colors duration-300"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Location Section */}
        <section className="bg-theme-surface border border-theme-border overflow-hidden transition-colors duration-300">
          <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-theme-border">
            <div>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-theme-muted">
                Store Location
              </p>
              <h2 className="mt-1 font-display text-lg sm:text-xl font-bold uppercase text-theme-text select-text">
                {BRAND_INFO.address}
              </h2>
            </div>
            <a
              href={BRAND_INFO.mapDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-1 sm:py-0 text-xs font-semibold tracking-[0.16em] uppercase text-theme-text hover:underline"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="aspect-[4/3] sm:aspect-[16/7] min-h-[240px] sm:min-h-[280px] w-full bg-theme-studio transition-colors duration-300">
            <iframe
              title="TWINS FASHION Kishoreganj Location Map"
              src={BRAND_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 grayscale contrast-110 dark:invert-[0.9] dark:hue-rotate-180 dark:brightness-95 transition-[filter] duration-300"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
