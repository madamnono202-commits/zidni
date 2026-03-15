import { Link } from 'react-router-dom';
import { useLang } from '../lib/language';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-navy-deep text-white/75 pb-20 md:pb-0">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-12 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-white font-cairo font-bold text-xl">Zidni</span>
              <span className="text-gold-bright font-cairo font-bold text-xl">زيدني</span>
            </Link>
            <p className="text-sm font-cairo leading-relaxed text-white/60">
              {t(
                'متجرك الإلكتروني الموثوق في المغرب. آلاف المنتجات بأفضل الأسعار مع خدمة الدفع عند الاستلام.',
                'Votre boutique en ligne de confiance au Maroc. Des milliers de produits aux meilleurs prix avec paiement à la livraison.'
              )}
            </p>
          </div>

          {/* About Links */}
          <div>
            <h4 className="text-white font-cairo font-semibold text-sm mb-4">
              {t('عن زيدني', 'À propos')}
            </h4>
            <ul className="space-y-2">
              {[
                { label: t('من نحن', 'Qui sommes-nous'), path: '/about' },
                { label: t('سياسة الخصوصية', 'Politique de confidentialité'), path: '/privacy' },
                { label: t('شروط الاستخدام', 'Conditions d\'utilisation'), path: '/terms' },
                { label: t('اتصل بنا', 'Contactez-nous'), path: '/contact' },
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-xs font-cairo hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-cairo font-semibold text-sm mb-4">
              {t('الأقسام', 'Catégories')}
            </h4>
            <ul className="space-y-2">
              {[
                { label: t('إلكترونيات', 'Électronique'), cat: 'electronics' },
                { label: t('موضة', 'Mode'), cat: 'fashion' },
                { label: t('جمال', 'Beauté'), cat: 'beauty' },
                { label: t('منزل', 'Maison'), cat: 'home' },
                { label: t('رياضة', 'Sport'), cat: 'sports' },
              ].map((link, i) => (
                <li key={i}>
                  <Link to={`/products?category=${link.cat}`} className="text-xs font-cairo hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-cairo font-semibold text-sm mb-4">
              {t('خدمة العملاء', 'Service client')}
            </h4>
            <ul className="space-y-2">
              <li className="text-xs font-cairo">{t('واتساب', 'WhatsApp')}: <a href="https://wa.me/212600000000" className="hover:text-white transition-colors">+212 6XX-XXXXXX</a></li>
              <li className="text-xs font-cairo">{t('البريد: info@zidni.ma', 'Email: info@zidni.ma')}</li>
              <li className="text-xs font-cairo">{t('ساعات العمل: 9ص - 9م', 'Horaires: 9h - 21h')}</li>
            </ul>
            <div className="mt-4 flex gap-2">
              <span className="bg-cod-green-tint text-cod-green-dark text-[10px] font-cairo font-medium px-2.5 py-1 rounded-full">
                {t('دفع عند الاستلام', 'Paiement à la livraison')}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-[11px] font-cairo text-white/50">
            {t('جميع الحقوق محفوظة © 2026 زيدني', '© 2026 Zidni. Tous droits réservés.')}
          </p>
          <p className="text-[11px] font-cairo text-white/50">
            {t('دفع عند الاستلام · شحن لجميع مدن المغرب', 'Paiement à la livraison · Livraison dans toutes les villes du Maroc')}
          </p>
        </div>
      </div>
    </footer>
  );
}
