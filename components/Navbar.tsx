
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface NavbarProps {
  language: Language;
  setLanguage: (l: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ language, setLanguage }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const t = TRANSLATIONS[language].nav;
  const isRtl = language === Language.AR;

  const toggleLanguage = () => {
    setLanguage(language === Language.EN ? Language.AR : Language.EN);
  };

  const NavLinks = () => (
    <>
      <Link to="/" className={`hover:text-secondary transition-colors font-medium ${location.pathname === '/' ? 'text-secondary' : ''}`}>{t.home}</Link>
      <Link to="/support" className={`hover:text-secondary transition-colors font-medium ${location.pathname === '/support' ? 'text-secondary' : ''}`}>{t.support}</Link>
      <Link to="/news" className={`hover:text-secondary transition-colors font-medium ${location.pathname === '/news' ? 'text-secondary' : ''}`}>{t.news}</Link>
      <button onClick={toggleLanguage} className="flex items-center gap-2 text-accent hover:text-secondary transition-colors font-bold uppercase tracking-wider">
        <Globe size={18} />
        {t.language}
      </button>
    </>
  );

  return (
    <nav className={`fixed w-full z-50 bg-white shadow-sm py-4 px-6 ${isRtl ? 'rtl font-body' : ''}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-heading text-2xl font-bold">H</span>
          </div>
          <span className="font-heading text-xl font-bold text-primary tracking-tight hidden sm:block">Humanitarian Impact</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavLinks />
          <Link to="/support" className="btn-primary py-2 px-6">
            {t.support}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 flex flex-col p-6 gap-4 shadow-xl animate-fade-in-down">
          <NavLinks />
        </div>
      )}
    </nav>
  );
};
