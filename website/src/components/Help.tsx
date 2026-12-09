import { ChevronRight, Phone, MessageCircle, Mail, Globe, Clock, HelpCircle, Info, ChefHat, Shield } from 'lucide-react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const faqs = [
    {
      q: 'كيف أحجز طاهي؟',
      a: 'يمكنك حجز طاهي من خلال الضغط على زر "حجز طاهي" في الشريط السفلي، ثم اختيار نوع الخدمة (وجبات منزلية، حفلات خاصة، دروس طبخ، مناسبات كبيرة، أو وجبات صحية) وملء عدد الأشخاص والتاريخ والعنوان.'
    },
    {
      q: 'ما هي أنواع الخدمات المتوفرة؟',
      a: 'نوفر 5 أنواع من الخدمات: وجبات منزلية (طعام فاخر في منزلك)، حفلات خاصة (بوفيه للمناسبات)، دروس طبخ (تعلم من الطهاة)، مناسبات كبيرة (حفلات زفاف وكبرى)، ووجبات صحية (نظام غذائي متوازن).'
    },
    {
      q: 'هل يمكنني إلغاء الحجز؟',
      a: 'نعم، يمكنك إلغاء الحجز قبل 48 ساعة من موعد الخدمة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.'
    },
    {
      q: 'ما هي طرق الدفع المتاحة؟',
      a: 'حالياً نوفر الدفع النقدي عند بدء الخدمة. السعر النهائي يشمل جميع المكونات والخدمات وضريبة القيمة المضافة 15%.'
    },
    {
      q: 'كم تستغرق الخدمة؟',
      a: 'مدة الخدمة تختلف حسب النوع: وجبات منزلية ودروس طبخ (2-3 ساعات)، حفلات خاصة (4-5 ساعات)، مناسبات كبيرة (6-8 ساعات)، ووجبات صحية (2 ساعة). سيتم إبلاغك بالمدة المحددة عند الحجز.'
    },
    {
      q: 'هل السعر يشمل المكونات؟',
      a: 'نعم، جميع أسعارنا تشمل خدمة الطاهي والمكونات الطازجة والتنظيف بعد الانتهاء. كما نوفر جميع الأدوات والمعدات اللازمة.'
    },
    {
      q: 'هل يمكنني طلب قائمة طعام خاصة؟',
      a: 'نعم، يمكنك تحديد تفضيلاتك الغذائية وأي حساسية غذائية. طهاتنا سيعملون معك لإعداد قائمة مخصصة تناسب احتياجاتك وتفضيلاتك.'
    },
    {
      q: 'هل الطهاة معتمدون؟',
      a: 'نعم، جميع طهاتنا معتمدون ولديهم شهادات طبخ احترافية وشهادات صحية سارية. كما أنهم مؤمنون ضد الحوادث ولديهم خبرة واسعة في المطابخ العالمية.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-b-3xl shadow-xl mb-6">
        <button
          onClick={onBack}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white font-medium mb-1">المساعدة والدعم</h2>
            <p className="text-orange-100 text-sm">نحن هنا لمساعدتك</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Contact Cards */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-medium">هل تحتاج مساعدة؟</h3>
              <p className="text-sm text-orange-100">نحن متاحون على مدار الساعة</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <a 
              href="tel:+966555789456" 
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center gap-2 transition-all hover:scale-105"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-white font-medium">اتصل بنا</span>
            </a>
            <a 
              href="https://wa.me/966555789456" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center gap-2 transition-all hover:scale-105"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-white font-medium">واتساب</span>
            </a>
          </div>
        </div>

        {/* Demo Account Info */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Info className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-gray-800 font-medium">الحساب التجريبي</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">يمكنك تجربة التطبيق باستخدام الحساب التجريبي:</p>
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-600" />
              <p className="text-sm text-gray-700"><strong>البريد:</strong> demo@chefcruche.shop</p>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-600" />
              <p className="text-sm text-gray-700"><strong>كلمة المرور:</strong> 123456</p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="text-gray-800 font-medium">الأسئلة الشائعة</h3>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details key={index} className="group">
                <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                  <span className="flex-1">{faq.q}</span>
                  <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="mt-2 p-4 bg-white/60 rounded-xl">
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-gray-800 font-medium">معلومات التواصل</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">البريد الإلكتروني</p>
                <p className="text-sm text-gray-800 font-medium">support@chefcruche.shop</p>
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">رقم الجوال</p>
                <p className="text-sm text-gray-800 font-medium">+966 555 789 456</p>
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">الموقع الإلكتروني</p>
                <a 
                  href="http://chefcruche.shop" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium hover:underline"
                >
                  chefcruche.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800 font-medium">ساعات العمل</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">السبت - الخميس</span>
              <span className="text-sm text-gray-800 font-medium">8:00 ص - 10:00 م</span>
            </div>
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">الجمعة</span>
              <span className="text-sm text-gray-800 font-medium">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <ChefHat className="w-7 h-7 text-white" />
          </div>
          <p className="text-gray-800 font-medium mb-1">Chef Cruche</p>
          <p className="text-sm text-gray-600">طعم الاحتراف في كل وجبة</p>
          <p className="text-xs text-gray-500 mt-2">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}