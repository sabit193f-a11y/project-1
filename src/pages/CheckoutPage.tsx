import { FormEvent, useState } from 'react';
import { ArrowLeft, Check, ChevronDown, Copy, ExternalLink, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { CheckoutFormState, CheckoutValidationErrors } from '../types';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatBDT,
  validateCheckoutForm,
} from '../utils/storeLogic';
import { ProductVisual } from '../components/ProductVisual';

export function CheckoutPage() {
  const { cart, cartTotals, updateQuantity, removeFromCart, navigateTo, showToast } =
    useStore();

  const [form, setForm] = useState<CheckoutFormState>({
    customerName: '',
    phoneNumber: '',
    deliveryAddress: '',
    district: 'Kishoreganj',
    orderNotes: '',
  });
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [generatedOrder, setGeneratedOrder] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const handleFieldChange = (field: keyof CheckoutFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (generatedOrder) {
      setGeneratedOrder(null);
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const validation = validateCheckoutForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const message = buildWhatsAppOrderMessage(cart, cartTotals, form);
    const url = buildWhatsAppOrderUrl(BRAND_INFO.whatsappNumberRaw, message);
    setGeneratedOrder({ message, url });
    showToast('WhatsApp order summary prepared');
  };

  const handleCopyMessage = async () => {
    if (!generatedOrder) return;
    try {
      await navigator.clipboard.writeText(generatedOrder.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission restrictions
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-theme-bg text-theme-text min-h-[70vh] flex items-center justify-center px-3 sm:px-4 py-12 sm:py-16 transition-colors duration-300">
        <div className="max-w-md w-full bg-theme-surface border border-theme-border p-6 sm:p-10 text-center transition-colors duration-300">
          <div className="mx-auto h-14 w-14 bg-theme-surface-alt flex items-center justify-center mb-4 transition-colors duration-300">
            <ShoppingBag className="h-6 w-6 text-theme-muted" />
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold uppercase text-theme-text">
            Your Bag Is Empty
          </h1>
          <p className="mt-2 text-sm text-theme-muted">
            Add your favorite streetwear pieces to your bag before proceeding to WhatsApp checkout.
          </p>
          <button
            type="button"
            onClick={() => navigateTo('shop', { category: 'All' })}
            className="mt-6 w-full sm:w-auto h-11 px-8 bg-theme-accent text-theme-accent-fg text-xs font-semibold tracking-[0.18em] uppercase hover:bg-theme-accent-hover transition-colors duration-300"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-theme-bg text-theme-text py-5 sm:py-14 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigateTo('shop', { category: 'All', direction: 'back' })}
          className="group min-h-[40px] sm:min-h-0 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-theme-muted hover:text-theme-text transition-colors mb-3.5 sm:mb-6"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Continue Shopping
        </button>

        <div className="mb-5 sm:mb-8">
          <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-theme-muted">
            TWINS FASHION / WHATSAPP ORDERING
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-theme-text">
            Checkout
          </h1>
          <p className="hidden sm:block mt-2 text-sm text-theme-muted max-w-2xl">
            Demonstration checkout: complete your delivery details below to generate a formatted order message for TWINS FASHION on WhatsApp ({BRAND_INFO.phoneDisplay}).
          </p>
        </div>

        {/* Mobile Collapsible Order Summary Bar (Quick Review Before Filling Form) */}
        <div className="lg:hidden mb-4 bg-theme-surface border border-theme-border transition-colors duration-300">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((open) => !open)}
            aria-expanded={mobileSummaryOpen}
            className="w-full min-h-[52px] px-3.5 py-3 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <ShoppingBag className="h-4 w-4 shrink-0 text-theme-muted" strokeWidth={1.75} />
              <span className="font-display text-xs font-bold uppercase tracking-[0.1em] text-theme-text truncate">
                Order Summary ({cartTotals.itemCount})
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-theme-muted transition-transform duration-200 ${
                  mobileSummaryOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
            <span className="font-mono text-sm font-bold text-theme-text tabular-nums shrink-0 select-text">
              {formatBDT(cartTotals.total)}
            </span>
          </button>

          {mobileSummaryOpen && (
            <div className="px-3.5 pb-3.5 pt-2 border-t border-theme-border space-y-2.5 animate-section-fade select-text">
              <ul className="divide-y divide-theme-border">
                {cart.map((item) => (
                  <li key={`mobile-${item.key}`} className="py-2 flex items-center justify-between gap-2.5 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-11 w-11 shrink-0 bg-theme-studio overflow-hidden">
                        <ProductVisual
                          src={item.image}
                          alt={item.name}
                          title={item.name}
                          variant={item.visualVariant}
                          colorName={item.color}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-semibold text-theme-text truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-theme-muted">
                          {item.size} · {item.color} · ×{item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-theme-text tabular-nums shrink-0">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Left: Delivery Details Form */}
          <form
            onSubmit={handlePlaceOrder}
            noValidate
            className="lg:col-span-7 bg-theme-surface border border-theme-border p-4 sm:p-8 space-y-4 sm:space-y-5 transition-colors duration-300"
          >
            <h2 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide pb-3 border-b border-theme-border text-theme-text">
              Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-theme-text mb-2"
                >
                  Customer Name <span className="text-theme-danger">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  value={form.customerName}
                  onChange={(e) => handleFieldChange('customerName', e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full h-11 px-3.5 border text-base sm:text-sm bg-theme-input text-theme-text placeholder:text-theme-muted focus:outline-none transition-colors duration-300 ${
                    errors.customerName
                      ? 'border-theme-danger'
                      : 'border-theme-border-strong focus:border-theme-text'
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1.5 text-xs text-theme-danger" role="alert">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-theme-text mb-2"
                >
                  Phone Number <span className="text-theme-danger">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phoneNumber}
                  onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                  placeholder="01XXX-XXXXXX"
                  className={`w-full h-11 px-3.5 border text-base sm:text-sm bg-theme-input text-theme-text placeholder:text-theme-muted font-mono focus:outline-none transition-colors duration-300 ${
                    errors.phoneNumber
                      ? 'border-theme-danger'
                      : 'border-theme-border-strong focus:border-theme-text'
                  }`}
                />
                {errors.phoneNumber && (
                  <p className="mt-1.5 text-xs text-theme-danger" role="alert">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-theme-text mb-2"
              >
                Delivery Address <span className="text-theme-danger">*</span>
              </label>
              <input
                id="checkout-address"
                type="text"
                autoComplete="street-address"
                value={form.deliveryAddress}
                onChange={(e) => handleFieldChange('deliveryAddress', e.target.value)}
                placeholder="House, road, area / landmark"
                className={`w-full h-11 px-3.5 border text-base sm:text-sm bg-theme-input text-theme-text placeholder:text-theme-muted focus:outline-none transition-colors duration-300 ${
                  errors.deliveryAddress
                    ? 'border-theme-danger'
                    : 'border-theme-border-strong focus:border-theme-text'
                }`}
              />
              {errors.deliveryAddress && (
                <p className="mt-1.5 text-xs text-theme-danger" role="alert">
                  {errors.deliveryAddress}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-district"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-theme-text mb-2"
              >
                District <span className="text-theme-danger">*</span>
              </label>
              <input
                id="checkout-district"
                type="text"
                value={form.district}
                onChange={(e) => handleFieldChange('district', e.target.value)}
                placeholder="e.g., Kishoreganj, Dhaka"
                className={`w-full h-11 px-3.5 border text-base sm:text-sm bg-theme-input text-theme-text placeholder:text-theme-muted focus:outline-none transition-colors duration-300 ${
                  errors.district
                    ? 'border-theme-danger'
                    : 'border-theme-border-strong focus:border-theme-text'
                }`}
              />
              {errors.district && (
                <p className="mt-1.5 text-xs text-theme-danger" role="alert">
                  {errors.district}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-theme-text mb-2"
              >
                Order Notes (Optional)
              </label>
              <textarea
                id="checkout-notes"
                rows={3}
                value={form.orderNotes}
                onChange={(e) => handleFieldChange('orderNotes', e.target.value)}
                placeholder="Preferred delivery time or sizing instructions..."
                className="w-full p-3.5 border border-theme-border-strong text-base sm:text-sm bg-theme-input text-theme-text placeholder:text-theme-muted focus:border-theme-text focus:outline-none transition-colors duration-300"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 px-4 bg-theme-accent text-theme-accent-fg text-[11px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase hover:bg-theme-accent-hover transition-colors duration-300"
            >
              PLACE ORDER ON WHATSAPP
            </button>

            {generatedOrder && (
              <div
                data-testid="whatsapp-order-ready"
                className="p-4 sm:p-5 bg-theme-surface-alt border border-theme-text space-y-3.5 sm:space-y-4 animate-section-fade transition-colors duration-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-theme-text">
                    WhatsApp Order Ready
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 py-1 sm:py-0 text-xs font-medium text-theme-text hover:underline"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy Message'}
                  </button>
                </div>

                <pre
                  data-lenis-prevent
                  className="p-3 sm:p-3.5 bg-theme-surface border border-theme-border text-xs font-mono whitespace-pre-wrap break-words text-theme-text-secondary leading-relaxed max-h-56 overflow-y-auto overscroll-contain transition-colors duration-300 select-text"
                >
                  {generatedOrder.message}
                </pre>

                <a
                  href={generatedOrder.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-4 py-2.5 bg-theme-accent text-theme-accent-fg text-[11px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 text-center hover:bg-theme-accent-hover transition-colors duration-300"
                >
                  <span>OPEN WHATSAPP CHAT ({BRAND_INFO.phoneDisplay})</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            )}
          </form>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-theme-surface border border-theme-border p-4 sm:p-8 space-y-5 sm:space-y-6 transition-colors duration-300">
            <h2 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide pb-3 border-b border-theme-border text-theme-text">
              Order Summary ({cartTotals.itemCount})
            </h2>

            <ul className="divide-y divide-theme-border">
              {cart.map((item) => (
                <li key={item.key} className="py-3.5 flex gap-3 sm:gap-3.5">
                  <div className="h-16 w-14 shrink-0 bg-theme-studio overflow-hidden transition-colors duration-300">
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      variant={item.visualVariant}
                      colorName={item.color}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-theme-text leading-snug select-text">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="h-9 w-9 sm:h-auto sm:w-auto flex items-center justify-center text-theme-muted hover:text-theme-danger transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-theme-muted mt-0.5 select-text">
                      Size {item.size} · {item.color}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-theme-border-strong">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="h-9 w-9 sm:h-7 sm:w-7 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
                        >
                          <Minus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                        </button>
                        <span className="w-8 sm:w-7 text-center font-mono text-xs tabular-nums select-text">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="h-9 w-9 sm:h-7 sm:w-7 flex items-center justify-center hover:bg-theme-surface-hover transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums text-theme-text select-text">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-theme-border space-y-2 text-sm select-text">
              <div className="flex justify-between text-theme-muted">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-theme-text">
                  {formatBDT(cartTotals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-theme-text pt-2 border-t border-theme-border">
                <span>Total Amount</span>
                <span className="font-mono tabular-nums">
                  {formatBDT(cartTotals.total)}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-theme-surface-alt text-xs text-theme-muted leading-relaxed transition-colors duration-300">
              This is a demonstration storefront. No online payment is processed; submitting generates a direct WhatsApp message to <span className="font-mono text-theme-text select-text">{BRAND_INFO.phoneIntl}</span> to confirm your order.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
