import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, Pizza, Shield } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      alert('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      onSignUp(newUser);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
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
          <h2 className="text-gray-800 mb-2">إنشاء حساب جديد</h2>
          <p className="text-gray-600">انضم إلى Chef Cruche</p>
        </div>

        {/* SignUp Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-orange-600" />
                الاسم الكامل
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أحمد محمد"
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@email.com"
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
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
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                يجب أن تكون 6 أحرف على الأقل
              </p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-orange-600" />
                تأكيد كلمة المرور
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200 rounded-2xl p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 w-5 h-5 text-orange-600 border-orange-300 rounded focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700 flex-1">
                  أوافق على{' '}
                  <button 
                    type="button"
                    onClick={onTerms}
                    className="text-orange-600 hover:text-orange-700 underline font-medium"
                  >
                    شروط الاستخدام
                  </button>
                  {' '}و{' '}
                  <button 
                    type="button"
                    onClick={onPrivacy}
                    className="text-orange-600 hover:text-orange-700 underline font-medium"
                  >
                    سياسة الخصوصية
                  </button>
                  {' '}الخاصة بـ Chef Cruche *
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!agreedToTerms}
              className={`w-full rounded-xl py-4 transition-all shadow-lg font-medium ${
                agreedToTerms 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white hover:shadow-xl' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              إنشاء الحساب
            </button>
          </form>
        </div>

        {/* Age Notice */}
        <div className="mt-6 text-center bg-white/40 backdrop-blur-sm rounded-2xl p-4">
          <p className="text-xs text-gray-600 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-orange-600" />
            بإنشاء حساب، أنت تقر بأن عمرك 18 عاماً أو أكثر
          </p>
        </div>
      </div>
    </div>
  );
}