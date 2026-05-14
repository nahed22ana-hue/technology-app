import Link from 'next/link';

export default function ProgrammerPage() {
  return (
    <div className="min-h-screen bg-[#fdf2f8] py-12 px-6" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* بطاقة التعريف الرئيسية بتصميم مطور */}
        <div className="bg-white/80 backdrop-blur-md rounded-[3rem] shadow-[0_20px_50px_rgba(244,114,182,0.15)] overflow-hidden border border-rose-50">
          {/* خلفية الهيدر بتدرج لوني ناعم */}
          <div className="h-48 bg-gradient-to-r from-rose-400bg violet-500 p-10 to-indigo-500 relative">
            <div className="absolute inset-0 opacity-20 pattern-dots"></div>
          </div>
          
          <div className="px-8 pb-12">
            <div className="relative -mt-24 mb-6 flex justify-center">
              {/* إطار الصورة الشخصية */}
              <div className="p-3 bg-white rounded-full shadow-2xl">
                <img 
                  src="/image/1.jpeg" 
                  alt="الاء محمود علي" 
                  className="w-44 h-44 rounded-full object-cover border-4 border-rose-100 shadow-inner"
                />
                <div className="absolute bottom-4 right-[38%] bg-rose-500 text-white p-2 rounded-full border-4 border-white animate-bounce">
                   ✨
                </div>
              </div>
            </div>

            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-3 tracking-tight">الاء محمود علي</h1>
              <div className="inline-block px-6 py-2 bg-rose-50 text-rose-600 rounded-full font-bold text-lg mb-8 border border-rose-100">
                مبرمجة المنصة ومطورة واجهات المستخدم 👩‍💻
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto text-right">
                <div className="p-6 bg-white rounded-[2rem] border border-rose-50 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-xs text-rose-300 font-bold uppercase mb-2 tracking-widest">المرحلة الدراسية</p>
                  <p className="font-bold text-slate-700 text-xl">الفرقة الثالثة</p>
                  <p className="text-slate-500">قسم تكنولوجيا التعليم</p>
                </div>
                <div className="p-6 bg-white rounded-[2rem] border border-rose-50 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-xs text-rose-300 font-bold uppercase mb-2 tracking-widest">التخصص الأكاديمي</p>
                  <p className="font-bold text-slate-700 text-xl">شعبة معلم حاسب آلي</p>
                  <p className="text-slate-500">جامعة عين شمس - كلية التربية النوعية</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* قسم التواصل والإشراف */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          
          {/* روابط التواصل بستايل الكبسولة */}
          <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-rose-100/50 border border-rose-50">
            <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-rose-400 rounded-full"></span>
              تواصل معي
            </h2>
            <div className="space-y-5">
              <a href="https://wa.me/201007838874" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-between p-5 bg-emerald-50/50 text-emerald-700 rounded-2xl hover:scale-105 transition-all font-bold border border-emerald-100">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">📱</span>
                  <span>واتساب</span>
                </div>
                <span className="text-sm opacity-60">01007838874</span>
              </a>
              <a href="https://www.facebook.com/share/19qmbWkbnc/" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-between p-5 bg-blue-50/50 text-blue-700 rounded-2xl hover:scale-105 transition-all font-bold border border-blue-100">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">🔵</span>
                  <span>فيسبوك</span>
                </div>
                <span className="text-sm opacity-60 italic">Alaa Mahmoud</span>
              </a>
            </div>
          </div>

          {/* قسم الإشراف بتصميم Dark Mode أنيق */}
          <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-indigo-500"></div>
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-emerald-400 rounded-full"></span>
              تحت إشراف
            </h2>
            <div className="space-y-8">
              <div className="group flex items-center gap-5 p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="w-14 h-14 bg-emerald-500/20 rounded-[1.2rem] flex items-center justify-center text-3xl shadow-inner border border-emerald-500/30">👩‍🏫</div>
                <div>
                  <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-1">الأستاذ الدكتور</p>
                  <p className="text-xl font-black group-hover:text-emerald-300 transition-colors">امل حسان</p>
                </div>
              </div>
              <div className="group flex items-center gap-5 p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="w-14 h-14 bg-indigo-500/20 rounded-[1.2rem] flex items-center justify-center text-3xl shadow-inner border border-indigo-500/30">👨‍🏫</div>
                <div>
                  <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-1">الأستاذ الدكتور</p>
                  <p className="text-xl font-black group-hover:text-indigo-300 transition-colors">محمد عادل</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* زر العودة اللطيف */}
        <div className="mt-16 text-center">
          <Link href="/" className="group inline-flex items-center gap-3 bg-white text-slate-800 px-12 py-5 rounded-full font-black shadow-lg hover:shadow-rose-200/50 hover:-translate-y-1 transition-all border border-rose-50">
             <span>العودة للرئيسية</span>
             <span className="group-hover:rotate-12 transition-transform text-xl">🏠</span>
          </Link>
        </div>
      </div>
    </div>
  );
}