import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Truck, Shield, ArrowLeft, ArrowRight, Minus, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '../lib/language';
import { useCart } from '../lib/cart';
import { api } from '../lib/api';
import type { Product } from '../lib/api';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, isAr } = useLang();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setActiveImage(0);
    setQuantity(1);
    setAddedToCart(false);
    api.getProduct(id).then(p => {
      setProduct(p);
      setLoading(false);
      api.getProducts({ category: p.category, limit: 4 }).then(prods => {
        setRelated(prods.filter(r => r.id !== p.id).slice(0, 4));
      });
    });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading || !product) {
    return (
      <div className="animate-fade-in min-h-screen bg-surface">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-100 rounded-lg animate-skeleton-pulse" />
            <div className="space-y-4">
              <div className="h-8 bg-gray-100 rounded animate-skeleton-pulse" />
              <div className="h-6 bg-gray-100 rounded w-1/2 animate-skeleton-pulse" />
              <div className="h-24 bg-gray-100 rounded animate-skeleton-pulse" />
              <div className="h-12 bg-gray-100 rounded animate-skeleton-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const name = isAr ? product.name_ar : product.name_fr;
  const description = isAr ? product.description_ar : product.description_fr;
  const discount = Math.round(((product.old_price - product.price) / product.old_price) * 100);
  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-6">
        {/* Breadcrumb */}
        <Link to="/products" className="inline-flex items-center gap-1.5 text-navy-light font-cairo text-sm mb-6 hover:text-navy-deep transition-colors">
          <BackArrow size={16} />
          {t('العودة للمنتجات', 'Retour aux produits')}
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            <div className="relative bg-white rounded-xl overflow-hidden border border-border/50 h-80 md:h-[420px]">
              <img
                src={images[activeImage]}
                alt={name}
                className="w-full h-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage(prev => prev === 0 ? images.length - 1 : prev - 1)}
                    className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow hover:bg-white transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setActiveImage(prev => prev === images.length - 1 ? 0 : prev + 1)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow hover:bg-white transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
              {product.badge && (
                <span className={`absolute top-3 ${isAr ? 'left-3' : 'right-3'} text-xs font-cairo font-medium px-3 py-1 rounded-full ${
                  product.badge === 'sale' ? 'bg-alert-red-tint text-red-800' :
                  product.badge === 'new' ? 'bg-navy-deep text-white' :
                  'bg-navy-tint text-navy-deep'
                }`}>
                  {isAr ? product.badge_text_ar : product.badge_text_fr}
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 mt-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                      i === activeImage ? 'border-navy-deep' : 'border-border/50 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div dir={isAr ? 'rtl' : 'ltr'}>
            <h1 className="font-cairo font-bold text-xl md:text-2xl text-ink-dark leading-snug mb-3">
              {name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map(star => (
                  <svg key={star} className={`w-4 h-4 ${star <= Math.round(product.rating) ? 'text-gold-bright' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-cairo text-ink-muted">({product.reviews} {t('تقييم', 'avis')})</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-cairo font-bold text-3xl text-navy-deep" dir="ltr">
                {product.price.toLocaleString()}
              </span>
              <span className="font-cairo font-semibold text-sm text-navy-deep">د.م</span>
              {product.old_price > product.price && (
                <>
                  <span className="font-cairo text-sm text-ink-light line-through" dir="ltr">
                    {product.old_price.toLocaleString()}
                  </span>
                  <span className="text-sm font-cairo font-bold text-alert-red bg-alert-red-tint px-2 py-0.5 rounded">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="font-cairo text-sm text-ink-mid leading-relaxed mb-6">
              {description}
            </p>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center border border-border rounded-md">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 text-ink-muted hover:text-ink-dark transition-colors">
                  <Minus size={16} />
                </button>
                <span className="px-4 font-cairo font-semibold text-sm">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2 text-ink-muted hover:text-ink-dark transition-colors">
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3 rounded-md font-cairo font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.97] ${
                  addedToCart
                    ? 'bg-cod-green text-white'
                    : 'bg-gold-bright text-navy-deep hover:bg-gold-core hover:text-white'
                }`}
              >
                <ShoppingCart size={18} />
                {addedToCart ? t('تمت الإضافة!', 'Ajouté !') : t('أضف للسلة', 'Ajouter au panier')}
              </button>
            </div>

            {/* Trust */}
            <div className="bg-cod-green-tint rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Truck size={18} className="text-cod-green-dark" />
                <span className="font-cairo text-sm text-cod-green-dark font-medium">
                  {t('الدفع عند الاستلام متاح', 'Paiement à la livraison disponible')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-cod-green-dark" />
                <span className="font-cairo text-sm text-cod-green-dark font-medium">
                  {t('ضمان الإرجاع خلال 7 أيام', 'Garantie retour 7 jours')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-cairo font-semibold text-xl text-ink-dark mb-6">
              {t('منتجات مشابهة', 'Produits similaires')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
