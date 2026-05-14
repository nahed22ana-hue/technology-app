export default function Lesson8() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* هيدر الدرس بتدرج نيلي (Indigo) يوحي بالسرعة والتكرار */}
        <div className="relative overflow-hidden bg-gradient-to-l from-indigo-700 to-blue-600 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الرابعة: حلقات التكرار
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">حلقة التكرار For...Next</h1>
            <p className="text-indigo-50 text-lg max-w-2xl leading-relaxed">
              لماذا تكتبين الكود 100 مرة بينما يمكنكِ كتابته مرة واحدة؟ تعلمي كيف تجعلين البرنامج يكرر الأوامر بعدد محدد من المرات.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف التكرار بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-indigo-100 p-3 rounded-2xl">
                <span className="text-2xl">🔄</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هو التكرار (Looping)؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  هو تنفيذ كود معين لعدد محدد من المرات. جملة <span className="text-indigo-600 font-bold">For...Next</span> تُستخدم عندما نكون عارفين مسبقاً عدد المرات اللي عايزين نكرر فيها الأمر (مثلاً طباعة الأرقام من 1 لـ 10).
                </p>
              </div>
            </div>
          </div>

          {/* مكونات جملة For بتصميم الشبكة */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">العناصر الأساسية للحلقة:</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-indigo-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🏁</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">بداية الحلقة</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تحديد الرقم الذي سيبدأ منه العد (مثلاً i = 1).</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-blue-400 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🛑</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">نهاية الحلقة</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تحديد الرقم الذي سيتوقف عنده التكرار (To 10).</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-emerald-400 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🚶</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">الخطوة (Step)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">مقدار الزيادة في كل مرة (اختياري، الافتراضي هو 1).</p>
            </div>

          </div>

          {/* قسم محاكاة الكود (طباعة الأرقام الزوجية) */}
          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl">
             <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h4 className="text-indigo-400 font-mono text-left" dir="ltr">Loop Logic View:</h4>
                <span className="text-slate-500 text-xs bg-slate-800 px-3 py-1 rounded-full">Loop_Demo.vb</span>
             </div>
             
             <div className="font-mono text-sm md:text-base leading-loose text-left" dir="ltr">
                <p className="text-slate-500 italic mb-2">' كود لطباعة الأرقام الزوجية من 2 إلى 10</p>
                <p className="text-pink-500 font-bold">For <span className="text-white">i = 2</span> To <span className="text-white">10</span> Step <span className="text-white">2</span></p>
                
                <p className="text-white ml-6">
                   ListBox1.Items.Add(i)
                </p>
                
                <p className="text-pink-500 font-bold">Next</p>
             </div>
          </div>

          {/* معلومة ذكية */}
          <div className="bg-indigo-50 border-r-8 border-indigo-400 p-6 rounded-xl">
            <p className="text-indigo-800 font-bold italic underline">💡 لماذا i؟</p>
            <p className="text-indigo-900 mt-2">اعتاد المبرمجون استخدام حرف <span className="font-bold underline">i</span> كاختصار لكلمة <span className="font-bold italic underline">Index</span> أو عداد، لكن يمكنكِ استخدام أي اسم متغير آخر!</p>
          </div>

          {/* تذييل الصفحة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">وفري وقتك وجهدك باستخدام الحلقات!</p>
            <a href="/content" className="w-full md:w-auto bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}