import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle, Pizza, Send } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
        <div className="max-w-md w-full">
          {/* Success Card */}
          <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl">
                    <CheckCircle className="w-12 h-12 text-white" />
                  </div>
                </div>
              </div>
              <h2 className="text-gray-800 mb-3">تم الإرسال بنجاح</h2>
              <p className="text-gray-600 leading-relaxed">
                تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني
              </p>
            </div>

            {/* Email Display */}
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-0.5">تم الإرسال إلى</p>
                  <p className="text-sm text-gray-800 font-medium">{email}</p>
                </div>
              </div>
            </div>

            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              العودة لتسجيل الدخول
            </button>
          </div>

          {/* Info Note */}
          <div className="mt-6 bg-white/40 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-xs text-gray-600">
              لم تستلم البريد؟ تحقق من مجلد الرسائل غير المرغوب فيها
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 text-gray-600 hover:text-orange-600 flex items-center gap-2 transition-colors bg-white/40 backdrop-blur-sm rounded-xl px-4 py-2"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <Pizza className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
          <h2 className="text-gray-800 mb-2">نسيت كلمة المرور؟</h2>
          <p className="text-gray-600">أدخل بريدك الإلكتروني لاستعادة كلمة المرور</p>
        </div>

        {/* Form Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none transition-all text-gray-700"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              إرسال رابط الاستعادة
            </button>
          </form>
        </div>

        {/* Help Text */}
        <div className="mt-6 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-5">
          <p className="text-sm text-gray-700 text-center leading-relaxed">
            سنرسل لك رابطاً آمناً لإعادة تعيين كلمة المرور الخاصة بك. تحقق من بريدك الإلكتروني خلال بضع دقائق.
          </p>
        </div>
      </div>
    </div>
  );
}