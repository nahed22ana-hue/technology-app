import Link from 'next/link';

export default function HomePage() {
  const lessons = [
    { id: 1, title: "بيئة التطوير (IDE)", path: "lesson1", color: "bg-blue-500", icon: "💻" },
    { id: 2, title: "الكائنات والخصائص", path: "lesson2", color: "bg-purple-500", icon: "🖱️" },
    { id: 3, title: "الأحداث وكتابة الكود", path: "lesson3", color: "bg-pink-500", icon: "⌨️" },
    { id: 4, title: "المتغيرات والبيانات", path: "lesson4", color: "bg-amber-500", icon: "📦" },
    { id: 5, title: "العمليات الحسابية", path: "lesson5", color: "bg-emerald-500", icon: "➕" },
    { id: 6, title: "قاعدة If Statement", path: "lesson6", color: "bg-cyan-500", icon: "⚖️" },
    { id: 7, title: "قاعدة Select Case", path: "lesson7", color: "bg-orange-500", icon: "🛤️" },
    { id: 8, title: "الحلقات For...Next", path: "lesson8", color: "bg-rose-500", icon: "🔄" },
    { id: 9, title: "صناديق MsgBox", path: "lesson9", color: "bg-indigo-500", icon: "💬" },
    { id: 10, title: "المشروع الختامي", path: "lesson10", color: "bg-slate-800", icon: "🏆" },
  ];

  return (
    <div className="min-h-screen bg-[#f8faff] py-16 px-6 font-sans" dir="rtl">
      <div className="max-w-7xl mx-auto">
        
        {/* الهيدر */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">
             منصة <span className="text-blue-600">تعلّم</span> البرمجة ✨
          </h1>
          <p className="text-slate-500 text-xl font-bold bg-white inline-block px-8 py-2 rounded-2xl shadow-sm border border-slate-100">
             رحلة ممتعة مع المبرمجة آلاء 🚀
          </p>
        </div>

        {/* شبكة الكروت */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {lessons.map((lesson) => (
            <Link key={lesson.id} href={`/content/${lesson.path}`} className="group">
              <div className="bg-white p-8 rounded-[2.5rem] border-4 border-white shadow-xl flex flex-col h-full transition-all duration-300 hover:-translate-y-3 hover:rotate-2 hover:border-blue-200">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-16 h-16 ${lesson.color} rounded-[1.5rem] flex items-center justify-center text-3xl text-white shadow-lg transform group-hover:rotate-12 transition-transform`}>
                    {lesson.icon}
                  </div>
                  <span className="text-xs font-black text-slate-300 uppercase">Lesson {lesson.id}</span>
                </div>
                
                <h3 className="text-2xl font-black text-slate-800 mb-6 group-hover:text-blue-600 transition-colors">
                  {lesson.title}
                </h3>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-sm font-bold text-slate-400 group-hover:text-slate-900 transition-colors">ابدأ الآن</span>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${lesson.color} shadow-sm`}>
                    ←
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* قسم الاختبار النهائي */}
        <div className="mb-20 text-center">
            <div className="bg-blue-600 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden group border-4 border-white">
                <div className="relative z-10 text-center">
                    <div className="text-6xl mb-6 animate-bounce">📝</div>
                    <h2 className="text-4xl font-black text-white mb-6 tracking-tight">مستعدة للتحدي النهائي؟</h2>
                    <Link href="/exam" className="inline-block bg-yellow-400 text-slate-900 px-12 py-4 rounded-2xl font-black text-xl hover:scale-110 hover:bg-white transition-all shadow-xl active:scale-95">
                        دخول الاختبار الآن ⚡
                    </Link>
                </div>
            </div>
        </div>

        {/* التوقيع */}
        <footer className="text-center pt-10 border-t-2 border-slate-100">
          <Link href="/programmer" className="inline-flex flex-col items-center gap-4 group">
             <div className="w-20 h-20 rounded-[1.5rem] p-1 bg-white shadow-xl group-hover:rotate-6 transition-transform overflow-hidden border-2 border-slate-50">
                <img src="/image/1.jpeg" alt="Alaa" className="w-full h-full object-cover rounded-[1.3rem]" />
             </div>
             <span className="text-slate-900 font-black text-lg bg-yellow-300 px-6 py-1 rounded-full shadow-sm">
                بصمة المبرمجة آلاء محمود ✨
             </span>
          </Link>
        </footer>

      </div>
    </div>
  );
}