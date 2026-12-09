import { User } from '../App';
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Pizza, AlertCircle, ArrowRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onBackToWebsite: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onBackToWebsite, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@chefcruche.shop';
  const DEMO_PASSWORD = '123456';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // التحقق من الحساب التجريبي فقط
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const demoUser: User = {
        name: 'أحمد الطباخ',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      };
      
      // محاكاة تأخير API
      setTimeout(() => {
        onLogin(demoUser);
      }, 500);
    } else {
      setError('بيانات الدخول غير صحيحة. الرجاء استخدام إنشاء حساب جديد.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <Pizza className="w-14 h-14 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-gray-800 mb-2">Chef Cruche</h1>
          <p className="text-gray-600">طهاة محترفون في خدمتك</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8 mb-6">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl p-4 animate-fade-in">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            )}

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

            {/* Password Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-orange-600" />
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none transition-all text-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500" 
                />
                <span className="text-gray-600">تذكرني</span>
              </label>
              <button 
                type="button" 
                className="text-orange-600 hover:text-orange-700 font-medium transition-colors" 
                onClick={onForgotPassword}
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              تسجيل الدخول
            </button>
          </form>
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-orange-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 text-gray-500 text-sm font-medium">أو</span>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center bg-white/40 backdrop-blur-sm rounded-2xl p-5">
          <p className="text-gray-600 text-sm">
            ليس لديك حساب؟{' '}
            <button 
              className="text-orange-600 hover:text-orange-700 font-medium transition-colors" 
              onClick={onSignUp}
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>

        {/* Back to Website Link */}
        <div className="text-center mt-4">
          <button 
            className="text-gray-500 hover:text-gray-700 font-medium transition-colors flex items-center gap-2 mx-auto" 
            onClick={onBackToWebsite}
          >
            <ArrowRight className="w-4 h-4" />
            العودة إلى الموقع
          </button>
        </div>
      </div>
    </div>
  );
}