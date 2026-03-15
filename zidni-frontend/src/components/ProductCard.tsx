import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useLang } from '../lib/language';
import { useCart } from '../lib/cart';
import type { Product } from '../lib/api';

function getBadgeStyle(badge: string) {
  switch (badge) {
    case 'sale': return 'bg-alert-red-tint text-red-800';
    case 'new': return 'bg-navy-deep text-white';
    case 'bestseller': return 'bg-navy-tint text-navy-deep';
    case 'limited': return 'bg-gold-tint text-gold-dark';
    default: return 'bg-border-light text-ink-mid';
  }
}

export default function ProductCard({ product }: { product: Product }) {
  const { t, isAr } = useLang();
  const { addItem } = useCart();

  const name = isAr ? product.name_ar : product.name_fr;
  const badgeText = isAr ? product.badge_text_ar : product.badge_text_fr;
  const discount = Math.round(((product.old_price - product.price) / product.old_price) * 100);

  return (
    <div className="bg-white border border-border/50 rounded-lg overflow-hidden hover:-translate-y-1 transition-transform duration-150 cursor-pointer group">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative h-44 md:h-48 bg-surface overflow-hidden">
          <img
            src={product.image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {product.badge && (
            <span className={`absolute top-2 ${isAr ? 'left-2' : 'right-2'} text-[10px] font-cairo font-medium px-2.5 py-0.5 rounded-full ${getBadgeStyle(product.badge)}`}>
              {badgeText}
            </span>
          )}
          {product.in_stock && (
            <span className="absolute bottom-2 left-2 bg-cod-green-tint text-cod-green-dark text-[9px] font-cairo font-medium px-2 py-0.5 rounded-full">
              {t('دفع عند الاستلام', 'COD')}
            </span>
          )}
        </div>
      </Link>

      <div className="p-3" dir={isAr ? 'rtl' : 'ltr'}>
        <Link to={`/products/${product.id}`}>
          <h4 className="font-cairo font-semibold text-[13px] text-ink-mid leading-snug line-clamp-2 mb-2 hover:text-navy-deep transition-colors">
            {name}
          </h4>
        </Link>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-cairo font-bold text-lg text-navy-deep" dir="ltr">
            {product.price.toLocaleString()}
          </span>
          <span className="font-cairo font-medium text-[11px] text-navy-deep">د.م</span>
          {product.old_price > product.price && (
            <>
              <span className="font-cairo text-[11px] text-ink-light line-through" dir="ltr">
                {product.old_price.toLocaleString()}
              </span>
              <span className="text-[10px] font-cairo font-semibold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                -{discount}%
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map(star => (
              <svg key={star} className={`w-3 h-3 ${star <= Math.round(product.rating) ? 'text-gold-bright' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[10px] font-cairo text-ink-light">({product.reviews})</span>
        </div>

        <button
          onClick={(e) => { e.preventDefault(); addItem(product); }}
          className="w-full bg-navy-deep text-white py-2 rounded-md font-cairo font-semibold text-xs hover:bg-navy-mid transition-colors active:scale-[0.97] active:transition-transform"
        >
          <span className="flex items-center justify-center gap-1.5">
            <ShoppingCart size={14} />
            {t('أضف للسلة', 'Ajouter au panier')}
          </span>
        </button>
      </div>
    </div>
  );
}
