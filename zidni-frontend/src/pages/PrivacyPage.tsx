import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang } from '../lib/language';

export default function PrivacyPage() {
  const { t, isAr } = useLang();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="bg-navy-deep py-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">
            {t('سياسة الخصوصية', 'Politique de confidentialité')}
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
              {t('حماية بياناتك', 'Protection de vos données')}
            </h2>
            <p className="font-cairo text-sm text-ink-mid leading-loose">
              {t(
                'في زيدني، نلتزم بحماية خصوصيتك وفقاً للقانون المغربي 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي.',
                'Chez Zidni, nous nous engageons à protéger votre vie privée conformément à la loi marocaine 09-08 relative à la protection des personnes physiques à l\'égard du traitement des données à caractère personnel.'
              )}
            </p>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('البيانات التي نجمعها', 'Données que nous collectons')}
            </h3>
            <p className="font-cairo text-sm text-ink-mid leading-loose">
              {t(
                'نجمع فقط البيانات الضرورية لمعالجة طلبك: الاسم الكامل، رقم الهاتف، والعنوان. لا نطلب إنشاء حساب أو تسجيل دخول. التصفح مجهول بالكامل.',
                'Nous ne collectons que les données nécessaires au traitement de votre commande : nom complet, numéro de téléphone et adresse. Aucune création de compte ou connexion n\'est requise. La navigation est entièrement anonyme.'
              )}
            </p>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('كيف نستخدم بياناتك', 'Comment nous utilisons vos données')}
            </h3>
            <ul className="space-y-2 font-cairo text-sm text-ink-mid leading-loose">
              <li>• {t('معالجة وتوصيل طلبك', 'Traitement et livraison de votre commande')}</li>
              <li>• {t('التواصل معك بخصوص حالة الطلب', 'Communication concernant le statut de la commande')}</li>
              <li>• {t('لا نستخدم بياناتك لأغراض تسويقية', 'Nous n\'utilisons pas vos données à des fins marketing')}</li>
              <li>• {t('لا نشارك بياناتك مع أطراف ثالثة', 'Nous ne partageons pas vos données avec des tiers')}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('التحليلات', 'Analytiques')}
            </h3>
            <p className="font-cairo text-sm text-ink-mid leading-loose">
              {t(
                'نستخدم Google Analytics و Microsoft Clarity لتحسين تجربة التصفح. هذه الأدوات لا تجمع بيانات شخصية محددة للهوية.',
                'Nous utilisons Google Analytics et Microsoft Clarity pour améliorer l\'expérience de navigation. Ces outils ne collectent pas de données personnelles identifiables.'
              )}
            </p>
          </div>

          <div>
            <h3 className="font-cairo font-semibold text-base text-ink-dark mb-2">
              {t('حقوقك', 'Vos droits')}
            </h3>
            <p className="font-cairo text-sm text-ink-mid leading-loose">
              {t(
                'لديك الحق في الوصول إلى بياناتك وتعديلها وحذفها. للتواصل معنا بخصوص بياناتك الشخصية، راسلنا عبر البريد الإلكتروني أو الواتساب.',
                'Vous avez le droit d\'accéder, de modifier et de supprimer vos données. Pour nous contacter concernant vos données personnelles, envoyez-nous un email ou un message WhatsApp.'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
