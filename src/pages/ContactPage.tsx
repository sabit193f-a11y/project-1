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
    <div className="bg-[#F5F4F1] text-[#080808]">
      {/* Header Banner */}
      <section className="bg-[#080808] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-400">
            TWINS FASHION / KISHOREGANJ
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-400 max-w-xl">
            Reach out for sizing assistance, order updates, or visit our store location in Kishoreganj, Bangladesh.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Store Information & Direct Action Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-black/10 p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                  Store Information
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#080808]">
                  {BRAND_INFO.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-[#080808]" />
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#777777]">
                      Address
                    </span>
                    <span className="font-medium text-[#080808]">{BRAND_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 mt-0.5 text-[#080808]" />
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#777777]">
                      Phone
                    </span>
                    <a
                      href={BRAND_INFO.phoneTel}
                      className="font-mono font-medium text-[#080808] hover:underline"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 shrink-0 mt-0.5 text-[#080808]" />
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#777777]">
                      WhatsApp
                    </span>
                    <a
                      href={BRAND_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-medium text-[#080808] hover:underline"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-black/10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                <a
                  href={BRAND_INFO.phoneTel}
                  className="h-11 px-4 bg-[#080808] text-white text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call Now ({BRAND_INFO.phoneDisplay})
                </a>

                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 border border-[#080808] bg-white text-[#080808] text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#080808] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>

                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 border border-black/20 bg-white text-[#080808] text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 hover:border-[#080808] transition-colors"
                >
                  Facebook Page
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-black/10 p-7 sm:p-8">
            <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#080808]">
              Send Us A Message
            </h2>
            <p className="mt-1.5 text-sm text-[#777777]">
              Ask about product sizing, stock inquiries, or custom delivery requests.
            </p>

            {submitted ? (
              <div className="mt-6 p-6 bg-[#F5F4F1] border border-black/15 space-y-4">
                <div className="flex items-center gap-2.5 text-[#080808]">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-display text-base font-bold uppercase">
                    Inquiry Ready
                  </h3>
                </div>
                <p className="text-sm text-neutral-700">
                  Thank you, <strong>{name}</strong>. For the fastest response from our store team, send your inquiry directly on WhatsApp or call {BRAND_INFO.phoneDisplay}.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappDirectInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-5 bg-[#080808] text-white text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2"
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
                    className="h-10 px-5 border border-black/20 text-xs font-semibold tracking-[0.16em] uppercase hover:border-[#080808]"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2"
                    >
                      Your Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full h-11 px-3.5 border border-black/20 text-sm focus:border-[#080808] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2"
                    >
                      Phone / WhatsApp <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXX-XXXXXX"
                      className="w-full h-11 px-3.5 border border-black/20 text-sm font-mono focus:border-[#080808] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2"
                  >
                    Message <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="w-full p-3.5 border border-black/20 text-sm focus:border-[#080808] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="h-12 px-8 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800 transition-colors"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Location Section */}
        <section className="bg-white border border-black/10 overflow-hidden">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                Store Location
              </p>
              <h2 className="mt-1 font-display text-xl font-bold uppercase text-[#080808]">
                {BRAND_INFO.address}
              </h2>
            </div>
            <a
              href={BRAND_INFO.mapDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#080808] hover:underline"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="aspect-[16/7] min-h-[280px] w-full bg-[#ECEAE4]">
            <iframe
              title="TWINS FASHION Kishoreganj Location Map"
              src={BRAND_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 grayscale contrast-110"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
