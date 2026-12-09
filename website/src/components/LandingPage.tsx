import { Pizza, Star, Users, Calendar, MessageSquare, Download, ChefHat, Clock, Shield, Smartphone, ArrowLeft, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
}

export function LandingPage({ onGetStarted, onBlog }: LandingPageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // حفظ في localStorage
    const contacts = JSON.parse(localStorage.getItem('chef_contacts') || '[]');
    contacts.push({
      ...contactForm,
      date: new Date().toISOString()
    });
    localStorage.setItem('chef_contacts', JSON.stringify(contacts));
    setFormSubmitted(true);
    setContactForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Pizza className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Chef Cruche</h1>
                <p className="text-xs text-gray-600">chefcruche.shop</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-orange-600 transition-colors">الخدمات</button>
              <button onClick={() => scrollToSection('reviews')} className="text-gray-700 hover:text-orange-600 transition-colors">آراء العملاء</button>
              <button onClick={() => scrollToSection('download')} className="text-gray-700 hover:text-orange-600 transition-colors">التحميل</button>
              <button onClick={onBlog} className="text-gray-700 hover:text-orange-600 transition-colors">المدونة</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-orange-600 transition-colors">تواصل معنا</button>
            </nav>

            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              ابدأ الآن
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl blur-2xl opacity-50"></div>
                <div className="relative w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl">
                  <Pizza className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              طهاة محترفون<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">في خدمتك</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              احجز طاهٍ محترف لأي مناسبة - وجبات منزلية، حفلات خاصة، دروس طبخ، وأكثر
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl text-lg font-medium"
              >
                احجز طاهيك الآن
              </button>
              <button
                onClick={() => scrollToSection('download')}
                className="bg-white hover:bg-gray-50 text-orange-600 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl text-lg font-medium border-2 border-orange-200"
              >
                حمّل التطبيق
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { icon: Users, label: 'عميل سعيد', value: '500+' },
              { icon: ChefHat, label: 'طاهٍ محترف', value: '50+' },
              { icon: Calendar, label: 'حجز منجز', value: '2000+' },
              { icon: Star, label: 'تقييم', value: '4.9' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all">
                <stat.icon className="w-8 h-8 text-orange-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">خدماتنا المميزة</h2>
            <p className="text-lg text-gray-600">اختر الخدمة المناسبة لك</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'وجبات منزلية',
                desc: 'استمتع بوجبات شهية محضرة بحب في منزلك',
                icon: Pizza,
                price: 'من 150 ريال'
              },
              {
                title: 'حفلات خاصة',
                desc: 'اجعل مناسباتك الخاصة لا تُنسى مع طهاة محترفين',
                icon: Users,
                price: 'من 500 ريال'
              },
              {
                title: 'دروس طبخ',
                desc: 'تعلم أسرار الطبخ من أفضل الطهاة',
                icon: ChefHat,
                price: 'من 200 ريال'
              },
              {
                title: 'مناسبات كبيرة',
                desc: 'خدمة طعام احترافية للمناسبات والفعاليات الكبرى',
                icon: Calendar,
                price: 'من 2000 ريال'
              },
              {
                title: 'وجبات صحية',
                desc: 'وجبات صحية متوازنة مصممة خصيصاً لك',
                icon: Shield,
                price: 'من 180 ريال'
              },
              {
                title: 'استشارات غذائية',
                desc: 'احصل على نصائح غذائية من خبراء التغذية',
                icon: MessageSquare,
                price: 'من 100 ريال'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <div className="text-orange-600 font-bold text-lg">{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">ماذا يقول عملاؤنا</h2>
            <p className="text-lg text-gray-600">آراء حقيقية من عملاء سعداء</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'سارة أحمد',
                role: 'ربة منزل',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
                text: 'تجربة رائعة! الطاهي كان محترف جداً والطعام كان لذيذ. أنصح الجميع بتجربة Chef Cruche',
                rating: 5
              },
              {
                name: 'محمد خالد',
                role: 'صاحب شركة',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                text: 'استخدمنا الخدمة لحفل الشركة وكانت النتيجة مذهلة. الطعام والخدمة كانوا في القمة',
                rating: 5
              },
              {
                name: 'نورة السالم',
                role: 'معلمة',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
                text: 'دروس الطبخ كانت ممتعة جداً وتعلمت الكثير. أنصح بشدة لمن يريد تطوير مهاراته في المطبخ',
                rating: 5
              },
              {
                name: 'عبدالله محمد',
                role: 'مهندس',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
                text: 'خدمة ممتازة والتطبيق سهل الاستخدام. الحجز كان بسيط والطاهي وصل في الوقت المحدد',
                rating: 5
              },
              {
                name: 'ريم العمري',
                role: 'طبيبة',
                image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
                text: 'الوجبات الصحية المخصصة ساعدتني كثير في نظامي الغذائي. شكراً Chef Cruche',
                rating: 5
              },
              {
                name: 'فيصل الزهراني',
                role: 'رجل أعمال',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
                text: 'أفضل خدمة طهاة جربتها. الاحترافية والجودة في كل التفاصيل. خمس نجوم بجدارة',
                rating: 5
              }
            ].map((review, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <img src={review.image} alt={review.name} className="w-16 h-16 rounded-full object-cover shadow-lg" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{review.name}</h4>
                    <p className="text-sm text-gray-600">{review.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto text-center text-white">
          <Smartphone className="w-20 h-20 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">حمّل التطبيق الآن</h2>
          <p className="text-xl mb-8 opacity-90">متوفر قريباً على أجهزة iOS و Android</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 hover:scale-105">
              <Download className="w-6 h-6" />
              App Store
            </button>
            <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 hover:scale-105">
              <Download className="w-6 h-6" />
              Google Play
            </button>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">مزايا التطبيق</h3>
            <div className="grid md:grid-cols-2 gap-4 text-right">
              {[
                'حجز سريع وسهل',
                'تتبع الطلبات مباشرة',
                'دفع آمن ومرن',
                'تقييم الطهاة',
                'عروض حصرية',
                'دعم فني 24/7'
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-white" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">تواصل معنا</h2>
            <p className="text-lg text-gray-600">نحن هنا للإجابة على استفساراتك</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">معلومات التواصل</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">البريد الإلكتروني</h4>
                    <p className="text-gray-600">info@chefcruche.shop</p>
                    <p className="text-gray-600">support@chefcruche.shop</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">الهاتف</h4>
                    <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
                    <p className="text-gray-600" dir="ltr">+966 55 987 6543</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">العنوان</h4>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                    <p className="text-gray-600">حي الملقا، طريق الملك فهد</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">ساعات العمل</h4>
                    <p className="text-gray-600">السبت - الخميس: 9:00 ص - 10:00 م</p>
                    <p className="text-gray-600">الجمعة: 2:00 م - 10:00 م</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-bold text-gray-800 mb-4">تابعنا على</h4>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, color: 'hover:bg-blue-600' },
                    { icon: Twitter, color: 'hover:bg-sky-500' },
                    { icon: Instagram, color: 'hover:bg-pink-600' },
                    { icon: Linkedin, color: 'hover:bg-blue-700' }
                  ].map((social, index) => (
                    <button
                      key={index}
                      className={`w-12 h-12 bg-gray-200 ${social.color} rounded-xl flex items-center justify-center transition-all hover:text-white`}
                    >
                      <social.icon className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">أرسل لنا رسالة</h3>
              
              {formSubmitted && (
                <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 mb-6">
                  <p className="text-green-700 font-medium">✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً</p>
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none transition-all"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none transition-all"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رقم الجوال</label>
                  <input
                    type="tel"
                    required
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none transition-all"
                    placeholder="05xxxxxxxx"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
                  <textarea
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    rows={5}
                    className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none transition-all resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium"
                >
                  إرسال الرسالة
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Powered By Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-4">تطبيق محترف من تطوير</p>
          <a 
            href="https://hoskadev.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-2xl font-bold hover:text-orange-400 transition-colors group"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Hoska Dev</span>
            <ExternalLink className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="text-gray-400 mt-4">شريكك في التحول الرقمي</p>
          <button 
            onClick={onBlog}
            className="mt-6 text-orange-400 hover:text-orange-300 transition-colors underline"
          >
            اكتشف مقالاتنا التقنية
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Pizza className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">Chef Cruche</h3>
              </div>
              <p className="text-gray-400 text-sm">
                منصة رائدة لحجز الطهاة المحترفين في المملكة العربية السعودية
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-orange-400 transition-colors">الخدمات</button></li>
                <li><button onClick={() => scrollToSection('reviews')} className="hover:text-orange-400 transition-colors">آراء العملاء</button></li>
                <li><button onClick={onBlog} className="hover:text-orange-400 transition-colors">المدونة</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-orange-400 transition-colors">تواصل معنا</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>وجبات منزلية</li>
                <li>حفلات خاصة</li>
                <li>دروس طبخ</li>
                <li>مناسبات كبيرة</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">اتصل بنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>info@chefcruche.shop</li>
                <li dir="ltr">+966 50 123 4567</li>
                <li>الرياض، السعودية</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 Chef Cruche. جميع الحقوق محفوظة</p>
            <p className="mt-2">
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
        </div>
      </footer>
    </div>
  );
}
