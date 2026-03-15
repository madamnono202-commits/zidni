import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Shield, Truck, Headphones, Star } from 'lucide-react';
import { useLang } from '../lib/language';

export default function AboutPage() {
  const { t, isAr } = useLang();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="bg-navy-deep py-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">
            {t('من نحن', 'Qui sommes-nous')}
          </h1>
          <p className="font-cairo text-white/60 text-sm">
            {t('تعرف على زيدني — متجرك الإلكتروني الموثوق في المغرب', 'Découvrez Zidni — votre boutique en ligne de confiance au Maroc')}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-10" dir={isAr ? 'rtl' : 'ltr'}>
        <Link to="/" className="inline-flex items-center gap-1.5 text-navy-light font-cairo text-sm mb-6 hover:text-navy-deep transition-colors">
          <BackArrow size={16} />
          {t('العودة للرئيسية', 'Retour à l\'accueil')}
        </Link>

        <div className="bg-white rounded-lg border border-border/50 p-6 md:p-8 space-y-6">
          <div>
            <h2 className="font-cairo font-bold text-xl text-ink-dark mb-3">
              {t('زيدني — كل ما تحتاجه في مكان واحد', 'Zidni — Tout ce dont vous avez besoin en un seul endroit')}
            </h2>
            <p className="font-cairo text-sm text-ink-mid leading-loose">
              {t(
                'زيدني هو متجر إلكتروني مغربي يقدم آلاف المنتجات بأفضل الأسعار مع خدمة الدفع عند الاستلام في جميع مدن المغرب. نسعى لتوفير تجربة تسوق ممتازة وآمنة لكل المغاربة.',
                'Zidni est une boutique en ligne marocaine offrant des milliers de produits aux meilleurs prix avec paiement à la livraison dans toutes les villes du Maroc. Nous nous efforçons d\'offrir une expérience d\'achat excellente et sécurisée pour tous les Marocains.'
              )}
            </p>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-lg text-ink-dark mb-3">
              {t('لماذا زيدني؟', 'Pourquoi Zidni ?')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: Truck, title: t('الدفع عند الاستلام', 'Paiement à la livraison'), desc: t('ادفع فقط عند استلام طلبك. لا حاجة لبطاقة بنكية.', 'Payez uniquement à la réception. Pas besoin de carte bancaire.') },
                { icon: Shield, title: t('ضمان الجودة', 'Garantie qualité'), desc: t('جميع منتجاتنا مضمونة الجودة مع إمكانية الإرجاع.', 'Tous nos produits sont garantis avec possibilité de retour.') },
                { icon: Headphones, title: t('خدمة عملاء 7/7', 'Service client 7/7'), desc: t('فريق دعم متاح كل يوم لمساعدتك.', 'Équipe de support disponible chaque jour pour vous aider.') },
                { icon: Star, title: t('أفضل الأسعار', 'Meilleurs prix'), desc: t('نقدم أفضل الأسعار مع عروض وخصومات مستمرة.', 'Nous offrons les meilleurs prix avec des promotions continues.') },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 p-3 bg-surface rounded-lg">
                  <div className="w-10 h-10 bg-navy-tint rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-navy-deep" />
                  </div>
                  <div>
                    <h4 className="font-cairo font-semibold text-sm text-ink-dark">{item.title}</h4>
                    <p className="font-cairo text-xs text-ink-muted mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-lg text-ink-dark mb-3">
              {t('مهمتنا', 'Notre mission')}
            </h3>
            <p className="font-cairo text-sm text-ink-mid leading-loose">
              {t(
                'نسعى لجعل التسوق الإلكتروني متاحاً وسهلاً لكل المغاربة، بتوفير منتجات متنوعة بأسعار منافسة مع خدمة توصيل سريعة وآمنة لجميع مدن المملكة.',
                'Nous nous efforçons de rendre le commerce en ligne accessible et facile pour tous les Marocains, en proposant des produits variés à des prix compétitifs avec une livraison rapide et sécurisée dans toutes les villes du Royaume.'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
