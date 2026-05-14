import Link from 'next/link';

export default function ContentPage() {
  const lessons = [
    { id: 1, title: "بيئة التطوير Visual Studio", color: "border-r-blue-600", bgBtn: "bg-blue-600" },
    { id: 2, title: "الكائنات والخصائص Objects", color: "border-r-emerald-500", bgBtn: "bg-emerald-600" },
    { id: 3, title: "الأحداث وكتابة الكود Events", color: "border-r-purple-500", bgBtn: "bg-purple-600" },
    { id: 4, title: "المتغيرات وأنواع البيانات", color: "border-r-amber-500", bgBtn: "bg-amber-600" },
    { id: 5, title: "العمليات الحسابية والمنطقية", color: "border-r-orange-500", bgBtn: "bg-orange-600" },
    { id: 6, title: "التفرع قاعده If Statement", color: "border-r-red-500", bgBtn: "bg-red-600" },
    { id: 7, title: "الاختيار قاعده Select Case", color: "border-r-cyan-500", bgBtn: "bg-cyan-600" },
    { id: 8, title: "التكرار For...Next", color: "border-r-indigo-500", bgBtn: "bg-indigo-600" },
    { id: 9, title: "صناديق الحوار MsgBox", color: "border-r-pink-500", bgBtn: "bg-pink-600" },
    { id: 10, title: "المشروع الختامي للمنهج", color: "border-r-slate-800", bgBtn: "bg-slate-800" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-sans" dir="rtl">
      
      {/* الهيدر المحتوي على عنوان الصفحة وزرار الاختبار */}
      <header className="text-center mb-16 relative max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 tracking-tight">
          فهرس المحتوى التعليمي
        </h1>
        <p className="text-gray-500 text-lg mb-10">
          استكملي رحلتك يا مبرمجة في تعلم البرمجة من خلال الدروس التالية
        </p>
        
        {/* زرار ينقل لصفحة الاختبار (تأكدي أن كود الاختبار في فولدر اسمه quiz) */}
        <Link 
          href="/exam" 
          className="inline-flex items-center gap-4 bg-gradient-to-r from-rose-500 to-orange-500 text-white px-10 py-5 rounded-full font-black text-xl shadow-xl shadow-rose-200 hover:scale-105 transition-all animate-pulse"
        >
          <span className="text-2xl">📝</span>
          <span>ابدأ الاختبار الشامل الآن</span>
        </Link>
      </header>

      {/* شبكة الدروس (2 كارت في الصف) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {lessons.map((lesson) => (
          <div 
            key={lesson.id} 
            className={`flex flex-col justify-between p-8 bg-white border-r-8 ${lesson.color} rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-300 group relative overflow-hidden`}
          >
            {/* دائرة ديكور خلفية خلف كل كارت */}
            <div className={`absolute -top-10 -left-10 w-32 h-32 opacity-5 rounded-full ${lesson.bgBtn}`}></div>

            <div className="flex justify-between items-start mb-10 relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-3 h-3 rounded-full ${lesson.bgBtn} animate-pulse`}></span>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">الدرس {lesson.id}</span>
                </div>
                <h2 className="text-2xl font-black text-slate-800 group-hover:text-blue-600 transition-colors leading-tight">
                  {lesson.title}
                </h2>
              </div>
              <div className="text-5xl opacity-10 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 transform -rotate-12">
                {lesson.id === 10 ? "🎓" : "📖"}
              </div>
            </div>

            {/* زرار الدخول للدرس */}
            <Link 
              href={`/content/lesson${lesson.id}`} 
              className={`w-full ${lesson.bgBtn} text-white text-center py-4 rounded-2xl font-bold text-lg shadow-lg hover:brightness-110 hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2`}
            >
              <span>ابدأ تعلم الدرس الآن</span>
              <span className="text-xl group-hover:translate-x-[-5px] transition-transform">←</span>
            </Link>
          </div>
        ))}
      </div>

      {/* فوتر تشجيعي في أسفل الصفحة */}
      <footer className="mt-20 text-center pb-10">
        <div className="inline-block p-1 bg-gradient-to-tr from-indigo-500 to-rose-500 rounded-full mb-4">
            <div className="bg-white px-8 py-3 rounded-full">
                <Link href="/exam" className="text-slate-800 font-black text-lg hover:text-rose-500 transition-colors">
                    جاهزة للاختبار النهائي؟ اضغطي هنا 💡
                </Link>
            </div>
        </div>
        <p className="text-slate-400 text-sm block mt-4">بصمة المبرمجة آلاء محمود ✨</p>
      </footer>

    </div>
  );
}