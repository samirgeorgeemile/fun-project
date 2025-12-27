
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Language } from '../types';

export const Footer: React.FC<{ language: Language }> = ({ language }) => {
  const isRtl = language === Language.AR;
  return (
    <footer className={`bg-primary text-gray-300 py-16 px-6 ${isRtl ? 'rtl' : ''}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-white font-heading text-2xl mb-6">Humanitarian Impact</h3>
          <p className="text-sm leading-relaxed max-w-xs">
            A global humanitarian organization dedicated to defending human rights and supporting vulnerable communities worldwide.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{isRtl ? 'روابط سريعة' : 'Quick Links'}</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="hover:text-secondary transition-colors">{isRtl ? 'الرئيسية' : 'Home'}</Link></li>
            <li><Link to="/support" className="hover:text-secondary transition-colors">{isRtl ? 'ادعمنا' : 'Support Us'}</Link></li>
            <li><Link to="/news" className="hover:text-secondary transition-colors">{isRtl ? 'الأخبار' : 'News'}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{isRtl ? 'اتصل بنا' : 'Contact Us'}</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3"><Mail size={16} /> info@humanitarian-org.example</li>
            <li className="flex items-center gap-3"><Phone size={16} /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-3"><MapPin size={16} /> 123 Humanity Blvd, Global City</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-8 text-center text-xs opacity-60">
        © 2025 Humanitarian Organization. All rights reserved.
      </div>
    </footer>
  );
};
