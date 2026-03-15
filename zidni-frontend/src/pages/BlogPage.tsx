import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/language';
import { api } from '../lib/api';
import type { BlogPost } from '../lib/api';

const categoryLabels: Record<string, { ar: string; fr: string }> = {
  electronics: { ar: 'إلكترونيات', fr: 'Électronique' },
  guide: { ar: 'دليل', fr: 'Guide' },
  fashion: { ar: 'موضة', fr: 'Mode' },
  beauty: { ar: 'جمال', fr: 'Beauté' },
  home: { ar: 'منزل', fr: 'Maison' },
  health: { ar: 'صحة', fr: 'Santé' },
  sports: { ar: 'رياضة', fr: 'Sport' },
  baby: { ar: 'أطفال', fr: 'Bébé' },
};

export default function BlogPage() {
  const { t, isAr, lang } = useLang();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBlogPosts().then(p => { setPosts(p); setLoading(false); });
  }, []);

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-navy-deep py-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">
            {t('المدونة', 'Blog')}
          </h1>
          <p className="font-cairo text-white/60 text-sm">
            {t('نصائح، أخبار، وأحدث الاتجاهات في التسوق الإلكتروني', 'Conseils, actualités et dernières tendances du e-commerce')}
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-lg overflow-hidden border border-border/50">
                <div className="h-48 bg-gray-100 animate-skeleton-pulse" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-100 rounded animate-skeleton-pulse" />
                  <div className="h-4 bg-gray-100 rounded w-2/3 animate-skeleton-pulse" />
                  <div className="h-3 bg-gray-100 rounded animate-skeleton-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map(post => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group">
                <div className="bg-white border border-border/50 rounded-lg overflow-hidden hover:-translate-y-1 transition-transform duration-150">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={isAr ? post.title_ar : post.title_fr}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4" dir={isAr ? 'rtl' : 'ltr'}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-navy-tint text-navy-deep text-[10px] font-cairo font-medium px-2 py-0.5 rounded-full">
                        {categoryLabels[post.category]?.[lang] || post.category}
                      </span>
                      <span className="text-[10px] font-cairo text-ink-light">{post.date}</span>
                    </div>
                    <h3 className="font-cairo font-semibold text-sm text-ink-mid line-clamp-2 group-hover:text-navy-deep transition-colors mb-2">
                      {isAr ? post.title_ar : post.title_fr}
                    </h3>
                    <p className="font-cairo text-xs text-ink-muted line-clamp-2">
                      {isAr ? post.excerpt_ar : post.excerpt_fr}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-navy-tint rounded-full flex items-center justify-center">
                        <span className="text-[9px] font-cairo font-bold text-navy-deep">
                          {post.author.charAt(0)}
                        </span>
                      </div>
                      <span className="text-[11px] font-cairo text-ink-muted">{post.author}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
