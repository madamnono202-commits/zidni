import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, Home, ShoppingBag, Tag, MessageCircle } from 'lucide-react';
import { useLang } from '../lib/language';
import { useCart } from '../lib/cart';

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const navLinks = [
    { path: '/', label: t('الرئيسية', 'Accueil') },
    { path: '/products', label: t('المنتجات', 'Produits') },
    { path: '/deals', label: t('العروض', 'Offres') },
    { path: '/blog', label: t('المدونة', 'Blog') },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Nav */}
      <nav className="bg-navy-deep sticky top-0 z-50">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="text-white font-cairo font-bold text-xl">Zidni</span>
              <span className="text-gold-bright font-cairo font-bold text-xl">زيدني</span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-cairo text-sm transition-colors duration-150 ${
                    isActive(link.path)
                      ? 'text-white border-b-2 border-gold-bright pb-1'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-white/75 hover:text-white transition-colors p-2"
              >
                <Search size={18} />
              </button>

              {/* Language Toggle */}
              <button
                onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
                className="bg-white/15 text-white rounded-md px-3 py-1 text-xs font-cairo font-medium hover:bg-white/25 transition-colors"
              >
                {lang === 'ar' ? 'FR' : 'AR'}
              </button>

              {/* Cart */}
              <Link
                to="/cart"
                className="bg-gold-bright text-navy-deep rounded-md px-3 py-1.5 font-cairo font-semibold text-sm flex items-center gap-1.5 hover:bg-gold-core hover:text-white transition-colors"
              >
                <ShoppingCart size={16} />
                <span>({totalItems})</span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-white p-2"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar (expandable) */}
        {searchOpen && (
          <div className="border-t border-white/10 px-6 py-3 animate-slide-up">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={t('ابحث عن منتج...', 'Rechercher un produit...')}
                className="flex-1 bg-white/10 text-white placeholder-white/50 rounded-md px-4 py-2 text-sm font-cairo focus:outline-none focus:bg-white/20 transition-colors"
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                autoFocus
              />
              <button
                type="submit"
                className="bg-gold-bright text-navy-deep px-4 py-2 rounded-md text-sm font-cairo font-semibold hover:bg-gold-core hover:text-white transition-colors"
              >
                {t('بحث', 'Rechercher')}
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 animate-slide-up">
            <div className="px-6 py-4 space-y-3">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block font-cairo text-sm py-2 ${
                    isActive(link.path) ? 'text-gold-bright' : 'text-white/75'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block font-cairo text-sm py-2 text-white/50"
              >
                {t('لوحة التحكم', 'Dashboard')}
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50">
        <div className="flex items-center justify-around py-2">
          {[
            { path: '/', icon: Home, label: t('الرئيسية', 'Accueil') },
            { path: '/products', icon: ShoppingBag, label: t('المنتجات', 'Produits') },
            { path: '/deals', icon: Tag, label: t('العروض', 'Offres') },
            { path: '/blog', icon: MessageCircle, label: t('المدونة', 'Blog') },
          ].map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 ${
                isActive(item.path) ? 'text-navy-deep' : 'text-ink-muted'
              }`}
            >
              <item.icon size={18} />
              <span className="text-[10px] font-cairo font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
