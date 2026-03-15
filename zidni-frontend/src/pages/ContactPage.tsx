import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useLang } from '../lib/language';

export default function ContactPage() {
  const { t, isAr } = useLang();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="animate-fade-in min-h-screen bg-surface">
      <div className="bg-navy-deep py-10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">
            {t('تواصل معنا', 'Contactez-nous')}
          </h1>
          <p className="font-cairo text-white/60 text-sm">
            {t('نحن هنا لمساعدتك', 'Nous sommes là pour vous aider')}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-10" dir={isAr ? 'rtl' : 'ltr'}>
        <Link to="/" className="inline-flex items-center gap-1.5 text-navy-light font-cairo text-sm mb-6 hover:text-navy-deep transition-colors">
          <BackArrow size={16} />
          {t('العودة للرئيسية', 'Retour à l\'accueil')}
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {[
            { icon: Phone, label: t('الهاتف', 'Téléphone'), value: '+212 6XX-XXXXXX', href: 'tel:+2126XXXXXXXX' },
            { icon: Mail, label: t('البريد الإلكتروني', 'Email'), value: 'info@zidni.ma', href: 'mailto:info@zidni.ma' },
            { icon: MessageCircle, label: t('واتساب', 'WhatsApp'), value: t('راسلنا على واتساب', 'Écrivez-nous sur WhatsApp'), href: 'https://wa.me/2126XXXXXXXX' },
            { icon: MapPin, label: t('العنوان', 'Adresse'), value: t('الدار البيضاء، المغرب', 'Casablanca, Maroc'), href: undefined },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-lg border border-border/50 p-5 flex gap-4 items-start">
              <div className="w-10 h-10 bg-navy-tint rounded-lg flex items-center justify-center flex-shrink-0">
                <item.icon size={18} className="text-navy-deep" />
              </div>
              <div>
                <h3 className="font-cairo font-semibold text-sm text-ink-dark">{item.label}</h3>
                {item.href ? (
                  <a href={item.href} className="font-cairo text-sm text-navy-light hover:text-navy-deep transition-colors mt-0.5 block" dir="ltr">
                    {item.value}
                  </a>
                ) : (
                  <p className="font-cairo text-sm text-ink-muted mt-0.5">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg border border-border/50 p-6 md:p-8">
          <h2 className="font-cairo font-bold text-lg text-ink-dark mb-4">
            {t('أوقات العمل', 'Horaires de travail')}
          </h2>
          <div className="space-y-3 font-cairo text-sm text-ink-mid">
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span>{t('الإثنين - الجمعة', 'Lundi - Vendredi')}</span>
              <span className="text-ink-dark font-medium">9:00 - 18:00</span>
            </div>
            <div className="flex justify-between border-b border-border/30 pb-2">
              <span>{t('السبت', 'Samedi')}</span>
              <span className="text-ink-dark font-medium">9:00 - 14:00</span>
            </div>
            <div className="flex justify-between">
              <span>{t('الأحد', 'Dimanche')}</span>
              <span className="text-red-500 font-medium">{t('مغلق', 'Fermé')}</span>
            </div>
          </div>
          <p className="font-cairo text-xs text-ink-muted mt-4">
            {t('خدمة الواتساب متاحة 7 أيام / 7', 'Le service WhatsApp est disponible 7j/7')}
          </p>
        </div>
      </div>
    </div>
  );
}
