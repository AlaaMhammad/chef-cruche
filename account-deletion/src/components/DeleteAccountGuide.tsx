import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/823b2475373792e2e3b08cf030098e2e5cc0ed4a.png";
import step2Image from "figma:asset/0cbdb803cd7c8306171b856ea36fa24e9540c843.png";
import step3Image from "figma:asset/47db998e1125ea659780e022f2fd96d5177fff4c.png";
import logoImage from "figma:asset/8ba8ad2f08716f41a8ca3eb79969d6bf522bfe47.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على الملف الشخصي",
      description: "في أسفل التطبيق، اضغط على أيقونة الملف الشخصي.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على حذف الحساب نهائياً",
      description: 'في صفحة الملف الشخصي، قم بالتمرير لأسفل واضغط على "حذف الحساب نهائياً".',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد الحذف",
      description: 'ستظهر نافذة تأكيد — اضغط على زر "حذف الحساب" الأحمر لحذف حسابك نهائياً.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 via-orange-500 to-orange-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="chef cruche Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain rounded-2xl shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">chef cruche</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-amber-50 border-r-4 border-amber-500 p-6 rounded-lg mb-12 flex gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg text-amber-900 mb-2">تنبيه</h3>
            <p className="text-amber-800">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك بشكل دائم.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-red-500 via-orange-500 to-orange-600 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-orange-600" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-4 shadow-inner">
                        <img 
                          src={step.image} 
                          alt={`Étape ${step.number}`}
                          className="w-full h-auto rounded-xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-orange-600 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}