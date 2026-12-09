import { Order } from '../App';
import { ChefHat, Clock, MapPin, Users, TrendingUp, Award, Sparkles, ArrowRight, Calendar, Phone, Star, UtensilsCrossed, PartyPopper, GraduationCap, Salad, Play, CheckCircle, AlertCircle } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'home-cooking': return 'وجبات منزلية';
      case 'private-events': return 'حفلات خاصة';
      case 'cooking-lessons': return 'دروس طبخ';
      case 'large-events': return 'مناسبات كبيرة';
      case 'healthy-meals': return 'وجبات صحية';
      default: return 'خدمة طبخ';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'home-cooking': return <UtensilsCrossed className="w-5 h-5" />;
      case 'private-events': return <PartyPopper className="w-5 h-5" />;
      case 'cooking-lessons': return <GraduationCap className="w-5 h-5" />;
      case 'large-events': return <PartyPopper className="w-5 h-5" />;
      case 'healthy-meals': return <Salad className="w-5 h-5" />;
      default: return <ChefHat className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 pb-24" dir="rtl">
      {/* Compact Header */}
      <div className="bg-white/40 backdrop-blur-sm border-b border-orange-200 sticky top-0 z-20">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-gray-900 text-lg">Chef Cruche</h1>
                <p className="text-xs text-gray-500">طعم الاحتراف في كل وجبة</p>
              </div>
            </div>
            <button className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
              <Phone className="w-5 h-5 text-orange-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero CTA Card */}
      <div className="px-4 pt-4 pb-2">
        <div className="relative bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 rounded-lg overflow-hidden">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white -ml-24 -mb-24"></div>
          </div>
          
          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="inline-flex items-center gap-1 bg-yellow-500 rounded px-3 py-1 mb-3">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span className="text-xs text-white">عرض خاص</span>
                </div>
                <h2 className="text-white text-xl mb-2">ابدأ تجربة طعام فريدة</h2>
                <p className="text-white/90 text-sm mb-4">طهاة محترفون في خدمتك • خصم 15% على أول حجز</p>
                
                <button
                  onClick={onSelectService}
                  className="bg-white text-orange-700 rounded-lg px-6 py-3 font-medium hover:bg-orange-50 transition-all flex items-center gap-2 group"
                >
                  <span>احجز طاهيك الآن</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl text-white font-bold">{orders.length}</div>
                    <div className="text-xs text-white/80">حجز</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 py-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Clock className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-lg font-bold text-gray-900">{pendingOrders.length}</div>
            <div className="text-xs text-gray-500">نشطة</div>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <CheckCircle className="w-4 h-4 text-yellow-600" />
            </div>
            <div className="text-lg font-bold text-gray-900">{completedOrders.length}</div>
            <div className="text-xs text-gray-500">مكتملة</div>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Award className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-lg font-bold text-gray-900">4.9</div>
            <div className="text-xs text-gray-500">التقييم</div>
          </div>
        </div>
      </div>

      {/* Active Orders - Modern Cards */}
      {pendingOrders.length > 0 && (
        <div className="px-4 py-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900 font-semibold">حجوزاتك النشطة</h3>
            {pendingOrders.length > 2 && (
              <button 
                onClick={onViewHistory}
                className="text-sm text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                <span>عرض الكل</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
          
          <div className="space-y-3">
            {pendingOrders.slice(0, 2).map(order => (
              <div 
                key={order.id} 
                className="bg-white/40 backdrop-blur-sm rounded-lg p-4 hover:bg-orange-50 transition-all"
              >
                <div className="flex gap-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    order.status === 'pending' 
                      ? 'bg-yellow-100 text-yellow-700' 
                      : 'bg-orange-100 text-orange-700'
                  }`}>
                    {order.status === 'pending' ? (
                      <AlertCircle className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="text-orange-600">
                            {getServiceIcon(order.serviceType)}
                          </div>
                          <h4 className="text-gray-900 font-medium text-sm">
                            {getServiceName(order.serviceType)}
                          </h4>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-1">{order.details}</p>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs whitespace-nowrap ${
                        order.status === 'pending' 
                          ? 'bg-yellow-100 text-yellow-700' 
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {order.status === 'pending' ? 'قيد المراجعة' : 'قيد التنفيذ'}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{order.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{order.numberOfPeople}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-orange-100">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        <span className="line-clamp-1">{order.pickupLocation || order.address}</span>
                      </div>
                      <div className="text-orange-700 font-bold text-sm">{order.price} ر.س</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Services Grid - Card Style */}
      <div className="px-4 py-4">
        <h3 className="text-gray-900 font-bold text-xl text-center mb-5">خدماتنا المميزة</h3>
        
        <div className="grid grid-cols-2 gap-4">
          {/* Service 1 - وجبات منزلية */}
          <div 
            onClick={onSelectService}
            className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 p-6 text-white hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 transition-all active:scale-95 cursor-pointer relative overflow-hidden group h-48"
          >
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 -mr-16 -mb-16"></div>
            <div className="relative h-full flex flex-col">
              <div className="bg-white/25 backdrop-blur-sm w-14 h-14 flex items-center justify-center mb-auto">
                <UtensilsCrossed className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">وجبات منزلية</h4>
                <p className="text-white/90 text-sm mb-2">من 300 ر.س</p>
                <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 text-xs">
                  <Star className="w-3 h-3 fill-white" />
                  <span>الأكثر طلباً</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 2 - حفلات خاصة */}
          <div 
            onClick={onSelectService}
            className="bg-gradient-to-br from-yellow-500 via-yellow-600 to-orange-500 p-6 text-white hover:from-yellow-600 hover:via-orange-500 hover:to-orange-600 transition-all active:scale-95 cursor-pointer relative overflow-hidden group h-48"
          >
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 -mr-16 -mb-16"></div>
            <div className="relative h-full flex flex-col">
              <div className="bg-white/25 backdrop-blur-sm w-14 h-14 flex items-center justify-center mb-auto">
                <PartyPopper className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">حفلات خاصة</h4>
                <p className="text-white/90 text-sm mb-2">من 800 ر.س</p>
                <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 text-xs">
                  <TrendingUp className="w-3 h-3" />
                  <span>رائج</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 3 - دروس طبخ */}
          <div 
            onClick={onSelectService}
            className="bg-gradient-to-br from-yellow-400 via-orange-400 to-orange-500 p-6 text-white hover:from-yellow-500 hover:via-orange-500 hover:to-orange-600 transition-all active:scale-95 cursor-pointer relative overflow-hidden group h-48"
          >
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 -mr-16 -mb-16"></div>
            <div className="relative h-full flex flex-col">
              <div className="bg-white/25 backdrop-blur-sm w-14 h-14 flex items-center justify-center mb-auto">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">دروس طبخ</h4>
                <p className="text-white/90 text-sm mb-2">من 250 ر.س</p>
                <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 text-xs">
                  <Sparkles className="w-3 h-3" />
                  <span>جديد</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 4 - وجبات صحية */}
          <div 
            onClick={onSelectService}
            className="bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 p-6 text-white hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 transition-all active:scale-95 cursor-pointer relative overflow-hidden group h-48"
          >
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 -mr-16 -mb-16"></div>
            <div className="relative h-full flex flex-col">
              <div className="bg-white/25 backdrop-blur-sm w-14 h-14 flex items-center justify-center mb-auto">
                <Salad className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">وجبات صحية</h4>
                <p className="text-white/90 text-sm mb-2">من 200 ر.س</p>
                <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 text-xs">
                  <Award className="w-3 h-3" />
                  <span>مميز</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <button
          onClick={onSelectService}
          className="w-full mt-4 bg-white border-2 border-orange-400 text-orange-700 py-3.5 hover:bg-orange-50 transition-all flex items-center justify-center gap-2 group font-semibold"
        >
          <span>عرض جميع الخدمات</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Why Choose Us - Grid Cards */}
      <div className="px-4 py-4">
        <h3 className="text-gray-900 font-bold text-xl text-center mb-5">لماذا Chef Cruche؟</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5 text-center">
            <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <ChefHat className="w-7 h-7 text-orange-600" />
            </div>
            <h4 className="text-gray-900 font-bold mb-2">طهاة محترفون</h4>
            <p className="text-sm text-gray-600">طهاة معتمدون بخبرة عالمية في جميع المطابخ</p>
          </div>
          
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5 text-center">
            <div className="w-14 h-14 bg-yellow-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <Sparkles className="w-7 h-7 text-yellow-600" />
            </div>
            <h4 className="text-gray-900 font-bold mb-2">مكونات طازجة</h4>
            <p className="text-sm text-gray-600">نستخدم أفضل المكونات الطازجة عالية الجودة</p>
          </div>
          
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5 text-center">
            <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <Award className="w-7 h-7 text-orange-600" />
            </div>
            <h4 className="text-gray-900 font-bold mb-2">تجربة فريدة</h4>
            <p className="text-sm text-gray-600">خدمة راقية وتجربة طعام لا تُنسى</p>
          </div>
          
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5 text-center">
            <div className="w-14 h-14 bg-yellow-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
              <Clock className="w-7 h-7 text-yellow-600" />
            </div>
            <h4 className="text-gray-900 font-bold mb-2">التزام بالمواعيد</h4>
            <p className="text-sm text-gray-600">نلتزم بالوقت ونصل في الموعد المحدد</p>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-gray-900 font-semibold">آراء العملاء</h3>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-gray-700 font-medium">4.9</span>
            <span className="text-xs text-gray-500">(250+)</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-xs text-gray-500">منذ يومين</span>
            </div>
            <p className="text-sm text-gray-700 mb-2">طاهي محترف جداً! الطعام كان لذيذ والعائلة استمتعت بالتجربة.</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full"></div>
              <span className="text-xs text-gray-600">محمد العتيبي</span>
            </div>
          </div>
          
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-xs text-gray-500">منذ 5 أيام</span>
            </div>
            <p className="text-sm text-gray-700 mb-2">حفلة عيد ميلاد ابنتي كانت رائعة! الطعام والتقديم أكثر من ممتاز.</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full"></div>
              <span className="text-xs text-gray-600">نورة السعيد</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-4 py-3">
        <div className="bg-gradient-to-br from-orange-100 via-yellow-100 to-orange-100 rounded-lg p-5">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-gray-900 font-semibold mb-1">تحتاج مساعدة؟</h4>
              <p className="text-sm text-gray-600 mb-2">فريقنا جاهز لمساعدتك على مدار الساعة</p>
              <a 
                href="tel:+966555789456"
                className="inline-flex items-center gap-1 text-sm text-orange-700 font-medium hover:text-orange-800"
              >
                <span>اتصل الآن</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
        }
      `}</style>
    </div>
  );
}