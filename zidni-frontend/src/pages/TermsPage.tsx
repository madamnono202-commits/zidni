import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang } from '../lib/language';

export default function TermsPage() {
  const { t, isAr } = useLang();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="bg-navy-deep py-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">
            {t('شروط الاستخدام', 'Conditions d\'utilisation')}
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-10" dir={isAr ? 'rtl' : 'ltr'}>
        <Link to="/" className="inline-flex items-center gap-1.5 text-navy-light font-cairo text-sm mb-6 hover:text-navy-deep transition-colors">
          <BackArrow size={16} />
          {t('العودة للرئيسية', 'Retour à l\'accueil')}
        </Link>

        <div className="bg-white rounded-lg border border-border/50 p-6 md:p-8 space-y-6">
          <div>
            <h2 className="font-cairo font-bold text-lg text-ink-dark mb-3">
              {t('الشروط العامة', 'Conditions générales')}
            </h2>
            <p className="font-cairo text-sm text-ink-mid leading-loose">
              {t(
                'باستخدامك لموقع زيدني، فإنك توافق على هذه الشروط والأحكام. يرجى قراءتها بعناية قبل إجراء أي عملية شراء.',
                'En utilisant le site Zidni, vous acceptez ces termes et conditions. Veuillez les lire attentivement avant tout achat.'
              )}
            </p>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('الطلبات والدفع', 'Commandes et paiement')}
            </h3>
            <ul className="space-y-2 font-cairo text-sm text-ink-mid leading-loose">
              <li>• {t('جميع الأسعار معروضة بالدرهم المغربي وتشمل الضرائب', 'Tous les prix sont affichés en dirhams marocains et incluent les taxes')}</li>
              <li>• {t('الدفع يتم حصرياً عند الاستلام (COD)', 'Le paiement se fait exclusivement à la livraison (COD)')}</li>
              <li>• {t('يحق للعميل فحص المنتج قبل الدفع', 'Le client a le droit d\'inspecter le produit avant le paiement')}</li>
              <li>• {t('سيتم التواصل معك لتأكيد الطلب قبل الشحن', 'Nous vous contacterons pour confirmer la commande avant l\'expédition')}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('التوصيل', 'Livraison')}
            </h3>
            <ul className="space-y-2 font-cairo text-sm text-ink-mid leading-loose">
              <li>• {t('التوصيل متاح لجميع مدن المغرب', 'Livraison disponible dans toutes les villes du Maroc')}</li>
              <li>• {t('مدة التوصيل: 2-5 أيام عمل حسب المدينة', 'Délai de livraison : 2-5 jours ouvrables selon la ville')}</li>
              <li>• {t('التوصيل مجاني على جميع الطلبات', 'Livraison gratuite sur toutes les commandes')}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('الإرجاع والاستبدال', 'Retours et échanges')}
            </h3>
            <ul className="space-y-2 font-cairo text-sm text-ink-mid leading-loose">
              <li>• {t('يمكنك إرجاع المنتج خلال 7 أيام من الاستلام', 'Vous pouvez retourner le produit dans les 7 jours suivant la réception')}</li>
              <li>• {t('المنتج يجب أن يكون في حالته الأصلية مع جميع الملحقات', 'Le produit doit être dans son état d\'origine avec tous les accessoires')}</li>
              <li>• {t('للإرجاع، تواصل معنا عبر الواتساب أو البريد الإلكتروني', 'Pour un retour, contactez-nous via WhatsApp ou email')}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('أكواد الخصم', 'Codes promo')}
            </h3>
            <ul className="space-y-2 font-cairo text-sm text-ink-mid leading-loose">
              <li>• {t('أكواد الخصم لها تاريخ صلاحية محدد', 'Les codes promo ont une date d\'expiration définie')}</li>
              <li>• {t('لا يمكن الجمع بين أكواد خصم متعددة في طلب واحد', 'Les codes promo ne sont pas cumulables sur une même commande')}</li>
              <li>• {t('بعض الأكواد تتطلب حداً أدنى للطلب', 'Certains codes nécessitent un montant minimum de commande')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
