import { useState } from 'react';
import { Order } from '../App';
import { Calendar, Clock, Users, MapPin, FileText, UtensilsCrossed, PartyPopper, GraduationCap, Tent, Salad } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-gradient-to-r from-orange-500 to-orange-600 text-white';
      case 'in-progress':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white';
      case 'pending':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white';
      case 'cancelled':
        return 'bg-gray-400 text-white';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد المراجعة';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'home-cooking':
        return 'وجبات منزلية';
      case 'private-events':
        return 'حفلات خاصة';
      case 'cooking-lessons':
        return 'دروس طبخ';
      case 'large-events':
        return 'مناسبات كبيرة';
      case 'healthy-meals':
        return 'وجبات صحية';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'home-cooking':
        return <UtensilsCrossed className="w-8 h-8 text-white" />;
      case 'private-events':
        return <PartyPopper className="w-8 h-8 text-white" />;
      case 'cooking-lessons':
        return <GraduationCap className="w-8 h-8 text-white" />;
      case 'large-events':
        return <Tent className="w-8 h-8 text-white" />;
      case 'healthy-meals':
        return <Salad className="w-8 h-8 text-white" />;
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      {/* Modern Header with Stats */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-gray-800 mb-1">حجوزاتي</h2>
            <p className="text-gray-600 text-sm">تتبع جميع طلباتك</p>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-2xl px-4 py-3">
            <p className="text-2xl font-bold text-orange-600">{orders.length}</p>
            <p className="text-xs text-gray-600">حجز كلي</p>
          </div>
        </div>
      </div>

      {/* Modern Filter Pills */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 hide-scrollbar">
        <button
          onClick={() => setActiveFilter('all')}
          className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
            activeFilter === 'all'
              ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg scale-105'
              : 'bg-white/40 backdrop-blur-sm text-gray-600 hover:bg-white/60'
          }`}
        >
          الكل • {orders.length}
        </button>
        <button
          onClick={() => setActiveFilter('in-progress')}
          className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
            activeFilter === 'in-progress'
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg scale-105'
              : 'bg-white/40 backdrop-blur-sm text-gray-600 hover:bg-white/60'
          }`}
        >
          قيد التنفيذ • {orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length}
        </button>
        <button
          onClick={() => setActiveFilter('completed')}
          className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
            activeFilter === 'completed'
              ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg scale-105'
              : 'bg-white/40 backdrop-blur-sm text-gray-600 hover:bg-white/60'
          }`}
        >
          مكتمل • {orders.filter(o => o.status === 'completed').length}
        </button>
      </div>

      {/* Modern Orders Timeline */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order, index) => (
            <div key={order.id} className="relative">
              {/* Timeline Line */}
              {index !== filteredOrders.length - 1 && (
                <div className="absolute right-6 top-20 bottom-0 w-0.5 bg-gradient-to-b from-orange-300 to-transparent"></div>
              )}
              
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/60 transition-all hover:shadow-lg relative">
                {/* Status Badge on Corner */}
                <div className="absolute -top-2 -left-2">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium shadow-lg ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                {/* Service Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <div className="text-white scale-90">
                      {getServiceIcon(order.serviceType)}
                    </div>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="text-gray-800 font-medium mb-1">{getServiceName(order.serviceType)}</h3>
                    <p className="text-sm text-gray-600">{order.details}</p>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-orange-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-orange-600" />
                      <span className="text-xs text-gray-500">التاريخ</span>
                    </div>
                    <p className="text-sm text-gray-800 font-medium">{order.date}</p>
                  </div>
                  <div className="bg-yellow-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-yellow-600" />
                      <span className="text-xs text-gray-500">الوقت</span>
                    </div>
                    <p className="text-sm text-gray-800 font-medium">{order.time}</p>
                  </div>
                  {order.numberOfPeople && (
                    <div className="bg-orange-50 rounded-xl p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Users className="w-4 h-4 text-orange-600" />
                        <span className="text-xs text-gray-500">الأشخاص</span>
                      </div>
                      <p className="text-sm text-gray-800 font-medium">{order.numberOfPeople} شخص</p>
                    </div>
                  )}
                  {order.tourDuration && (
                    <div className="bg-yellow-50 rounded-xl p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-yellow-600" />
                        <span className="text-xs text-gray-500">المدة</span>
                      </div>
                      <p className="text-sm text-gray-800 font-medium">{order.tourDuration}</p>
                    </div>
                  )}
                </div>

                {/* Location */}
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-3 mb-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">الموقع</p>
                      <p className="text-sm text-gray-800">{order.pickupLocation || order.address}</p>
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                {order.specialRequests && (
                  <div className="bg-white/60 rounded-xl p-3 mb-4">
                    <div className="flex items-start gap-2">
                      <FileText className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">طلبات خاصة</p>
                        <p className="text-sm text-gray-700">{order.specialRequests}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer with Price and Action */}
                <div className="flex items-center justify-between pt-4 border-t border-orange-100">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl px-4 py-2">
                    <p className="text-xs text-orange-100 mb-0.5">المبلغ الإجمالي</p>
                    <p className="text-white font-bold">{order.price} ريال</p>
                  </div>
                  {order.status === 'completed' && (
                    <button
                      onClick={() => onReorder(order)}
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg text-sm font-medium"
                    >
                      احجز مجدداً
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white/40 backdrop-blur-sm rounded-2xl">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <p className="text-gray-800 font-medium mb-2">لا توجد حجوزات</p>
          <p className="text-sm text-gray-500 mb-6">ابدأ تجربتك الأولى مع طهاتنا المحترفين</p>
          <div className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm">
            اكتشف خدماتنا الآن
          </div>
        </div>
      )}
    </div>
  );
}