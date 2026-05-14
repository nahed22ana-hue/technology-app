export default function Lesson4() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* الهيدر الاحترافي بتدرج لوني (أصفر وأورانج) يرمز للبيانات والذاكرة */}
        <div className="relative overflow-hidden bg-gradient-to-l from-amber-600 to-orange-500 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الأولى: أساسيات البرمجة
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">المتغيرات وأنواع البيانات</h1>
            <p className="text-amber-50 text-lg max-w-2xl leading-relaxed">
              تعلمي كيف تجعلين برنامجك "يتذكر" المعلومات! المتغيرات هي الصناديق التي يحفظ فيها البرنامج الأسماء والأرقام.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف المتغير بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-2xl">
                <span className="text-2xl">📦</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هو المتغير (Variable)؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  هو مكان محجوز في ذاكرة الكمبيوتر (RAM) نعطيه اسماً معيناً لنخزن فيه قيمة قد تتغير أثناء تشغيل البرنامج، مثل اسم المستخدم أو نتيجة عملية حسابية.
                </p>
              </div>
            </div>
          </div>

          {/* قسم أنواع البيانات بتصميم الشبكة التفاعلية */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">أهم أنواع البيانات في VB:</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-amber-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">ABC</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">النصوص (String)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">يستخدم لتخزين الكلمات والجمل مثل اسم الطالب أو عنوان المدرسة.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-blue-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">123</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">الأعداد الصحيحة (Integer)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">يستخدم لتخزين الأرقام التي لا تحتوي على كسور مثل العمر أو عدد الصفحات.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-emerald-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">1.5</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">الأعداد العشرية (Double)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">يستخدم للأرقام التي تحتوي على كسور عشرية مثل درجات الامتحان أو الأسعار.</p>
            </div>

          </div>

          {/* قسم قاعدة الإعلان عن المتغير (Dim) */}
          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl relative">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="text-slate-400 font-mono text-sm">Declaration_Rule.vb</div>
             </div>
             
             <div className="font-mono text-lg text-left space-y-4" dir="ltr">
                <p className="text-slate-500 italic">// الصيغة العامة للإعلان عن متغير:</p>
                <p className="text-white">
                   <span className="text-pink-500 font-bold">Dim</span> 
                   <span className="text-blue-300"> Variable_Name </span> 
                   <span className="text-pink-500 font-bold">As</span> 
                   <span className="text-yellow-400"> Data_Type </span>
                </p>
                
                <div className="mt-8 pt-6 border-t border-slate-800">
                   <p className="text-slate-500 italic mb-2">// مثال حقيقي:</p>
                   <p className="text-white">
                      <span className="text-pink-500">Dim</span> studentName <span className="text-pink-500">As</span> String <br/>
                      <span className="text-pink-500">Dim</span> studentAge <span className="text-pink-500">As</span> Integer
                   </p>
                </div>
             </div>
          </div>

          {/* تذييل الصفحة مع زر العودة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">أصبح لديكِ الآن مخزن لبيانات برنامجك!</p>
            <a href="/content" className="w-full md:w-auto bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}