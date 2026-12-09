import { ServiceType } from '../App';
import { UtensilsCrossed, PartyPopper, GraduationCap, Tent, Salad, Check, Sparkles, ArrowLeft } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'home-cooking' as ServiceType,
      name: 'وجبات منزلية',
      description: 'طعام منزلي فاخر يحضّر في مطبخك',
      icon: UtensilsCrossed,
      price: 'من 300 ريال للوجبة',
      color: 'from-orange-500 via-orange-600 to-orange-700',
      features: ['طاهي محترف', 'مكونات طازجة', 'قائمة مخصصة', 'تنظيف المطبخ']
    },
    {
      id: 'private-events' as ServiceType,
      name: 'حفلات خاصة',
      icon: PartyPopper,
      description: 'خدمة طعام كاملة للحفلات والمناسبات',
      price: 'من 800 ريال للحفلة',
      color: 'from-yellow-500 via-yellow-600 to-orange-500',
      features: ['بوفيه مفتوح', 'تقديم راقي', 'طاقم خدمة', 'تزيين الطاولات']
    },
    {
      id: 'cooking-lessons' as ServiceType,
      name: 'دروس طبخ',
      icon: GraduationCap,
      description: 'تعلّم فنون الطبخ م�� أفضل الطهاة',
      price: 'من 250 ريال للحصة',
      color: 'from-yellow-400 via-orange-400 to-orange-500',
      features: ['طاهي مدرب', 'وصفات حصرية', 'تطبيق عملي', 'كتيب وصفات']
    },
    {
      id: 'large-events' as ServiceType,
      name: 'مناسبات كبيرة',
      icon: Tent,
      description: 'خدمة طعام شاملة للمناسبات الكبرى',
      price: 'من 2000 ريال للمناسبة',
      color: 'from-orange-400 via-orange-500 to-orange-600',
      features: ['طاقم كامل', 'قوائم متنوعة', 'تقديم فاخر', 'تخطيط شامل']
    },
    {
      id: 'healthy-meals' as ServiceType,
      name: 'وجبات صحية',
      icon: Salad,
      description: 'وجبات متوازنة تناسب نظامك الغذائي',
      price: 'من 200 ريال للوجبة',
      color: 'from-orange-600 via-orange-700 to-orange-800',
      features: ['وجبات متوازنة', 'حساب السعرات', 'مكونات عضوية', 'أنظمة متخصصة']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الخدمة</h2>
        <p className="text-gray-600">اختر ��لخدمة المناسبة لاحتياجاتك</p>
      </div>

      <div className="space-y-4">
        {services.map(service => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="bg-white/40 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-orange-50 transition-all cursor-pointer active:scale-98"
            >
              <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-10 h-10" />
                    <div>
                      <h3 className="text-white mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-white/90">{service.price}</p>
                  <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white flex items-center gap-1">
                    احجز الآن
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-3">المميزات:</p>
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-orange-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-gradient-to-br from-orange-100 via-yellow-100 to-orange-100 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-orange-600" />
          <div>
            <p className="text-sm text-gray-700 mb-1">تجربة طبخ استثنائية</p>
            <p className="text-xs text-gray-600">
              طهاة محترفون ومكونات عالية الجودة لتجربة لا تُنسى
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}