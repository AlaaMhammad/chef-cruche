import { User } from '../App';
import { useState } from 'react';
import { ChevronRight, Camera, User as UserIcon, Mail, Phone, Save, Shield, ChefHat } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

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
            <UserIcon className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white font-medium mb-1">معلومات الحساب</h2>
            <p className="text-orange-100 text-sm">قم بتحديث بياناتك الشخصية</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Profile Photo Section */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Camera className="w-5 h-5 text-orange-600" />
            </div>
            <label className="text-gray-800 font-medium">الصورة الشخصية</label>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl blur-md opacity-50"></div>
              <img 
                src={formData.photoURL} 
                alt={formData.name}
                className="relative w-24 h-24 rounded-2xl border-3 border-white object-cover"
              />
              <button
                onClick={() => setShowImagePicker(!showImagePicker)}
                className="absolute -bottom-2 -right-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full p-2 border-2 border-white shadow-lg hover:scale-110 transition-all"
              >
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            
            {showImagePicker && (
              <div className="w-full animate-fade-in">
                <p className="text-sm text-gray-600 mb-3 text-center">اختر صورة جديدة</p>
                <div className="grid grid-cols-4 gap-3">
                  {avatarOptions.map((url, index) => (
                    <button
                      key={index}
                      onClick={() => handleImageSelect(url)}
                      className="hover:scale-110 transition-transform"
                    >
                      <img 
                        src={url} 
                        alt={`Avatar ${index + 1}`}
                        className="w-full h-full rounded-xl border-2 border-orange-200 hover:border-orange-500 transition-all"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Name Field */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-orange-600" />
            </div>
            <label className="text-gray-800 font-medium">الاسم الكامل</label>
          </div>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
            placeholder="أدخل اسمك الكامل"
          />
        </div>

        {/* Email Field */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Mail className="w-5 h-5 text-yellow-600" />
            </div>
            <label className="text-gray-800 font-medium">البريد الإلكتروني</label>
          </div>
          <input
            type="email"
            value={formData.email}
            disabled
            className="w-full bg-gray-100 rounded-xl py-4 px-4 border-2 border-gray-200 text-gray-500 cursor-not-allowed"
          />
          <div className="flex items-center gap-2 mt-3 bg-yellow-50 rounded-lg p-3">
            <Shield className="w-4 h-4 text-yellow-600 flex-shrink-0" />
            <p className="text-xs text-gray-600">البريد الإلكتروني لا يمكن تغييره لأسباب أمنية</p>
          </div>
        </div>

        {/* Phone Field */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-orange-600" />
            </div>
            <label className="text-gray-800 font-medium">رقم الجوال <span className="text-gray-500 text-sm">(اختياري)</span></label>
          </div>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+966 5XX XXX XXX"
            className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-gray-700"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-2xl py-4 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          <span>حفظ التغييرات</span>
        </button>

        {/* Security Note */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 font-medium mb-1">أمان معلوماتك</p>
              <p className="text-xs text-gray-600">
                جميع بياناتك محفوظة بشكل آمن ولن يتم مشاركتها مع أي أطراف خارجية. نحن ملتزمون بحماية خصوصيتك.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-center">
            <ChefHat className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-xs text-orange-100">عضو منذ</p>
            <p className="text-white font-bold text-sm">2026</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-4 text-center">
            <UserIcon className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-xs text-yellow-100">الحالة</p>
            <p className="text-white font-bold text-sm">نشط</p>
          </div>
          <div className="bg-gradient-to-br from-orange-400 to-yellow-500 rounded-xl p-4 text-center">
            <Shield className="w-6 h-6 text-white mx-auto mb-2" />
            <p className="text-xs text-orange-100">موثق</p>
            <p className="text-white font-bold text-sm">✓</p>
          </div>
        </div>
      </div>
    </div>
  );
}
