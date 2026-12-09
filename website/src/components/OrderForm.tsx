import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { UtensilsCrossed, PartyPopper, GraduationCap, Tent, Salad, Minus, Plus, DollarSign, Calendar, Clock, MapPin, FileText, Check, ChevronRight } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    tourDuration: '',
    specialRequests: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'home-cooking' ? 'وجبات منزلية' : 
    serviceType === 'private-events' ? 'حفلات خاصة' : 
    serviceType === 'cooking-lessons' ? 'دروس طبخ' :
    serviceType === 'large-events' ? 'مناسبات كبيرة' :
    'وجبات صحية';

  const getServiceIcon = () => {
    switch (serviceType) {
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

  const tourDurations = 
    serviceType === 'home-cooking' ? ['2 ساعات', '3 ساعات', '4 ساعات'] :
    serviceType === 'private-events' ? ['4 ساعات', '5 ساعات', '6 ساعات'] :
    serviceType === 'cooking-lessons' ? ['2 ساعات', '3 ساعات', '4 ساعات'] :
    serviceType === 'large-events' ? ['6 ساعات', '8 ساعات', 'يوم كامل'] :
    ['1 ساعة', '2 ساعات', '3 ساعات'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    if (serviceType === 'home-cooking') {
      basePrice = 80;
      if (formData.tourDuration === '3 ساعات') basePrice = 100;
      if (formData.tourDuration === '4 ساعات') basePrice = 120;
    } else if (serviceType === 'private-events') {
      basePrice = 30;
      if (formData.tourDuration === '5 ساعات') basePrice = 35;
      if (formData.tourDuration === '6 ساعات') basePrice = 40;
    } else if (serviceType === 'cooking-lessons') {
      basePrice = 80;
      if (formData.tourDuration === '3 ساعات') basePrice = 100;
      if (formData.tourDuration === '4 ساعات') basePrice = 130;
    } else if (serviceType === 'large-events') {
      basePrice = 20;
      if (formData.tourDuration === '8 ساعات') basePrice = 25;
      if (formData.tourDuration === 'يوم كامل') basePrice = 35;
    } else if (serviceType === 'healthy-meals') {
      basePrice = 100;
      if (formData.tourDuration === '2 ساعات') basePrice = 120;
      if (formData.tourDuration === '3 ساعات') basePrice = 150;
    }
    
    const subtotal = basePrice * formData.numberOfPeople;
    const tax = subtotal * 0.15;
    const totalPrice = subtotal + tax;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  useEffect(() => {
    if (formData.numberOfPeople > 0 && formData.tourDuration) {
      calculatePrice();
    }
  }, [formData.numberOfPeople, formData.tourDuration, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.pickupLocation || !formData.tourDuration) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfPeople < 1) {
      alert('يجب أن يكون عدد الأشخاص على الأقل 1');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.pickupLocation,
      pickupLocation: formData.pickupLocation,
      details: formData.details || `${serviceName} - ${formData.numberOfPeople} أشخاص`,
      numberOfPeople: formData.numberOfPeople,
      tourDuration: formData.tourDuration,
      specialRequests: formData.specialRequests,
      price: formData.price
    });
  };

  const canProceedToStep2 = formData.numberOfPeople > 0 && formData.tourDuration;
  const canProceedToStep3 = canProceedToStep2 && formData.date && formData.time;
  const canSubmit = canProceedToStep3 && formData.pickupLocation;

  const steps = [
    { num: 1, title: 'التفاصيل', icon: UtensilsCrossed },
    { num: 2, title: 'الموعد', icon: Calendar },
    { num: 3, title: 'التأكيد', icon: Check }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-b-3xl shadow-xl">
        <button
          onClick={onCancel}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            {getServiceIcon()}
          </div>
          <div className="flex-1">
            <h2 className="text-white font-medium mb-1">{serviceName}</h2>
            <p className="text-orange-100 text-sm">احجز خدمتك الآن</p>
          </div>
          {formData.price > 0 && (
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
              <p className="text-xs text-orange-100">الإجمالي</p>
              <p className="text-white font-bold">{formData.price} ريال</p>
            </div>
          )}
        </div>
      </div>

      {/* Progress Steps */}
      <div className="p-4 mb-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {steps.map((step, index) => (
            <div key={step.num} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  currentStep >= step.num
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg scale-110'
                    : 'bg-white/40 backdrop-blur-sm'
                }`}>
                  {currentStep > step.num ? (
                    <Check className="w-6 h-6 text-white" />
                  ) : (
                    <step.icon className={`w-6 h-6 ${currentStep >= step.num ? 'text-white' : 'text-gray-400'}`} />
                  )}
                </div>
                <p className={`text-xs mt-2 ${currentStep >= step.num ? 'text-orange-600 font-medium' : 'text-gray-500'}`}>
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 rounded-full transition-all ${
                  currentStep > step.num ? 'bg-gradient-to-r from-orange-500 to-orange-600' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Step 1: Service Details */}
        {currentStep === 1 && (
          <div className="space-y-4 animate-fade-in">
            {/* عدد الأشخاص */}
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Plus className="w-5 h-5 text-orange-600" />
                </div>
                <label className="text-gray-800 font-medium">عدد الأشخاص</label>
              </div>
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                  className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Minus className="w-6 h-6 text-white" />
                </button>
                <div className="flex-1 max-w-[120px]">
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.numberOfPeople}
                    onChange={(e) => setFormData({ ...formData, numberOfPeople: parseInt(e.target.value) || 1 })}
                    className="w-full text-center text-3xl font-bold bg-orange-50 rounded-2xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-orange-600"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: formData.numberOfPeople + 1 })}
                  className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Plus className="w-6 h-6 text-white" />
                </button>
              </div>
              <p className="text-center text-sm text-gray-600 mt-4">شخص</p>
            </div>

            {/* مدة الخدمة */}
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <label className="text-gray-800 font-medium">مدة الخدمة</label>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {tourDurations.map(duration => (
                  <button
                    key={duration}
                    type="button"
                    onClick={() => setFormData({ ...formData, tourDuration: duration })}
                    className={`p-4 rounded-xl text-center transition-all ${
                      formData.tourDuration === duration
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg scale-105'
                        : 'bg-yellow-50 text-gray-700 hover:bg-yellow-100'
                    }`}
                  >
                    {duration}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => canProceedToStep2 && setCurrentStep(2)}
              disabled={!canProceedToStep2}
              className={`w-full rounded-2xl py-4 font-medium transition-all ${
                canProceedToStep2
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              التالي
            </button>
          </div>
        )}

        {/* Step 2: Date & Time & Location */}
        {currentStep === 2 && (
          <div className="space-y-4 animate-fade-in">
            {/* التاريخ */}
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <label className="text-gray-800 font-medium">التاريخ</label>
              </div>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
              />
            </div>

            {/* الوقت */}
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <label className="text-gray-800 font-medium">الوقت</label>
              </div>
              <input
                type="time"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-yellow-50 rounded-xl py-4 px-4 border-2 border-yellow-200 focus:border-yellow-500 focus:outline-none text-gray-700"
              />
            </div>

            {/* العنوان */}
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-orange-600" />
                </div>
                <label className="text-gray-800 font-medium">موقع الخدمة</label>
              </div>
              <input
                type="text"
                required
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                placeholder="مثال: حي النرجس، الرياض"
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="flex-1 bg-white/40 backdrop-blur-sm hover:bg-white/60 text-gray-700 rounded-2xl py-4 font-medium transition-all"
              >
                السابق
              </button>
              <button
                type="button"
                onClick={() => canProceedToStep3 && setCurrentStep(3)}
                disabled={!canProceedToStep3}
                className={`flex-1 rounded-2xl py-4 font-medium transition-all ${
                  canProceedToStep3
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {currentStep === 3 && (
          <div className="space-y-4 animate-fade-in">
            {/* طلبات خاصة */}
            <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-orange-600" />
                </div>
                <label className="text-gray-800 font-medium">طلبات خاصة (اختياري)</label>
              </div>
              <textarea
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                placeholder="مثال: حساسية من المكسرات، طعام نباتي، بدون بهارات حارة..."
                rows={4}
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none resize-none text-gray-700"
              />
            </div>

            {/* ملخص الحجز */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
              <h3 className="font-medium mb-4 flex items-center gap-2">
                <Check className="w-5 h-5" />
                ملخص الحجز
              </h3>
              <div className="space-y-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-orange-100">الخدمة:</span>
                  <span>{serviceName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-orange-100">عدد الأشخاص:</span>
                  <span>{formData.numberOfPeople} شخص</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-orange-100">المدة:</span>
                  <span>{formData.tourDuration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-orange-100">التاريخ:</span>
                  <span>{formData.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-orange-100">الوقت:</span>
                  <span>{formData.time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-orange-100">الموقع:</span>
                  <span className="text-right flex-1 mr-2">{formData.pickupLocation}</span>
                </div>
                <div className="border-t border-white/20 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span>الإجمالي (شامل الضريبة):</span>
                    <span className="text-2xl font-bold">{formData.price} ريال</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ملاحظة الدفع */}
            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 font-medium mb-1">طريقة الدفع: نقداً</p>
                  <p className="text-xs text-gray-600">
                    الدفع عند بدء الخدمة • قريباً سنضيف طرق دفع إلكترونية
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="flex-1 bg-white/40 backdrop-blur-sm hover:bg-white/60 text-gray-700 rounded-2xl py-4 font-medium transition-all"
              >
                السابق
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className={`flex-1 rounded-2xl py-4 font-medium transition-all ${
                  canSubmit
                    ? 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                تأكيد الحجز
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
