import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { CheckCircle2, CreditCard, MapPin, ShieldCheck, Smartphone, Truck, X } from 'lucide-react';
import { formatUGX, UGANDA_DELIVERY_RATES } from '../data/catalog';
import { CartItem, DeliveryMethod, PaymentMethod, PromoVoucher, UserAddress } from '../types';

interface CheckoutModalProps {
  open: boolean;
  user: User | null;
  cart: CartItem[];
  savedAddresses: UserAddress[];
  appliedVoucher: PromoVoucher | null;
  freeKampalaThreshold?: number;
  onClose: () => void;
  onSignIn: () => void;
  onPlaceOrder: (payload: {
    customerName: string;
    customerPhone: string;
    deliveryCity: string;
    deliveryMethod: DeliveryMethod;
    addressSummary: string;
    paymentMethod: PaymentMethod;
    deliveryFee: number;
    discountAmount: number;
    subtotal: number;
    total: number;
    saveAddress: boolean;
    street: string;
    landmark: string;
  }) => Promise<void>;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  user,
  cart,
  savedAddresses,
  appliedVoucher,
  freeKampalaThreshold = 150000,
  onClose,
  onSignIn,
  onPlaceOrder,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('new');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(UGANDA_DELIVERY_RATES[0].city);
  const [street, setStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [saveAddress, setSaveAddress] = useState(true);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('doorstep');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setErrorMsg('');
    const defaultAddr = savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
    if (defaultAddr) {
      setSelectedAddressId(defaultAddr.id);
      setFullName(defaultAddr.fullName);
      setPhone(defaultAddr.phone);
      setCity(defaultAddr.city);
      setStreet(defaultAddr.street);
      setLandmark(defaultAddr.landmark || '');
    } else {
      setSelectedAddressId('new');
      if (user?.displayName && !fullName) setFullName(user.displayName);
    }
  }, [open, savedAddresses, user]);

  if (!open) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cityRate = UGANDA_DELIVERY_RATES.find((c) => c.city === city) || UGANDA_DELIVERY_RATES[0];
  let deliveryFee = deliveryMethod === 'doorstep' ? cityRate.doorstepFee : cityRate.pickupFee;

  let discountAmount = 0;
  if (appliedVoucher && subtotal >= appliedVoucher.minSubtotal) {
    if (appliedVoucher.discountType === 'percent') {
      discountAmount = Math.round((subtotal * appliedVoucher.value) / 100);
    } else if (appliedVoucher.discountType === 'shipping') {
      deliveryFee = 0;
    }
  }
  if (subtotal >= freeKampalaThreshold && city === 'Kampala') {
    deliveryFee = 0;
  }

  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleSelectSavedAddress = (addrId: string) => {
    setSelectedAddressId(addrId);
    if (addrId === 'new') {
      setFullName(user?.displayName || '');
      setPhone('');
      setCity(UGANDA_DELIVERY_RATES[0].city);
      setStreet('');
      setLandmark('');
      return;
    }
    const found = savedAddresses.find((a) => a.id === addrId);
    if (found) {
      setFullName(found.fullName);
      setPhone(found.phone);
      setCity(found.city);
      setStreet(found.street);
      setLandmark(found.landmark || '');
    }
  };

  const handleContinueStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2 || phone.trim().length < 7 || street.trim().length < 3) {
      setErrorMsg('Please enter your full name, valid Uganda phone number, and street/delivery location.');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleConfirmOrder = async () => {
    setSubmitting(true);
    setErrorMsg('');
    try {
      const addressSummary =
        deliveryMethod === 'pickup'
          ? `Kampala Atelier / ${city} Pickup Station (${fullName.trim()})`
          : `${street.trim()}${landmark.trim() ? ` · Near ${landmark.trim()}` : ''}, ${city}`;

      await onPlaceOrder({
        customerName: fullName.trim(),
        customerPhone: phone.trim(),
        deliveryCity: city,
        deliveryMethod,
        addressSummary,
        paymentMethod,
        deliveryFee,
        discountAmount,
        subtotal,
        total,
        saveAddress: Boolean(user && selectedAddressId === 'new' && saveAddress),
        street: street.trim(),
        landmark: landmark.trim(),
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Checkout"
        className="bg-[#F1F1F2] w-full max-w-4xl rounded-lg shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Top Bar */}
        <div className="bg-white border-b border-[#EDEDED] px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-[#282828]">
              UGASHOPA Secure Checkout
            </h2>
            <div className="flex items-center gap-2 text-[11px] text-[#75757A] mt-0.5">
              <span className={step === 1 ? 'text-[#DC2626] font-bold' : ''}>1. Delivery</span>
              <span>›</span>
              <span className={step === 2 ? 'text-[#DC2626] font-bold' : ''}>2. Payment</span>
              <span>›</span>
              <span className={step === 3 ? 'text-[#DC2626] font-bold' : ''}>3. Confirm</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-8 h-8 rounded-full hover:bg-[#F1F1F2] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
          {/* Left Main Steps */}
          <div className="space-y-4">
            {!user && (
              <div className="bg-[#FEF2F2] border border-[#DC2626]/40 rounded-md p-3.5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#282828]">
                  Sign in with Google to sync your order history and saved Uganda addresses across devices.
                </p>
                <button
                  type="button"
                  onClick={onSignIn}
                  className="bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold px-3.5 py-1.5 rounded cursor-pointer whitespace-nowrap"
                >
                  Sign In
                </button>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-[#E61601] text-xs px-3.5 py-2.5 rounded">
                {errorMsg}
              </div>
            )}

            {/* Step 1: Delivery Details */}
            {step === 1 && (
              <form onSubmit={handleContinueStep1} className="bg-white rounded-md border border-[#EDEDED] p-4 sm:p-5 space-y-4">
                <h3 className="font-display font-bold text-sm uppercase tracking-wide text-[#282828] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#DC2626]" />
                  <span>1. Customer &amp; Delivery Address</span>
                </h3>

                {savedAddresses.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-[#75757A] block">
                      Saved Addresses
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {savedAddresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => handleSelectSavedAddress(addr.id)}
                          className={`text-left p-3 rounded border text-xs cursor-pointer ${
                            selectedAddressId === addr.id
                              ? 'border-[#DC2626] bg-[#FEF2F2]'
                              : 'border-[#EDEDED] hover:border-[#C7C7CD]'
                          }`}
                        >
                          <p className="font-bold text-[#282828]">{addr.fullName}</p>
                          <p className="text-[#75757A] mt-0.5 truncate">{addr.street}, {addr.city}</p>
                          <p className="text-[#75757A] tabular-nums">{addr.phone}</p>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleSelectSavedAddress('new')}
                        className={`text-left p-3 rounded border text-xs font-semibold cursor-pointer ${
                          selectedAddressId === 'new'
                            ? 'border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]'
                            : 'border-dashed border-[#C7C7CD] text-[#75757A]'
                        }`}
                      >
                        + Use a Different Address
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-[#75757A] block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Sarah Namono"
                      className="w-full h-10 px-3 text-sm border border-[#C7C7CD] rounded focus:outline-none focus:border-[#DC2626]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#75757A] block mb-1">Mobile Phone (Uganda)</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +256 775 803 896"
                      className="w-full h-10 px-3 text-sm border border-[#C7C7CD] rounded focus:outline-none focus:border-[#DC2626]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-[#75757A] block mb-1">City / District</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-10 px-3 text-sm border border-[#C7C7CD] rounded bg-white focus:outline-none focus:border-[#DC2626]"
                    >
                      {UGANDA_DELIVERY_RATES.map((rate) => (
                        <option key={rate.city} value={rate.city}>
                          {rate.city}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#75757A] block mb-1">Street / Estate</label>
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="e.g. Plot 14 Ntinda Road"
                      className="w-full h-10 px-3 text-sm border border-[#C7C7CD] rounded focus:outline-none focus:border-[#DC2626]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#75757A] block mb-1">
                    Landmark / Delivery Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="e.g. Opposite Capital Shoppers gate"
                    className="w-full h-10 px-3 text-sm border border-[#C7C7CD] rounded focus:outline-none focus:border-[#DC2626]"
                  />
                </div>

                {/* Delivery Method */}
                <div className="pt-2 border-t border-[#F1F1F2] space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wide text-[#75757A] block">
                    Delivery Method
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('doorstep')}
                      className={`p-3 rounded border text-left cursor-pointer ${
                        deliveryMethod === 'doorstep'
                          ? 'border-[#DC2626] bg-[#FEF2F2]'
                          : 'border-[#EDEDED]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#282828]">
                        <span className="flex items-center gap-1.5">
                          <Truck className="w-4 h-4 text-[#DC2626]" /> Doorstep Delivery
                        </span>
                        <span className="tabular-nums">{formatUGX(cityRate.doorstepFee)}</span>
                      </div>
                      <p className="text-[11px] text-[#75757A] mt-1">{cityRate.eta}</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('pickup')}
                      className={`p-3 rounded border text-left cursor-pointer ${
                        deliveryMethod === 'pickup'
                          ? 'border-[#DC2626] bg-[#FEF2F2]'
                          : 'border-[#EDEDED]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#282828]">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#DC2626]" /> Pickup Station
                        </span>
                        <span className="tabular-nums">{formatUGX(cityRate.pickupFee)}</span>
                      </div>
                      <p className="text-[11px] text-[#75757A] mt-1">Collect at Kampala / {city} hub</p>
                    </button>
                  </div>
                </div>

                {user && selectedAddressId === 'new' && (
                  <label className="flex items-center gap-2 text-xs text-[#282828] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={saveAddress}
                      onChange={(e) => setSaveAddress(e.target.checked)}
                      className="accent-[#DC2626]"
                    />
                    <span>Save this address to my Address Book</span>
                  </label>
                )}

                <button
                  type="submit"
                  className="w-full h-11 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs uppercase tracking-wider rounded cursor-pointer"
                >
                  Continue to Payment Method
                </button>
              </form>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <div className="bg-white rounded-md border border-[#EDEDED] p-4 sm:p-5 space-y-4">
                <h3 className="font-display font-bold text-sm uppercase tracking-wide text-[#282828] flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#DC2626]" />
                  <span>2. Select Payment Method</span>
                </h3>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full p-3.5 rounded border text-left cursor-pointer ${
                      paymentMethod === 'cod' ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#EDEDED]'
                    }`}
                  >
                    <p className="text-sm font-bold text-[#282828]">Pay on Delivery (Cash or Mobile Money)</p>
                    <p className="text-xs text-[#75757A] mt-0.5">
                      Inspect your beads &amp; bags upon arrival and pay the rider in cash or MoMo.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('momo')}
                    className={`w-full p-3.5 rounded border text-left cursor-pointer ${
                      paymentMethod === 'momo' ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#EDEDED]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-[#DC2626]" />
                      <p className="text-sm font-bold text-[#282828]">MTN MoMo / Airtel Money</p>
                    </div>
                    <p className="text-xs text-[#75757A] mt-0.5">
                      Merchant instructions will be shown on your order receipt immediately after confirmation.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card_whatsapp')}
                    className={`w-full p-3.5 rounded border text-left cursor-pointer ${
                      paymentMethod === 'card_whatsapp' ? 'border-[#DC2626] bg-[#FEF2F2]' : 'border-[#EDEDED]'
                    }`}
                  >
                    <p className="text-sm font-bold text-[#282828]">WhatsApp Assisted Payment Link</p>
                    <p className="text-xs text-[#75757A] mt-0.5">
                      Receive a verified payment link or custom invoice directly from UGASHOPA.
                    </p>
                  </button>
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="h-11 px-5 border border-[#C7C7CD] text-xs font-bold uppercase rounded cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 h-11 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs uppercase tracking-wider rounded cursor-pointer"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Order Review */}
            {step === 3 && (
              <div className="bg-white rounded-md border border-[#EDEDED] p-4 sm:p-5 space-y-4">
                <h3 className="font-display font-bold text-sm uppercase tracking-wide text-[#282828] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#047857]" />
                  <span>3. Confirm Your Order</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#FAFAFA] border border-[#EDEDED] rounded p-3">
                  <div>
                    <p className="font-bold text-[#75757A] uppercase">Deliver To</p>
                    <p className="font-bold text-[#282828] mt-1">{fullName}</p>
                    <p className="text-[#55555A]">{street}, {city}</p>
                    <p className="text-[#55555A] tabular-nums">{phone}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#75757A] uppercase">Delivery &amp; Payment</p>
                    <p className="font-semibold text-[#282828] mt-1">
                      {deliveryMethod === 'doorstep' ? 'Doorstep Delivery' : 'Pickup Station'}
                    </p>
                    <p className="text-[#55555A] mt-0.5">
                      {paymentMethod === 'cod'
                        ? 'Pay on Delivery'
                        : paymentMethod === 'momo'
                          ? 'MTN MoMo / Airtel Money'
                          : 'WhatsApp Assisted Payment'}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[#F1F1F2] border border-[#EDEDED] rounded">
                  {cart.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantLabel || 'def'}`}
                      className="flex items-center justify-between gap-3 p-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 object-cover rounded shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#282828] truncate">{item.name}</p>
                          <p className="text-[#75757A]">Qty: {item.qty}{item.variantLabel ? ` · ${item.variantLabel}` : ''}</p>
                        </div>
                      </div>
                      <span className="font-bold text-[#282828] tabular-nums whitespace-nowrap">
                        {formatUGX(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="h-11 px-5 border border-[#C7C7CD] text-xs font-bold uppercase rounded cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleConfirmOrder}
                    className="flex-1 h-11 bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider rounded cursor-pointer"
                  >
                    {submitting ? 'Placing Order...' : `Confirm Order · ${formatUGX(total)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Order Summary */}
          <aside className="bg-white rounded-md border border-[#EDEDED] p-4 space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wide text-[#282828] pb-2 border-b border-[#F1F1F2]">
              Order Summary
            </h3>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-[#75757A]">
                <span>Item&apos;s total ({cart.reduce((s, i) => s + i.qty, 0)})</span>
                <span className="font-semibold text-[#282828] tabular-nums">{formatUGX(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#75757A]">
                <span>Delivery fees ({city})</span>
                <span className="font-semibold text-[#282828] tabular-nums">
                  {deliveryFee === 0 ? 'FREE' : formatUGX(deliveryFee)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#047857]">
                  <span>Voucher ({appliedVoucher?.code})</span>
                  <span className="font-semibold tabular-nums">-{formatUGX(discountAmount)}</span>
                </div>
              )}
              <div className="pt-2.5 border-t border-[#EDEDED] flex justify-between text-base font-extrabold text-[#282828]">
                <span>Total</span>
                <span className="tabular-nums text-[#DC2626]">{formatUGX(total)}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#F1F1F2] flex items-start gap-2 text-[11px] text-[#75757A]">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
              <span>Free Kampala delivery on orders UGX 150,000+. 7-day return protection included.</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
