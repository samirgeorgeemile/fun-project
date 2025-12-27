
import React from 'react';
import { Language } from '../types';

export const News: React.FC<{ language: Language }> = ({ language }) => {
  const isRtl = language === Language.AR;
  
  const posts = [
    {
      id: 1,
      title: isRtl ? 'تمكين المرأة في المجتمعات النائية' : 'Empowering Women in Remote Communities',
      category: 'Empowerment',
      date: 'Oct 12, 2024',
      image: 'https://picsum.photos/800/600?random=20'
    },
    {
      id: 2,
      title: isRtl ? 'تقرير سنوي: إنجازات المناصرة لعام 2024' : 'Annual Report: 2024 Advocacy Achievements',
      category: 'Report',
      date: 'Sep 28, 2024',
      image: 'https://picsum.photos/800/600?random=21'
    },
    {
      id: 3,
      title: isRtl ? 'مبادرة التعليم الجديدة في مخيمات اللاجئين' : 'New Education Initiative in Refugee Camps',
      category: 'Education',
      date: 'Aug 15, 2024',
      image: 'https://picsum.photos/800/600?random=22'
    },
    {
      id: 4,
      title: isRtl ? 'حماية التنوع الثقافي في المناطق المتأثرة بالنزاع' : 'Protecting Cultural Diversity in Conflict Zones',
      category: 'Culture',
      date: 'Jul 04, 2024',
      image: 'https://picsum.photos/800/600?random=23'
    },
    {
      id: 5,
      title: isRtl ? 'تكنولوجيا المعلومات من أجل الشفافية الإنسانية' : 'IT for Humanitarian Transparency',
      category: 'Innovation',
      date: 'Jun 22, 2024',
      image: 'https://picsum.photos/800/600?random=24'
    },
    {
      id: 6,
      title: isRtl ? 'توسيع نطاق المساعدات الغذائية لآلاف الأسر' : 'Expanding Food Aid to Thousands of Families',
      category: 'Humanitarian',
      date: 'May 10, 2024',
      image: 'https://picsum.photos/800/600?random=25'
    }
  ];

  return (
    <div className={`pt-32 pb-24 px-6 bg-neutral min-h-screen ${isRtl ? 'rtl' : ''}`}>
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-5xl font-heading font-bold text-primary mb-4">{isRtl ? 'الأخبار والقصص' : 'News & Stories'}</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">{isRtl ? 'ابق على اطلاع بآخر التحديثات من برامجنا الميدانية وحملات المناصرة العالمية.' : 'Stay up to date with the latest from our field programs and global advocacy efforts.'}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map(post => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col">
              <div className="h-64 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full">{post.category}</span>
                  <span className="text-xs text-gray-400 font-medium">{post.date}</span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-dark group-hover:text-primary transition-colors leading-tight mb-6 flex-grow">
                  {post.title}
                </h3>
                <button className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all self-start">
                  {isRtl ? 'اقرأ القصة كاملة' : 'Read Full Story'} <span className="text-xl">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="btn-outline border-primary text-primary px-10">
            {isRtl ? 'تحميل المزيد من المقالات' : 'Load More Articles'}
          </button>
        </div>
      </div>
    </div>
  );
};
