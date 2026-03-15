import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang } from '../lib/language';
import { useCart } from '../lib/cart';

export default function CartPage() {
  const { t, isAr } = useLang();
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  if (items.length === 0) {
    return (
      <div className="animate-fade-in min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center py-20">
          <ShoppingBag size={64} className="mx-auto text-ink-light mb-4" />
          <h2 className="font-cairo font-bold text-xl text-ink-dark mb-2">
            {t('سلتك فارغة', 'Votre panier est vide')}
          </h2>
          <p className="font-cairo text-sm text-ink-muted mb-6">
            {t('أضف منتجات لبدء التسوق', 'Ajoutez des produits pour commencer vos achats')}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-navy-deep text-white px-6 py-3 rounded-md font-cairo font-semibold text-sm hover:bg-navy-mid transition-colors"
          >
            {t('تصفح المنتجات', 'Parcourir les produits')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-6">
        <Link to="/products" className="inline-flex items-center gap-1.5 text-navy-light font-cairo text-sm mb-6 hover:text-navy-deep transition-colors">
          <BackArrow size={16} />
          {t('مواصلة التسوق', 'Continuer les achats')}
        </Link>

        <h1 className="font-cairo font-bold text-2xl text-ink-dark mb-6">
          {t('سلة التسوق', 'Panier')} ({totalItems})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(item => {
              const name = isAr ? item.product.name_ar : item.product.name_fr;
              return (
                <div key={item.product.id} className="bg-white rounded-lg border border-border/50 p-4 flex gap-4">
                  <Link to={`/products/${item.product.id}`} className="flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={name}
                      className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-md"
                    />
                  </Link>
                  <div className="flex-1 min-w-0" dir={isAr ? 'rtl' : 'ltr'}>
                    <Link to={`/products/${item.product.id}`}>
                      <h3 className="font-cairo font-semibold text-sm text-ink-mid line-clamp-2 hover:text-navy-deep transition-colors">
                        {name}
                      </h3>
                    </Link>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-cairo font-bold text-lg text-navy-deep" dir="ltr">
                        {item.product.price.toLocaleString()}
                      </span>
                      <span className="font-cairo text-xs text-navy-deep">د.م</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border rounded-md">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1.5 text-ink-muted hover:text-ink-dark transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 font-cairo font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1.5 text-ink-muted hover:text-ink-dark transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-alert-red hover:text-red-700 transition-colors p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border/50 p-5 sticky top-20">
              <h3 className="font-cairo font-bold text-lg text-ink-dark mb-4">
                {t('ملخص الطلب', 'Récapitulatif')}
              </h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between font-cairo text-sm">
                  <span className="text-ink-muted">{t('المجموع الفرعي', 'Sous-total')}</span>
                  <span className="text-ink-dark font-semibold" dir="ltr">{totalPrice.toLocaleString()} د.م</span>
                </div>
                <div className="flex justify-between font-cairo text-sm">
                  <span className="text-ink-muted">{t('التوصيل', 'Livraison')}</span>
                  <span className="text-cod-green font-semibold">{t('مجاني', 'Gratuit')}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-cairo">
                  <span className="font-bold text-ink-dark">{t('المجموع', 'Total')}</span>
                  <span className="font-bold text-xl text-navy-deep" dir="ltr">{totalPrice.toLocaleString()} د.م</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-cod-green text-white py-3 rounded-md font-cairo font-bold text-sm text-center hover:bg-cod-green-dark transition-colors active:scale-[0.97]"
              >
                {t('إتمام الطلب — الدفع عند الاستلام', 'Commander — Paiement à la livraison')}
              </Link>

              <p className="font-cairo text-[11px] text-ink-light text-center mt-3">
                {t('ادفع فقط عند استلام طلبك', 'Payez uniquement à la réception de votre commande')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
