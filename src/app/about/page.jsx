import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col" dir="rtl">
      {/* رأس الصفحة بتصميم انسيابي */}
      <header className="bg-linear-to-r bg-violet-500 p-10 text-white py-20 px-6 text-center shadow-lg">
        <h1 className="text-5xl font-black mb-6">حول منصة التعلم الذكية</h1>
        <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
          نحن نسعى لتبسيط عالم البرمجة وجعلها لغة مفهومة للجميع، من خلال تقديم محتوى تعليمي تفاعلي يركز على التطبيق العملي.
        </p>
      </header>

      <main className="flex-1 max-w-5xl mx-auto py-16 px-6">
        <div className="grid grid-cols-1 gap-16">
          
          {/* قسم الأهداف بتصميم البطاقات */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4 text-blue-600">🚀</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">سرعة التعلم</h3>
              <p className="text-gray-600">منهج مكثف ومبسط يساعدك على فهم الأساسيات في وقت قياسي.</p>
            </div>
            <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4 text-emerald-600">💻</div>
              <h3 className="text-xl font-bold text-emerald-900 mb-2">تطبيق عملي</h3>
              <p className="text-gray-600">نركز على بناء مشاريع حقيقية مثل الآلة الحاسبة لتعزيز مهاراتك.</p>
            </div>
            <div className="p-8 bg-purple-50 rounded-3xl border border-purple-100 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4 text-purple-600">🎯</div>
              <h3 className="text-xl font-bold text-purple-900 mb-2">دقة التقييم</h3>
              <p className="text-gray-600">اختبارات شاملة بعد كل وحدة لضمان استيعابك الكامل للمعلومات.</p>
            </div>
          </section>

          {/* قسم تفاصيل المنصة */}
          <section className="bg-slate-900 text-white p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-8 border-r-4 border-blue-500 pr-4">لماذا هذه المنصة؟</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <p className="text-lg opacity-80 leading-relaxed">
                    تم بناء هذه المنصة باستخدام أحدث تقنيات الويب مثل **Next.js** و **Tailwind CSS** لتوفير تجربة تصفح سريعة وسلسة للطلاب.
                  </p>
                  <p className="text-lg opacity-80 leading-relaxed">
                    نحن نؤمن أن البرمجة ليست مجرد أكواد، بل هي وسيلة لحل المشكلات وابتكار أدوات تسهل حياة الناس.
                  </p>
                </div>
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                  <h4 className="font-bold text-blue-400 mb-4">مميزات تقنية:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">🔹 تصميم متجاوب مع جميع الشاشات</li>
                    <li className="flex items-center gap-2">🔹 واجهة مستخدم سهلة وبسيطة</li>
                    <li className="flex items-center gap-2">🔹 نظام اختبارات ذكي وفوري</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* لمسة ديكور خلفية */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600 blur-[100px] opacity-30"></div>
          </section>
        </div>
      </main>

      {/* الفوتر */}
      <footer className="py-12 text-center bg-white border-t border-slate-100">
        <Link href="/" className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-xl">
          العودة لاستكمال الدروس
        </Link>
        <p className="text-gray-400 mt-8 font-medium">تم التطوير بكل حب لخدمة طلابنا الأعزاء © 2026</p>
      </footer>
    </div>
  );
}