import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50 rounded-lg max-w-sm w-full p-6 animate-scale-in">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-orange-100 rounded-lg p-4">
            <AlertTriangle className="w-12 h-12 text-orange-600" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-gray-800 text-center mb-3">تحذير: حذف الحساب</h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6 leading-relaxed">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-700" />
            <p className="text-sm text-orange-700 font-medium">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-white hover:bg-orange-50 text-gray-800 rounded-lg py-3 transition-colors"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-lg py-3 transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
