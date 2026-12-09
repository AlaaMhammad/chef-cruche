import { User } from '../App';
import { ChefHat, UserCircle, HelpCircle, ArrowLeft, LogOut } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      {/* Compact Profile Header */}
      <div className="mb-6">
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full opacity-20 blur-2xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full opacity-20 blur-2xl"></div>
          
          <div className="relative flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl blur-md opacity-50"></div>
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="relative w-20 h-20 rounded-2xl border-3 border-white/50 object-cover"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full p-2 border-2 border-white">
                <ChefHat className="w-4 h-4 text-white" />
              </div>
            </div>
            
            <div className="flex-1">
              <h2 className="text-gray-800 mb-1">{user.name}</h2>
              <p className="text-gray-600 text-sm mb-3">{user.email}</p>
              <div className="flex gap-2">
                <div className="bg-orange-100 px-3 py-1 rounded-full">
                  <span className="text-xs text-orange-700 font-medium">عضو مميز</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-8 -mt-8"></div>
          <div className="relative">
            <p className="text-2xl font-bold text-white mb-1">12</p>
            <p className="text-xs text-orange-100">حجز مكتمل</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-4 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-8 -mt-8"></div>
          <div className="relative">
            <p className="text-2xl font-bold text-white mb-1">4.9</p>
            <p className="text-xs text-yellow-100">التقييم</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-400 to-yellow-500 rounded-xl p-4 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-8 -mt-8"></div>
          <div className="relative">
            <p className="text-2xl font-bold text-white mb-1">3</p>
            <p className="text-xs text-orange-100">قيد التنفيذ</p>
          </div>
        </div>
      </div>

      {/* Main Menu Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button 
          className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:bg-orange-50 transition-all hover:scale-105 active:scale-95" 
          onClick={onAccountInfo}
        >
          <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
            <UserCircle className="w-7 h-7 text-white" />
          </div>
          <span className="text-sm text-gray-800 font-medium">معلومات الحساب</span>
        </button>

        <button 
          className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:bg-yellow-50 transition-all hover:scale-105 active:scale-95" 
          onClick={onHelp}
        >
          <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
            <HelpCircle className="w-7 h-7 text-white" />
          </div>
          <span className="text-sm text-gray-800 font-medium">المساعدة والدعم</span>
        </button>
      </div>

      {/* App Info Card */}
      <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 mb-6">
        <h3 className="text-gray-800 font-medium mb-4 flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
            <ChefHat className="w-4 h-4 text-orange-600" />
          </div>
          معلومات التطبيق
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-orange-100">
            <span className="text-sm text-gray-600">الإصدار</span>
            <span className="text-sm text-gray-800 font-medium">1.0.0</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-orange-100">
            <span className="text-sm text-gray-600">اللغة</span>
            <span className="text-sm text-gray-800 font-medium">العربية</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600">الموقع</span>
            <span className="text-sm text-orange-600 font-medium">chefcruche.shop</span>
          </div>
        </div>
      </div>

      {/* Legal Links */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button 
          className="bg-white/40 backdrop-blur-sm rounded-xl p-4 text-center text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 transition-all" 
          onClick={onPrivacy}
        >
          سياسة الخصوصية
        </button>
        <button 
          className="bg-white/40 backdrop-blur-sm rounded-xl p-4 text-center text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 transition-all" 
          onClick={onTerms}
        >
          شروط الاستخدام
        </button>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 mb-6">
        <button
          onClick={onLogout}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>

        <button
          onClick={onDeleteAccount}
          className="w-full bg-white/40 backdrop-blur-sm hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-xl py-3 transition-all text-sm font-medium"
        >
          حذف الحساب نهائياً
        </button>
      </div>

      {/* Footer */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-sm rounded-full px-6 py-3">
          <ChefHat className="w-4 h-4 text-orange-600" />
          <p className="text-xs text-gray-600 font-medium">Chef Cruche © 2026</p>
        </div>
        <p className="text-xs text-gray-400 mt-3">طعم الاحتراف في كل وجبة 🧡</p>
      </div>
    </div>
  );
}