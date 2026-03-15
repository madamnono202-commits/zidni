import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { useLang } from '../lib/language';
import { api } from '../lib/api';
import type { Product, Category } from '../lib/api';
import ProductCard from '../components/ProductCard';

export default function ProductCatalogPage() {
  const { t, isAr } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    api.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params: { category?: string; search?: string } = {};
    if (activeCategory) params.category = activeCategory;
    if (searchQuery) params.search = searchQuery;
    api.getProducts(params).then(prods => {
      setProducts(prods);
      setLoading(false);
    });
  }, [activeCategory, searchQuery]);

  const setCategory = (cat: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (cat) {
      newParams.set('category', cat);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
  };

  const activeCatName = categories.find(c => c.id === activeCategory);

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-6">
          <h1 className="font-cairo font-bold text-2xl text-ink-dark">
            {searchQuery
              ? t(`نتائج البحث: "${searchQuery}"`, `Résultats: "${searchQuery}"`)
              : activeCatName
                ? isAr ? activeCatName.name_ar : activeCatName.name_fr
                : t('جميع المنتجات', 'Tous les produits')
            }
          </h1>
          <p className="font-cairo text-sm text-ink-muted mt-1">
            {loading ? '...' : t(`${products.length} منتج`, `${products.length} produits`)}
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-6">
        {/* Filter Bar */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="md:hidden flex-shrink-0 bg-white border border-border rounded-md px-3 py-2 font-cairo text-xs font-medium text-ink-mid flex items-center gap-1.5"
          >
            <SlidersHorizontal size={14} />
            {t('تصفية', 'Filtrer')}
          </button>

          <button
            onClick={() => setCategory('')}
            className={`flex-shrink-0 px-4 py-2 rounded-full font-cairo text-xs font-medium transition-colors ${
              !activeCategory
                ? 'bg-navy-deep text-white'
                : 'bg-white border border-border text-ink-mid hover:bg-navy-tint'
            }`}
          >
            {t('الكل', 'Tout')}
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full font-cairo text-xs font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'bg-navy-deep text-white'
                  : 'bg-white border border-border text-ink-mid hover:bg-navy-tint'
              }`}
            >
              {isAr ? cat.name_ar : cat.name_fr}
            </button>
          ))}

          {(activeCategory || searchQuery) && (
            <button
              onClick={() => setSearchParams({})}
              className="flex-shrink-0 flex items-center gap-1 text-alert-red text-xs font-cairo font-medium px-3 py-2"
            >
              <X size={12} />
              {t('مسح الفلتر', 'Effacer')}
            </button>
          )}
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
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
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-cairo text-ink-muted text-lg">
              {t('لا توجد منتجات', 'Aucun produit trouvé')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
