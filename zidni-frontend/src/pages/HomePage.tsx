import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Truck, Shield, Clock, Headphones, Smartphone, Shirt, Sparkles, Home, Heart, Baby, Dumbbell } from 'lucide-react';
import { useLang } from '../lib/language';
import { api } from '../lib/api';
import type { Product, Category, BlogPost } from '../lib/api';
import ProductCard from '../components/ProductCard';

const iconMap: Record<string, React.ElementType> = {
  Smartphone, Shirt, Sparkles, Home, Heart, Baby, Dumbbell,
};

export default function HomePage() {
  const { t, isAr } = useLang();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getProducts({ featured: true, limit: 8 }),
      api.getCategories(),
      api.getBlogPosts(),
    ]).then(([prods, cats, blogs]) => {
      setProducts(prods);
      setCategories(cats);
      setBlogPosts(blogs.slice(0, 3));
      setLoading(false);
    });
  }, []);

  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-navy-deep relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(245,158,11,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(43,91,173,0.3) 0%, transparent 50%)' }} />
        </div>
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-16 md:py-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-cairo font-bold text-3xl md:text-5xl text-white leading-tight mb-4">
              {t('كل ما تحتاجه في مكان واحد', 'Tout ce dont vous avez besoin en un seul endroit')}
            </h1>
            <p className="font-cairo text-white/70 text-base md:text-lg mb-8 leading-relaxed">
              {t(
                'آلاف المنتجات · دفع عند الاستلام · توصيل سريع لجميع مدن المغرب',
                'Des milliers de produits · Paiement à la livraison · Livraison rapide dans tout le Maroc'
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
              <Link
                to="/products"
                className="bg-gold-bright text-navy-deep px-8 py-3 rounded-md font-cairo font-bold text-sm hover:bg-gold-core hover:text-white transition-colors active:scale-[0.97]"
              >
                {t('تسوق الآن', 'Acheter maintenant')}
              </Link>
              <Link
                to="/deals"
                className="border border-white/30 text-white px-8 py-3 rounded-md font-cairo font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                {t('اكتشف العروض', 'Découvrir les offres')}
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { icon: Truck, text: t('دفع عند الاستلام', 'Paiement à la livraison') },
                { icon: Shield, text: t('ضمان الجودة', 'Garantie qualité') },
                { icon: Clock, text: t('توصيل سريع', 'Livraison rapide') },
                { icon: Headphones, text: t('خدمة 7/7', 'Service 7/7') },
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5">
                  <badge.icon size={14} className="text-gold-bright" />
                  <span className="text-white/80 text-[11px] font-cairo font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <h2 className="font-cairo font-semibold text-xl md:text-2xl text-ink-dark mb-6">
            {t('تسوق حسب الفئة', 'Acheter par catégorie')}
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map(cat => {
              const IconComp = iconMap[cat.icon] || Smartphone;
              return (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="flex-shrink-0 bg-surface hover:bg-navy-tint border border-border-light rounded-lg p-4 min-w-[120px] flex flex-col items-center gap-2 transition-colors group"
                >
                  <div className="w-12 h-12 bg-navy-tint rounded-full flex items-center justify-center group-hover:bg-navy-deep transition-colors">
                    <IconComp size={20} className="text-navy-deep group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-cairo font-medium text-xs text-ink-mid text-center">
                    {isAr ? cat.name_ar : cat.name_fr}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-10 md:py-14 bg-surface">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-cairo font-semibold text-xl md:text-2xl text-ink-dark">
              {t('منتجات مميزة', 'Produits vedettes')}
            </h2>
            <Link
              to="/products"
              className="flex items-center gap-1 text-navy-light text-sm font-cairo font-medium hover:text-navy-deep transition-colors"
            >
              {t('عرض الكل', 'Voir tout')}
              <ArrowIcon size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white rounded-lg overflow-hidden border border-border/50">
                  <div className="h-44 bg-gray-100 animate-skeleton-pulse" />
                  <div className="p-3 space-y-2">
                    <div className="h-4 bg-gray-100 rounded animate-skeleton-pulse" />
                    <div className="h-4 bg-gray-100 rounded w-2/3 animate-skeleton-pulse" />
                    <div className="h-8 bg-gray-100 rounded animate-skeleton-pulse mt-2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-navy-deep py-10 md:py-14">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-cairo font-bold text-2xl md:text-3xl text-white mb-3">
            {t('كود الخصم', 'Code promo')}
          </h2>
          <p className="font-cairo text-white/70 text-sm mb-6">
            {t('استخدم كود الخصم واحصل على 30% تخفيض على جميع المنتجات', 'Utilisez le code promo et obtenez 30% de réduction sur tous les produits')}
          </p>
          <div className="inline-flex items-center bg-gold-tint border-2 border-gold-bright rounded-lg px-6 py-3 gap-4">
            <span className="font-mono font-bold text-xl text-gold-dark tracking-widest">ZIDNI30</span>
            <button
              onClick={() => navigator.clipboard.writeText('ZIDNI30')}
              className="bg-gold-core text-white px-4 py-1.5 rounded-md font-cairo font-semibold text-sm hover:bg-gold-dark transition-colors"
            >
              {t('نسخ الكود', 'Copier')}
            </button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      {blogPosts.length > 0 && (
        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-cairo font-semibold text-xl md:text-2xl text-ink-dark">
                {t('آخر المقالات', 'Derniers articles')}
              </h2>
              <Link
                to="/blog"
                className="flex items-center gap-1 text-navy-light text-sm font-cairo font-medium hover:text-navy-deep transition-colors"
              >
                {t('عرض الكل', 'Voir tout')}
                <ArrowIcon size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map(post => (
                <Link key={post.id} to={`/blog/${post.id}`} className="group">
                  <div className="bg-white border border-border/50 rounded-lg overflow-hidden hover:-translate-y-1 transition-transform duration-150">
                    <div className="h-48 overflow-hidden">
                      <img src={post.image} alt={isAr ? post.title_ar : post.title_fr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    </div>
                    <div className="p-4" dir={isAr ? 'rtl' : 'ltr'}>
                      <span className="text-[10px] font-cairo text-ink-light">{post.date} · {post.author}</span>
                      <h3 className="font-cairo font-semibold text-sm text-ink-mid mt-1 line-clamp-2 group-hover:text-navy-deep transition-colors">
                        {isAr ? post.title_ar : post.title_fr}
                      </h3>
                      <p className="font-cairo text-xs text-ink-muted mt-2 line-clamp-2">
                        {isAr ? post.excerpt_ar : post.excerpt_fr}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* COD Trust Banner */}
      <section className="bg-cod-green-tint py-8">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
            <div className="w-12 h-12 bg-cod-green rounded-full flex items-center justify-center">
              <Truck size={22} className="text-white" />
            </div>
            <div>
              <h3 className="font-cairo font-bold text-lg text-cod-green-dark">
                {t('الدفع عند الاستلام', 'Paiement à la livraison')}
              </h3>
              <p className="font-cairo text-sm text-cod-green-dark/70">
                {t(
                  'ادفع فقط عند استلام طلبك · لا حاجة لبطاقة بنكية · آمن 100%',
                  'Payez uniquement à la réception · Pas besoin de carte bancaire · 100% sécurisé'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
