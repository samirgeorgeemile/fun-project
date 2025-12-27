
import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Heart, HandHelping, Eye, Lightbulb, ShieldCheck, Users, Zap, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

export const Home: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === Language.AR;

  return (
    <div className={`pt-16 ${isRtl ? 'rtl' : ''}`}>
      {/* Section 1: Hero */}
      <section className="relative min-h-[90vh] flex items-center px-6 md:px-24 bg-gradient-to-br from-[#0F5132] to-[#4DB6AC] overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        <div className="max-w-4xl z-10">
          <h1 className="text-white text-5xl md:text-7xl font-bold leading-[1.1] mb-8 animate-fade-in-up whitespace-pre-line">
            {t.hero.h1}
          </h1>
          <p className="text-[#F1F5F4] text-lg md:text-xl max-w-[520px] mb-12 animate-fade-in-up [animation-delay:150ms]">
            {t.hero.sub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up [animation-delay:300ms]">
            <Link to="/support" className="btn-primary text-center px-10 py-4 text-lg">
              {t.hero.ctaPrimary}
            </Link>
            <Link to="/news" className="btn-outline text-center px-10 py-4 text-lg">
              {t.hero.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Mission / Vision */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="animate-slide-in-left">
            <h5 className="text-accent uppercase tracking-[1px] font-bold mb-4">{t.mission.subtitle}</h5>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 whitespace-pre-line text-primary">
              {t.mission.h2}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              {t.mission.text}
            </p>
          </div>
          
          <div className="flex flex-col gap-6">
            <div className="bg-neutral p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow animate-fade-in-up">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <Globe size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">{t.mission.card1Title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t.mission.card1Text}
              </p>
            </div>

            <div className="bg-neutral p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow animate-fade-in-up [animation-delay:150ms]">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <Eye size={28} />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">{t.mission.card2Title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t.mission.card2Text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Impact Numbers */}
      <section className="py-24 px-6 bg-primary text-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h5 className="text-secondary uppercase tracking-[1px] font-bold mb-4">{t.impact.subtitle}</h5>
          <h2 className="text-3xl md:text-4xl font-heading font-bold">{t.impact.h2}</h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="animate-fade-in-up">
            <div className="text-secondary text-5xl md:text-6xl font-heading font-bold mb-2">{t.impact.item1}</div>
            <div className="text-[#E6F2EF] uppercase text-sm tracking-wider font-medium">{t.impact.label1}</div>
          </div>
          <div className="animate-fade-in-up [animation-delay:100ms]">
            <div className="text-secondary text-5xl md:text-6xl font-heading font-bold mb-2">{t.impact.item2}</div>
            <div className="text-[#E6F2EF] uppercase text-sm tracking-wider font-medium">{t.impact.label2}</div>
          </div>
          <div className="animate-fade-in-up [animation-delay:200ms]">
            <div className="text-secondary text-5xl md:text-6xl font-heading font-bold mb-2">{t.impact.item3}</div>
            <div className="text-[#E6F2EF] uppercase text-sm tracking-wider font-medium">{t.impact.label3}</div>
          </div>
          <div className="animate-fade-in-up [animation-delay:300ms]">
            <div className="text-secondary text-5xl md:text-6xl font-heading font-bold mb-2">{t.impact.item4}</div>
            <div className="text-[#E6F2EF] uppercase text-sm tracking-wider font-medium">{t.impact.label4}</div>
          </div>
        </div>
      </section>

      {/* Section 4: Projects / Causes */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h5 className="text-accent uppercase tracking-[1px] font-bold mb-4">{t.causes.subtitle}</h5>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark">{t.causes.h2}</h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { ...t.causes.card1, img: "https://picsum.photos/600/400?random=1", icon: <ShieldCheck /> },
            { ...t.causes.card2, img: "https://picsum.photos/600/400?random=2", icon: <Heart /> },
            { ...t.causes.card3, img: "https://picsum.photos/600/400?random=3", icon: <Lightbulb /> }
          ].map((cause, idx) => (
            <div key={idx} className="bg-neutral rounded-xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="h-48 overflow-hidden relative">
                <img src={cause.img} alt={cause.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-lg text-primary">
                  {cause.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-primary transition-colors">{cause.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{cause.text}</p>
                <Link to="/support" className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                  {isRtl ? 'تعرف على المزيد' : 'Learn More'} <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Support Us CTA (Emotional Full-width) */}
      <section className="py-32 px-6 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-[#1F7A63] opacity-85"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h5 className="text-secondary uppercase tracking-[2px] font-bold mb-6">{t.supportCTA.label}</h5>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 whitespace-pre-line leading-tight">
            {t.supportCTA.h2}
          </h2>
          <p className="text-[#E6F2EF] text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            {t.supportCTA.sub}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <Link to="/support" className="btn-primary px-12 py-5 text-xl shadow-xl">{t.supportCTA.primary}</Link>
            <Link to="/support" className="btn-outline px-12 py-5 text-xl">{t.supportCTA.secondary}</Link>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-80">
            <div className="flex items-center gap-2 text-white">
              <Zap size={20} className="text-secondary" />
              <span className="text-sm font-medium tracking-wide uppercase">{t.supportCTA.trust1}</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Users size={20} className="text-secondary" />
              <span className="text-sm font-medium tracking-wide uppercase">{t.supportCTA.trust2}</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Globe size={20} className="text-secondary" />
              <span className="text-sm font-medium tracking-wide uppercase">{t.supportCTA.trust3}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Latest News (Preview) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-heading font-bold text-dark">{isRtl ? 'آخر الأخبار والقصص' : 'Latest News & Stories'}</h2>
            <p className="text-gray-500 mt-2">{isRtl ? 'رؤى وتحديثات وقصص من الميدان' : 'Insights, updates, and stories from the field.'}</p>
          </div>
          <Link to="/news" className="btn-outline border-primary text-primary hover:bg-primary hover:text-white mt-6 md:mt-0">
            {isRtl ? 'عرض كل الأخبار' : 'View All News'}
          </Link>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="group cursor-pointer">
              <div className="h-64 rounded-xl overflow-hidden mb-6">
                <img src={`https://picsum.photos/600/400?random=${i+10}`} alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-secondary font-bold text-xs uppercase tracking-widest block mb-2">Advocacy</span>
              <h3 className="text-xl font-heading font-bold mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                {isRtl ? 'كيف نغير القوانين لحماية حقوق الإنسان' : 'Changing Policy: Our Approach to Legislative Human Rights Reform'}
              </h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-3">
                {isRtl ? 'لقد قمنا بتنظيم حملات مكثفة في المجتمعات المحلية لضمان وصول أصواتهم إلى صناع القرار...' : 'Our recent initiatives have sparked significant conversation at the international level regarding community-led legal aid...'}
              </p>
              <div className="text-primary font-bold text-sm">{isRtl ? 'اقرأ المزيد' : 'Read More →'}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
