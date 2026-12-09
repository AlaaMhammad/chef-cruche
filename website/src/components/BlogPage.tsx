import { ArrowRight, Calendar, Clock, User, ExternalLink, Pizza, Search, Tag } from 'lucide-react';
import { useState } from 'react';

interface BlogPageProps {
  onBack: () => void;
  onArticle: (articleId: number) => void;
}

export function BlogPage({ onBack, onArticle }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const articles = [
    {
      id: 1,
      title: 'كيف غيرت Hoska Dev مستقبل تطبيقات الطهاة: رحلة تطوير Chef Cruche',
      excerpt: 'نستعرض رحلة تطوير تطبيق Chef Cruche وكيف ساهمت شركة Hoska Dev في تحويل فكرة بسيطة إلى منصة متكاملة تخدم آلاف المستخدمين...',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=400&fit=crop',
      author: 'فريق Hoska Dev',
      date: '15 يناير 2024',
      readTime: '8 دقائق',
      category: 'تطوير التطبيقات',
      tags: ['React', 'تطوير', 'تصميم UX']
    },
    {
      id: 2,
      title: 'من الفكرة إلى التطبيق: كيف تساعد Hoska Dev الشركات الناشئة في التحول الرقمي',
      excerpt: 'دليل شامل يوضح منهجية Hoska Dev في تحويل أفكار الشركات الناشئة إلى منتجات رقمية ناجحة تنافس في السوق...',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      author: 'مدير التقنية - Hoska Dev',
      date: '10 يناير 2024',
      readTime: '10 دقائق',
      category: 'ريادة الأعمال',
      tags: ['Startup', 'Digital Transformation', 'MVP']
    },
    {
      id: 3,
      title: 'أفضل الممارسات في تطوير تطبيقات الحجز: خبرة Hoska Dev في قطاع الخدمات',
      excerpt: 'تعرف على أحدث التقنيات والممارسات التي تستخدمها Hoska Dev لبناء تطبيقات حجز متطورة وموثوقة...',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=400&fit=crop',
      author: 'فريق هندسة البرمجيات - Hoska Dev',
      date: '5 يناير 2024',
      readTime: '12 دقيقة',
      category: 'تقنيات البرمجة',
      tags: ['Best Practices', 'Booking Systems', 'TypeScript']
    }
  ];

  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50" dir="rtl">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                <Pizza className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-800">مدونة Chef Cruche</h1>
                <p className="text-xs text-gray-600">بدعم من Hoska Dev</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            مدونة التقنية والابتكار
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            مقالات حصرية عن تطوير البرمجيات والتحول الرقمي من خبراء{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-orange-600 hover:text-orange-700 font-bold inline-flex items-center gap-1 transition-colors"
            >
              Hoska Dev
              <ExternalLink className="w-4 h-4" />
            </a>
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في المقالات..."
                className="w-full bg-white/80 backdrop-blur-sm rounded-2xl py-4 pr-12 pl-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none transition-all shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer"
                onClick={() => onArticle(article.id)}
              >
                <div className="grid md:grid-cols-5 gap-6">
                  <div className="md:col-span-2">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  
                  <div className="md:col-span-3 p-8">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                        {article.category}
                      </span>
                      {article.tags.map((tag, index) => (
                        <span key={index} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2 className="text-3xl font-bold text-gray-800 mb-4 hover:text-orange-600 transition-colors">
                      {article.title}
                    </h2>
                    
                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-6">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-orange-600" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-orange-600" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-orange-600" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    <button className="text-orange-600 hover:text-orange-700 font-bold flex items-center gap-2 group transition-colors">
                      اقرأ المزيد
                      <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-600 text-xl">لا توجد مقالات تطابق بحثك</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">هل لديك مشروع؟</h2>
          <p className="text-xl mb-8 opacity-90">
            تواصل مع Hoska Dev لتحويل فكرتك إلى واقع رقمي
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all inline-flex items-center justify-center gap-2 hover:scale-105"
            >
              زيارة موقع Hoska Dev
              <ExternalLink className="w-5 h-5" />
            </a>
            <button
              onClick={onBack}
              className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg border-2 border-white hover:bg-white/30 transition-all"
            >
              العودة للموقع
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-2">© 2024 Chef Cruche. جميع الحقوق محفوظة</p>
          <p className="text-sm text-gray-500">
            تطوير بواسطة{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 transition-colors font-medium"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
