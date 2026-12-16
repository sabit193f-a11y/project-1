import { FormEvent, useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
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
      <div className="bg-[#F5F4F1] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-black/10 p-10 text-center">
          <div className="mx-auto h-14 w-14 bg-[#F5F4F1] flex items-center justify-center mb-4">
            <ShoppingBag className="h-6 w-6 text-[#777777]" />
          </div>
          <h1 className="font-display text-2xl font-bold uppercase text-[#080808]">
            Your Bag Is Empty
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            Add your favorite streetwear pieces to your bag before proceeding to WhatsApp checkout.
          </p>
          <button
            type="button"
            onClick={() => navigateTo('shop', { category: 'All' })}
            className="mt-6 h-11 px-8 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800 transition-colors"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F4F1] text-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigateTo('shop', { category: 'All' })}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#777777] hover:text-[#080808] mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Continue Shopping
        </button>

        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#777777]">
            TWINS FASHION / WHATSAPP ORDERING
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
            Checkout
          </h1>
          <p className="mt-2 text-sm text-[#777777] max-w-2xl">
            Demonstration checkout: complete your delivery details below to generate a formatted order message for TWINS FASHION on WhatsApp ({BRAND_INFO.phoneDisplay}).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Delivery Details Form */}
          <form
            onSubmit={handlePlaceOrder}
            noValidate
            className="lg:col-span-7 bg-white border border-black/10 p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-lg font-bold uppercase tracking-wide pb-3 border-b border-black/10">
              Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] mb-2"
                >
                  Customer Name <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) => handleFieldChange('customerName', e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full h-11 px-3.5 border text-sm bg-white focus:outline-none ${
                    errors.customerName
                      ? 'border-red-600'
                      : 'border-black/20 focus:border-[#080808]'
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] mb-2"
                >
                  Phone Number <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={form.phoneNumber}
                  onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                  placeholder="01XXX-XXXXXX"
                  className={`w-full h-11 px-3.5 border text-sm bg-white font-mono focus:outline-none ${
                    errors.phoneNumber
                      ? 'border-red-600'
                      : 'border-black/20 focus:border-[#080808]'
                  }`}
                />
                {errors.phoneNumber && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] mb-2"
              >
                Delivery Address <span className="text-red-700">*</span>
              </label>
              <input
                id="checkout-address"
                type="text"
                value={form.deliveryAddress}
                onChange={(e) => handleFieldChange('deliveryAddress', e.target.value)}
                placeholder="House, road, area / landmark"
                className={`w-full h-11 px-3.5 border text-sm bg-white focus:outline-none ${
                  errors.deliveryAddress
                    ? 'border-red-600'
                    : 'border-black/20 focus:border-[#080808]'
                }`}
              />
              {errors.deliveryAddress && (
                <p className="mt-1.5 text-xs text-red-700" role="alert">
                  {errors.deliveryAddress}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-district"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] mb-2"
              >
                District <span className="text-red-700">*</span>
              </label>
              <input
                id="checkout-district"
                type="text"
                value={form.district}
                onChange={(e) => handleFieldChange('district', e.target.value)}
                placeholder="e.g., Kishoreganj, Dhaka"
                className={`w-full h-11 px-3.5 border text-sm bg-white focus:outline-none ${
                  errors.district
                    ? 'border-red-600'
                    : 'border-black/20 focus:border-[#080808]'
                }`}
              />
              {errors.district && (
                <p className="mt-1.5 text-xs text-red-700" role="alert">
                  {errors.district}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] mb-2"
              >
                Order Notes (Optional)
              </label>
              <textarea
                id="checkout-notes"
                rows={3}
                value={form.orderNotes}
                onChange={(e) => handleFieldChange('orderNotes', e.target.value)}
                placeholder="Preferred delivery time or sizing instructions..."
                className="w-full p-3.5 border border-black/20 text-sm bg-white focus:border-[#080808] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 bg-[#080808] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors"
            >
              PLACE ORDER ON WHATSAPP
            </button>

            {generatedOrder && (
              <div
                data-testid="whatsapp-order-ready"
                className="p-5 bg-[#F5F4F1] border border-[#080808] space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#080808]">
                    WhatsApp Order Ready
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#080808] hover:underline"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy Message'}
                  </button>
                </div>

                <pre className="p-3.5 bg-white border border-black/10 text-xs font-mono whitespace-pre-wrap text-neutral-800 leading-relaxed max-h-56 overflow-y-auto">
                  {generatedOrder.message}
                </pre>

                <a
                  href={generatedOrder.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 bg-[#080808] text-white text-xs font-semibold tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
                >
                  OPEN WHATSAPP CHAT ({BRAND_INFO.phoneDisplay})
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </form>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-black/10 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-lg font-bold uppercase tracking-wide pb-3 border-b border-black/10">
              Order Summary ({cartTotals.itemCount})
            </h2>

            <ul className="divide-y divide-black/10">
              {cart.map((item) => (
                <li key={item.key} className="py-3.5 flex gap-3.5">
                  <div className="h-16 w-14 shrink-0 bg-[#ECEAE4] overflow-hidden">
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      variant={item.visualVariant}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-[#080808] leading-snug">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#777777] hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#777777] mt-0.5">
                      Size {item.size} · {item.color}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-black/15">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="h-7 w-7 flex items-center justify-center hover:bg-[#F5F4F1]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="h-7 w-7 flex items-center justify-center hover:bg-[#F5F4F1]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-black/10 space-y-2 text-sm">
              <div className="flex justify-between text-[#777777]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#080808]">
                  {formatBDT(cartTotals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#080808] pt-2 border-t border-black/10">
                <span>Total Amount</span>
                <span className="font-mono tabular-nums">
                  {formatBDT(cartTotals.total)}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-[#F5F4F1] text-xs text-[#777777] leading-relaxed">
              This is a demonstration storefront. No online payment is processed; submitting generates a direct WhatsApp message to {BRAND_INFO.phoneIntl} to confirm your order.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
