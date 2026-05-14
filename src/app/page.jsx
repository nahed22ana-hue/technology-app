import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcfdff]" dir="rtl">
      {/* الشريط العلوي - Navbar بألوان أهدى */}
      <nav className="bg-indigo-600 text-white p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">منصة التعلم الذكية ✨</h1>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-indigo-200">الرئيسية</Link>
            <Link href="/about" className="hover:text-indigo-200">حول المنصة</Link>
            <Link href="/content" className="hover:text-indigo-200 font-bold border-b-2 border-white">المحتوى</Link>
            <Link href="/exam" className="hover:text-indigo-200">الاختبارات</Link>
            <Link href="/programmer" className="hover:text-indigo-200">المبرمج</Link>
          </div>
        </div>
      </nav>

      {/* محتوى الصفحة الرئيسية */}
      <section className="text-center py-20 px-4">
        <h2 className="text-4xl font-extrabold text-indigo-900 mb-4">مرحباً بكِ في منصة تعلم البرمجة</h2>
        <p className="text-gray-500 mb-8 text-lg">خطوتكِ الأولى لاحتراف البرمجة وتطوير التطبيقات بأسلوب شيق ومبسط.</p>
        <Link href="/content" className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition shadow-lg inline-block">
          ابدأ التعلم الآن
        </Link>
      </section>

      {/* منطقة الأزرار الملونة الجديدة */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h3 className="text-2xl font-bold text-center text-indigo-800 mb-10 border-b-2 border-indigo-100 pb-2 w-fit mx-auto">
          استكشفي المنصة
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* زر حول المنصة */}
          <Link href="/about" className="group">
            <div className="bg-amber-400 p-10 rounded-[2.5rem] shadow-md text-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:bg-amber-500 h-full flex flex-col items-center justify-center border-4 border-white">
              <span className="text-4xl mb-3">🏠</span>
              <h4 className="font-bold text-white text-xl">حول المنصة</h4>
            </div>
          </Link>

          {/* زر الفهرس */}
          <Link href="/content" className="group">
            <div className="bg-cyan-400 p-10 rounded-[2.5rem] shadow-md text-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:bg-cyan-500 h-full flex flex-col items-center justify-center border-4 border-white">
              <span className="text-4xl mb-3">📚</span>
              <h4 className="font-bold text-white text-xl">الفهرس</h4>
            </div>
          </Link>

          {/* زر الاختبار */}
          <Link href="/exam" className="group">
            <div className="bg-rose-400 p-10 rounded-[2.5rem] shadow-md text-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:bg-rose-500 h-full flex flex-col items-center justify-center border-4 border-white">
              <span className="text-4xl mb-3">📝</span>
              <h4 className="font-bold text-white text-xl">الاختبار</h4>
            </div>
          </Link>

          {/* زر المبرمج */}
          <Link href="/programmer" className="group">
            <div className="bg-violet-500 p-10 rounded-[2.5rem] shadow-md text-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:bg-violet-600 h-full flex flex-col items-center justify-center border-4 border-white">
              <span className="text-4xl mb-3">👩‍💻</span>
              <h4 className="font-bold text-white text-xl">المبرمج</h4>
            </div>
          </Link>

        </div>
      </section>
    </main>
  );
}