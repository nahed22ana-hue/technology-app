export default function Lesson2() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* الهيدر الاحترافي بتدرج لوني مختلف (أخضر زمردي) لتمييز الدرس */}
        <div className="relative overflow-hidden bg-gradient-to-l from-emerald-700 to-teal-600 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الأولى: أساسيات البرمجة
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">الكائنات والخصائص (Objects & Properties)</h1>
            <p className="text-emerald-100 text-lg max-w-2xl leading-relaxed">
              كل شيء في برنامجك هو "كائن"، ولكل كائن "صفات" تميزه. لنعرف كيف نتحكم في شكل عناصر برنامجنا!
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف الكائن بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-2xl">
                <span className="text-2xl">🎁</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هو الكائن (Object)؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  في لغة الفيجوال بيسك، الزر <span className="text-emerald-600 font-bold">(Button)</span> هو كائن، ومربع النص <span className="text-emerald-600 font-bold">(TextBox)</span> هو كائن، وحتى النموذج نفسه <span className="text-emerald-600 font-bold">(Form)</span> هو كائن.
                </p>
              </div>
            </div>
          </div>

          {/* قسم الخصائص بتصميم الشبكة التفاعلية */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">أشهر الخصائص التي نتحكم بها:</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-blue-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">📝</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">خاصية الاسم (Name)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">الاسم البرمجي للكائن الذي نستخدمه داخل الكود (مثل اسمك في البطاقة الشخصية).</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-pink-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🏷️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">خاصية النص (Text)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">الكلام الذي يظهر للمستخدم على الزر أو عنوان النافذة من الخارج.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-orange-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🎨</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">خاصية اللون (BackColor)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">نتحكم من خلالها في لون خلفية الكائن لنجعل تصميم البرنامج جذاباً.</p>
            </div>

          </div>

          {/* قسم محاكاة نافذة الخصائص */}
          <div className="bg-slate-800 rounded-[2rem] p-8 shadow-2xl">
             <h4 className="text-emerald-400 font-mono mb-6 text-left" dir="ltr">Properties Window Preview:</h4>
             <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between border-b border-slate-700 pb-2">
                   <span className="text-slate-400">Property</span>
                   <span className="text-slate-400">Value</span>
                </div>
                <div className="flex justify-between text-white">
                   <span className="text-emerald-300">Name</span>
                   <span>btn_Start</span>
                </div>
                <div className="flex justify-between text-white">
                   <span className="text-emerald-300">Text</span>
                   <span>اضغط هنا للبدء</span>
                </div>
                <div className="flex justify-between text-white">
                   <span className="text-emerald-300">ForeColor</span>
                   <span className="flex items-center gap-2">Blue <div className="w-3 h-3 bg-blue-500 rounded-full"></div></span>
                </div>
             </div>
          </div>

          {/* تذييل الصفحة مع زر العودة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">أنهيتِ الدرس الثاني بنجاح!</p>
            <a href="/content" className="w-full md:w-auto bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}