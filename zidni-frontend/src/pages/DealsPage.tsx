import { useState, useEffect } from 'react';
import { Tag, Clock, Copy, CheckCircle } from 'lucide-react';
import { useLang } from '../lib/language';
import { api } from '../lib/api';
import type { PromoCode, Product } from '../lib/api';
import ProductCard from '../components/ProductCard';

export default function DealsPage() {
  const { t, isAr } = useLang();
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [saleProducts, setSaleProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    Promise.all([api.getPromos(), api.getProducts()]).then(([p, prods]) => {
      setPromos(p.filter(pr => pr.active));
      setSaleProducts(prods.filter(pr => pr.old_price > pr.price));
      setLoading(false);
    });
  }, []);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-navy-deep py-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">
            {t('العروض والخصومات', 'Offres et promotions')}
          </h1>
          <p className="font-cairo text-white/60 text-sm">
            {t('وفر أكثر مع كوبونات الخصم والعروض الحصرية', 'Économisez plus avec nos coupons et offres exclusives')}
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10">
        {/* Promo Codes */}
        <h2 className="font-cairo font-semibold text-xl text-ink-dark mb-6 flex items-center gap-2">
          <Tag size={20} className="text-gold-bright" />
          {t('كوبونات الخصم', 'Coupons de réduction')}
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-40 bg-white rounded-lg border border-border/50 animate-skeleton-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {promos.map(promo => (
              <div key={promo.id} className="bg-white rounded-lg border border-border/50 overflow-hidden hover:-translate-y-0.5 transition-transform duration-150">
                <div className="bg-gold-tint border-b border-gold-bright/20 px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="bg-gold-bright text-white font-cairo font-bold text-lg px-3 py-1 rounded-md">
                      {promo.discount_percent}%
                    </span>
                    <span className="font-cairo font-semibold text-sm text-gold-dark">
                      {t('خصم', 'de réduction')}
                    </span>
                  </div>
                </div>
                <div className="p-5" dir={isAr ? 'rtl' : 'ltr'}>
                  <p className="font-cairo text-sm text-ink-mid mb-3">
                    {isAr ? promo.description_ar : promo.description_fr}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={14} className="text-ink-light" />
                    <span className="font-cairo text-xs text-ink-light">
                      {t('صالح حتى', 'Valable jusqu\'au')} {promo.expires}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-cairo text-ink-muted mb-4">
                    <span>{t(`الحد الأدنى: ${promo.min_order} د.م`, `Min: ${promo.min_order} MAD`)}</span>
                    <span>·</span>
                    <span>{t(`أقصى خصم: ${promo.max_discount} د.م`, `Max: ${promo.max_discount} MAD`)}</span>
                  </div>
                  <button
                    onClick={() => copyCode(promo.code)}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-md font-mono font-bold text-sm border-2 border-dashed transition-all ${
                      copiedCode === promo.code
                        ? 'border-cod-green bg-cod-green-tint text-cod-green-dark'
                        : 'border-navy-deep/30 bg-navy-tint text-navy-deep hover:border-navy-deep'
                    }`}
                  >
                    {copiedCode === promo.code ? (
                      <><CheckCircle size={16} /> {t('تم النسخ!', 'Copié !')}</>
                    ) : (
                      <><Copy size={16} /> {promo.code}</>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Sale Products */}
        <h2 className="font-cairo font-semibold text-xl text-ink-dark mb-6">
          {t('منتجات مخفضة', 'Produits en promotion')}
        </h2>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-lg overflow-hidden border border-border/50">
                <div className="h-44 bg-gray-100 animate-skeleton-pulse" />
                <div className="p-3 space-y-2">
                  <div className="h-4 bg-gray-100 rounded animate-skeleton-pulse" />
                  <div className="h-8 bg-gray-100 rounded animate-skeleton-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : saleProducts.length === 0 ? (
          <p className="font-cairo text-ink-muted text-center py-10">
            {t('لا توجد منتجات مخفضة حالياً', 'Aucun produit en promotion actuellement')}
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {saleProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
