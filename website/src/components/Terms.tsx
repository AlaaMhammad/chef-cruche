interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-lg p-4">
            <p className="text-sm text-orange-900">
              <strong>آخر تحديث:</strong> 19 يناير 2026
            </p>
            <p className="text-sm text-orange-800 mt-2">
              مرحباً بك في Chef Cruche. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق Chef Cruche، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Chef Cruche هو تطبيق لحجز خدمات الطهاة المحترفين في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>وجبات منزلية فاخرة يحضرها طهاة محترفون</li>
              <li>خدمات طهي للحفلات والمناسبات الخاصة</li>
              <li>دروس طبخ احترافية من أفضل الطهاة</li>
              <li>خدمات طعام للمناسبات الكبرى والحفلات</li>
              <li>وجبات صحية ومتوازنة حسب احتياجاتك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الحجز المطلوبة بدقة</li>
                <li>يجب إبلاغنا بأي حساسية غذائية أو تفضيلات خاصة</li>
                <li>الحجز يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي حجز</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الحجز</li>
                <li>الأسعار تشمل خدمة الطاهي والمكونات (حسب نوع الخدمة)</li>
                <li>جميع الأسعار شاملة لضريبة القيمة المضافة 15%</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط عند بدء الخدمة</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 48 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>24-48 ساعة:</strong> رسوم إلغاء 30% من قيمة الحجز</li>
              <li><strong>أقل من 24 ساعة:</strong> رسوم إلغاء 60% من قيمة الحجز</li>
              <li><strong>عدم الحضور:</strong> لا يحق لك استرداد المبلغ</li>
              <li>في حالة الإلغاء من طرفنا (ظروف طارئة، إلخ)، يتم استرداد كامل المبلغ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. السلوك والمسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">يجب عليك:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>احترام الطهاة وطاقم العمل</li>
              <li>توفير مطبخ نظيف ومجهز للطاهي</li>
              <li>التواجد في الموعد المحدد للحجز</li>
              <li>إبلاغنا بأي حساسية غذائية أو تفضيلات</li>
              <li>عدم طلب أي خدمات غير قانونية أو غير أخلاقية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. مسؤولية الطاهي</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>جميع الطهاة معتمدون ولديهم شهادات صحية سارية</li>
              <li>الطهاة ملتزمون بمعايير النظافة والسلامة الغذائية</li>
              <li>الطاهي مسؤول عن تنظيف المطبخ بعد الانتهاء</li>
              <li>الطهاة مؤمّنون ضد الحوادث والأضرار</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>أنت مسؤول عن التأكد من عدم وجود حساسية غذائية</li>
              <li>نوصي بإبلاغ الطاهي بأي حالات صحية خاصة</li>
              <li>لسنا مسؤولين عن أي ردود فعل تحسسية غير مُبلَّغ عنها</li>
              <li>قد يتم تعديل القائمة حسب توفر المكونات</li>
              <li>نحن لا نضمن توفر جميع الطهاة في جميع الأوقات</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. الحساسية الغذائية والقيود</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب إبلاغنا بأي حساسية غذائية قبل الحجز</li>
              <li>يجب ذكر أي قيود دينية أو صحية على الطعام</li>
              <li>نحتفظ بالحق في رفض الحجز إذا لم نتمكن من تلبية المتطلبات</li>
              <li>الطهاة سيبذلون قصارى جهدهم لتلبية احتياجاتك الخاصة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، وصفات، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. التصوير النشر</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>قد نلتقط صوراً للأطباق المحضرة لأغراض تسويقية</li>
              <li>بموافقتك، يمكننا نشر صور الأطباق في مواد ترويجية</li>
              <li>يمكنك طلب عدم نشر أي صور بإبلاغنا مسبقاً</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">14. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@chefcruche.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 789 456</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> chefcruche.shop</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              Chef Cruche - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}