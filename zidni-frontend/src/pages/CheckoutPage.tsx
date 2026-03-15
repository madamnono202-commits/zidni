import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang } from '../lib/language';
import { useCart } from '../lib/cart';
import { api } from '../lib/api';

const MOROCCAN_CITIES = [
  'الدار البيضاء / Casablanca',
  'الرباط / Rabat',
  'فاس / Fès',
  'مراكش / Marrakech',
  'طنجة / Tanger',
  'أكادير / Agadir',
  'مكناس / Meknès',
  'وجدة / Oujda',
  'القنيطرة / Kénitra',
  'تطوان / Tétouan',
  'سلا / Salé',
  'الجديدة / El Jadida',
  'بني ملال / Beni Mellal',
  'خريبكة / Khouribga',
  'الناظور / Nador',
];

export default function CheckoutPage() {
  const { t, isAr } = useLang();
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [form, setForm] = useState({ full_name: '', phone: '', city: '', address: '' });
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [promoValid, setPromoValid] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const discountAmount = Math.min(totalPrice * (promoDiscount / 100), 200);
  const finalTotal = totalPrice - discountAmount;

  const validatePromo = async () => {
    if (!promoCode.trim()) return;
    try {
      const res = await api.validatePromo(promoCode);
      if (res.valid) {
        setPromoDiscount(res.discount_percent);
        setPromoValid(true);
        setPromoMessage(t(`خصم ${res.discount_percent}% تم تطبيقه!`, `${res.discount_percent}% de réduction appliqué !`));
      } else {
        setPromoValid(false);
        setPromoMessage(t('كود غير صالح', 'Code invalide'));
      }
    } catch {
      setPromoValid(false);
      setPromoMessage(t('كود غير صالح', 'Code invalide'));
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.full_name.trim()) errs.full_name = t('الاسم مطلوب', 'Nom requis');
    if (!form.phone.trim() || form.phone.length < 10) errs.phone = t('رقم الهاتف غير صالح', 'Numéro invalide');
    if (!form.city) errs.city = t('اختر المدينة', 'Choisissez une ville');
    if (!form.address.trim()) errs.address = t('العنوان مطلوب', 'Adresse requise');
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const order = await api.createOrder({
        full_name: form.full_name,
        phone: form.phone,
        city: form.city,
        address: form.address,
        items: items.map(i => ({ product_id: i.product.id, quantity: i.quantity })),
        promo_code: promoValid ? promoCode : undefined,
      });
      setOrderId(order.id);
      setOrderSuccess(true);
      clearCart();
    } catch {
      setErrors({ submit: t('حدث خطأ، حاول مرة أخرى', 'Une erreur est survenue') });
    }
    setSubmitting(false);
  };

  if (items.length === 0 && !orderSuccess) {
    navigate('/cart');
    return null;
  }

  if (orderSuccess) {
    return (
      <div className="animate-fade-in min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center py-20 max-w-md mx-auto px-6">
          <div className="w-20 h-20 bg-cod-green-tint rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-cod-green" />
          </div>
          <h2 className="font-cairo font-bold text-2xl text-ink-dark mb-3">
            {t('تم تأكيد طلبك!', 'Commande confirmée !')}
          </h2>
          <p className="font-cairo text-sm text-ink-muted mb-2">
            {t('رقم الطلب:', 'Numéro de commande:')}
          </p>
          <p className="font-mono text-sm text-navy-deep font-bold mb-6 bg-navy-tint inline-block px-4 py-2 rounded-md">
            {orderId}
          </p>
          <p className="font-cairo text-sm text-ink-muted mb-8 leading-relaxed">
            {t(
              'سنتصل بك قريباً لتأكيد التوصيل. الدفع عند الاستلام.',
              'Nous vous contacterons bientôt pour confirmer la livraison. Paiement à la livraison.'
            )}
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-navy-deep text-white px-6 py-3 rounded-md font-cairo font-semibold text-sm hover:bg-navy-mid transition-colors"
          >
            {t('العودة للرئيسية', 'Retour à l\'accueil')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-6">
        <Link to="/cart" className="inline-flex items-center gap-1.5 text-navy-light font-cairo text-sm mb-6 hover:text-navy-deep transition-colors">
          <BackArrow size={16} />
          {t('العودة للسلة', 'Retour au panier')}
        </Link>

        <h1 className="font-cairo font-bold text-2xl text-ink-dark mb-6">
          {t('إتمام الطلب', 'Finaliser la commande')}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* COD Order Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-border/50 p-6" dir={isAr ? 'rtl' : 'ltr'}>
              {/* COD Badge */}
              <div className="bg-cod-green-tint rounded-lg p-3 mb-6 flex items-center gap-2">
                <Truck size={20} className="text-cod-green-dark" />
                <span className="font-cairo font-semibold text-sm text-cod-green-dark">
                  {t('الدفع عند الاستلام — لا حاجة لبطاقة بنكية', 'Paiement à la livraison — Pas de carte bancaire nécessaire')}
                </span>
              </div>

              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block font-cairo font-medium text-sm text-ink-mid mb-1.5">
                    {t('الاسم الكامل', 'Nom complet')} *
                  </label>
                  <input
                    type="text"
                    value={form.full_name}
                    onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
                    placeholder={t('محمد أحمد', 'Mohamed Ahmed')}
                    className={`w-full border rounded-md px-4 py-2.5 font-cairo text-sm focus:outline-none focus:border-navy-deep transition-colors ${errors.full_name ? 'border-alert-red' : 'border-border'}`}
                    dir={isAr ? 'rtl' : 'ltr'}
                  />
                  {errors.full_name && <p className="text-alert-red text-xs font-cairo mt-1">{errors.full_name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-cairo font-medium text-sm text-ink-mid mb-1.5">
                    {t('رقم الهاتف', 'Numéro de téléphone')} *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="06XXXXXXXX"
                    className={`w-full border rounded-md px-4 py-2.5 font-cairo text-sm focus:outline-none focus:border-navy-deep transition-colors ${errors.phone ? 'border-alert-red' : 'border-border'}`}
                    dir="ltr"
                  />
                  {errors.phone && <p className="text-alert-red text-xs font-cairo mt-1">{errors.phone}</p>}
                </div>

                {/* City */}
                <div>
                  <label className="block font-cairo font-medium text-sm text-ink-mid mb-1.5">
                    {t('المدينة', 'Ville')} *
                  </label>
                  <select
                    value={form.city}
                    onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                    className={`w-full border rounded-md px-4 py-2.5 font-cairo text-sm focus:outline-none focus:border-navy-deep transition-colors bg-white ${errors.city ? 'border-alert-red' : 'border-border'}`}
                    dir={isAr ? 'rtl' : 'ltr'}
                  >
                    <option value="">{t('اختر المدينة', 'Choisissez une ville')}</option>
                    {MOROCCAN_CITIES.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  {errors.city && <p className="text-alert-red text-xs font-cairo mt-1">{errors.city}</p>}
                </div>

                {/* Address */}
                <div>
                  <label className="block font-cairo font-medium text-sm text-ink-mid mb-1.5">
                    {t('العنوان الكامل', 'Adresse complète')} *
                  </label>
                  <textarea
                    value={form.address}
                    onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                    placeholder={t('الحي، الشارع، رقم المنزل...', 'Quartier, rue, numéro...')}
                    rows={3}
                    className={`w-full border rounded-md px-4 py-2.5 font-cairo text-sm focus:outline-none focus:border-navy-deep transition-colors resize-none ${errors.address ? 'border-alert-red' : 'border-border'}`}
                    dir={isAr ? 'rtl' : 'ltr'}
                  />
                  {errors.address && <p className="text-alert-red text-xs font-cairo mt-1">{errors.address}</p>}
                </div>

                {/* Promo Code */}
                <div>
                  <label className="block font-cairo font-medium text-sm text-ink-mid mb-1.5">
                    {t('كود الخصم (اختياري)', 'Code promo (optionnel)')}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={e => { setPromoCode(e.target.value.toUpperCase()); setPromoMessage(''); }}
                      placeholder="ZIDNI30"
                      className="flex-1 border border-border rounded-md px-4 py-2.5 font-mono text-sm focus:outline-none focus:border-navy-deep transition-colors"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={validatePromo}
                      className="bg-navy-deep text-white px-4 py-2.5 rounded-md font-cairo font-semibold text-sm hover:bg-navy-mid transition-colors"
                    >
                      {t('تطبيق', 'Appliquer')}
                    </button>
                  </div>
                  {promoMessage && (
                    <p className={`text-xs font-cairo mt-1 ${promoValid ? 'text-cod-green' : 'text-alert-red'}`}>
                      {promoMessage}
                    </p>
                  )}
                </div>
              </div>

              {errors.submit && (
                <p className="text-alert-red text-sm font-cairo mt-4 text-center">{errors.submit}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-6 bg-cod-green text-white py-3.5 rounded-md font-cairo font-bold text-sm hover:bg-cod-green-dark transition-colors active:scale-[0.97] disabled:opacity-60"
              >
                {submitting
                  ? t('جاري المعالجة...', 'Traitement en cours...')
                  : t('تأكيد الطلب — الدفع عند الاستلام', 'Confirmer — Paiement à la livraison')
                }
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border/50 p-5 sticky top-20">
              <h3 className="font-cairo font-bold text-lg text-ink-dark mb-4">
                {t('ملخص الطلب', 'Récapitulatif')}
              </h3>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <img src={item.product.image} alt="" className="w-10 h-10 rounded object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-cairo text-xs text-ink-mid line-clamp-1">
                        {isAr ? item.product.name_ar : item.product.name_fr}
                      </p>
                      <p className="font-cairo text-xs text-ink-light">x{item.quantity}</p>
                    </div>
                    <span className="font-cairo font-semibold text-sm text-ink-dark" dir="ltr">
                      {(item.product.price * item.quantity).toLocaleString()} د.م
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-3 space-y-2">
                <div className="flex justify-between font-cairo text-sm">
                  <span className="text-ink-muted">{t('المجموع الفرعي', 'Sous-total')}</span>
                  <span className="text-ink-dark" dir="ltr">{totalPrice.toLocaleString()} د.م</span>
                </div>
                {promoValid && discountAmount > 0 && (
                  <div className="flex justify-between font-cairo text-sm">
                    <span className="text-cod-green">{t('الخصم', 'Réduction')}</span>
                    <span className="text-cod-green font-semibold" dir="ltr">-{discountAmount.toLocaleString()} د.م</span>
                  </div>
                )}
                <div className="flex justify-between font-cairo text-sm">
                  <span className="text-ink-muted">{t('التوصيل', 'Livraison')}</span>
                  <span className="text-cod-green font-semibold">{t('مجاني', 'Gratuit')}</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-cairo">
                  <span className="font-bold text-ink-dark">{t('المجموع', 'Total')}</span>
                  <span className="font-bold text-xl text-navy-deep" dir="ltr">{finalTotal.toLocaleString()} د.م</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
