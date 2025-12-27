
import React from 'react';
import { ShieldCheck, Heart, HandHelping, Users, Star, ArrowRight } from 'lucide-react';
import { Language } from '../types';

export const Support: React.FC<{ language: Language }> = ({ language }) => {
  const isRtl = language === Language.AR;
  
  return (
    <div className={`pt-16 ${isRtl ? 'rtl' : ''}`}>
      {/* Hero */}
      <section className="relative py-32 px-6 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&random=99')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
            {isRtl ? 'ادعم التغيير. مكن المجتمعات.' : 'Support Change. Empower Communities.'}
          </h1>
          <p className="text-[#E6F2EF] text-lg md:text-xl max-w-2xl mx-auto mb-10">
            {isRtl ? 'يساعد دعمك في حماية حقوق الإنسان، والارتقاء بالمجتمعات، وخلق تأثير دائم حيث تشتد الحاجة إليه.' : 'Your support helps protect human rights, uplift communities, and create lasting impact where it matters most.'}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="btn-primary text-xl px-12">{isRtl ? 'ادعم مهمتنا' : 'Support Our Mission'}</button>
            <button className="btn-outline text-xl px-12">{isRtl ? 'كيف يعمل دعمك' : 'How Your Support Works'}</button>
          </div>
        </div>
      </section>

      {/* Why Support Us */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-16">
          <div className="order-2 md:order-1 h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/800/1000?random=5" alt="People" className="w-full h-full object-cover" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-heading font-bold text-primary mb-8">{isRtl ? 'لماذا يهم دعمك' : 'Why Your Support Matters'}</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent">
                  <ShieldCheck />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">{isRtl ? 'مبادرات شفافة' : 'Transparent Initiatives'}</h4>
                  <p className="text-gray-600">{isRtl ? 'نحن نضمن وصول كل قرش إلى الميدان مباشرة.' : 'We ensure every contribution directly reaches the communities we serve with full accountability.'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent">
                  <Users />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">{isRtl ? 'برامج يقودها المجتمع' : 'Community-Driven Programs'}</h4>
                  <p className="text-gray-600">{isRtl ? 'نعمل جنباً إلى جنب مع القادة المحليين لخلق حلول مستدامة.' : 'Our solutions are built by the community, for the community, ensuring long-term resilience.'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent">
                  <Star />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">{isRtl ? 'تأثير اجتماعي ملموس' : 'Measurable Social Impact'}</h4>
                  <p className="text-gray-600">{isRtl ? 'نحن نقيس نجاحنا بحياة الناس الذين تحسنت ظروفهم.' : 'We track our success through the positive change in the lives of the individuals we support.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Helps Steps */}
      <section className="py-24 px-6 bg-neutral">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">{isRtl ? 'كيف يساعد دعمك' : 'How Your Support Helps'}</h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: isRtl ? 'حماية الحقوق' : 'Protect Rights', 
              text: isRtl ? 'المساعدة القانونية والمناصرة والتوعية.' : 'Legal aid, advocacy, and awareness campaigns for the vulnerable.',
              icon: <ShieldCheck /> 
            },
            { 
              title: isRtl ? 'دعم المجتمعات' : 'Support Communities', 
              text: isRtl ? 'الغذاء والتعليم والبرامج المحلية.' : 'Emergency food assistance, education resources, and infrastructure.',
              icon: <Heart /> 
            },
            { 
              title: isRtl ? 'بناء المستقبل' : 'Build the Future', 
              text: isRtl ? 'التنمية والتدريب على المدى الطويل.' : 'Long-term vocational training and economic development projects.',
              icon: <HandHelping /> 
            }
          ].map((card, idx) => (
            <div 
              key={idx} 
              className="bg-white p-10 rounded-xl text-center shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:scale-105 transition-all duration-300 border border-gray-100 cursor-default"
            >
              <div className="inline-flex w-16 h-16 bg-primary text-secondary rounded-full items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">{card.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-6">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8 flex justify-center text-secondary">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={24} />)}
          </div>
          <blockquote className="text-3xl md:text-4xl font-heading italic text-primary leading-tight mb-8">
            "{isRtl ? 'يمنح دعمكم الأمل للمجتمعات التي هي في أمس الحاجة إليه.' : 'Your support gives hope to communities that need it most. It is more than just aid; it is a lifeline.'}"
          </blockquote>
          <div className="font-bold text-lg text-dark">— {isRtl ? 'منسق البرنامج' : 'Program Coordinator'}</div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-primary text-center">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8">
          {isRtl ? 'كل مساهمة تحدث فرقاً' : 'Every Contribution Makes a Difference'}
        </h2>
        <button className="btn-primary text-2xl px-16 py-6 shadow-2xl">
          {isRtl ? 'انضم إلينا في إحداث التغيير' : 'Join Us in Making Change'}
        </button>
      </section>
    </div>
  );
};
