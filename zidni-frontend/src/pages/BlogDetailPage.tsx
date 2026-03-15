import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, User } from 'lucide-react';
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

export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, isAr, lang } = useLang();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.getBlogPost(id).then(p => { setPost(p); setLoading(false); });
  }, [id]);

  if (loading || !post) {
    return (
      <div className="animate-fade-in min-h-screen bg-surface">
        <div className="max-w-3xl mx-auto px-6 py-10 space-y-4">
          <div className="h-8 bg-gray-100 rounded animate-skeleton-pulse w-3/4" />
          <div className="h-64 bg-gray-100 rounded-lg animate-skeleton-pulse" />
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-4 bg-gray-100 rounded animate-skeleton-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const title = isAr ? post.title_ar : post.title_fr;
  const content = isAr ? post.content_ar : post.content_fr;

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-6">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-navy-light font-cairo text-sm mb-6 hover:text-navy-deep transition-colors">
          <BackArrow size={16} />
          {t('العودة للمدونة', 'Retour au blog')}
        </Link>

        <article dir={isAr ? 'rtl' : 'ltr'}>
          {/* Header */}
          <div className="mb-6">
            <span className="bg-navy-tint text-navy-deep text-xs font-cairo font-medium px-3 py-1 rounded-full">
              {categoryLabels[post.category]?.[lang] || post.category}
            </span>
            <h1 className="font-cairo font-bold text-2xl md:text-3xl text-ink-dark mt-4 leading-snug">
              {title}
            </h1>
            <div className="flex items-center gap-4 mt-4 text-ink-muted">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <span className="font-cairo text-xs">{post.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <User size={14} />
                <span className="font-cairo text-xs">{post.author}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-xl overflow-hidden mb-8">
            <img src={post.image} alt={title} className="w-full h-64 md:h-80 object-cover" />
          </div>

          {/* Content */}
          <div className="bg-white rounded-lg border border-border/50 p-6 md:p-8">
            <div className="font-cairo text-sm text-ink-mid leading-loose whitespace-pre-line">
              {content}
            </div>
          </div>

          {/* Share / Back */}
          <div className="mt-8 flex justify-center">
            <Link
              to="/blog"
              className="bg-navy-deep text-white px-6 py-3 rounded-md font-cairo font-semibold text-sm hover:bg-navy-mid transition-colors"
            >
              {t('المزيد من المقالات', 'Plus d\'articles')}
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
