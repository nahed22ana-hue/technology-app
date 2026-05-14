export default function Lesson6() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* هيدر الدرس بتدرج أحمر قوي يرمز لاتخاذ القرارات */}
        <div className="relative overflow-hidden bg-gradient-to-l from-red-700 to-rose-500 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الثالثة: الجمل الشرطية
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">التفرع باستخدام If Statement</h1>
            <p className="text-red-50 text-lg max-w-2xl leading-relaxed">
              تعلمي كيف تجعلين برنامجك يتخذ قرارات ذكية! "إذا" تحقق الشرط، نفذ أمراً معيناً، وإلا فافعل شيئاً آخر.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف الجملة الشرطية بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-red-100 p-3 rounded-2xl">
                <span className="text-2xl">🤔</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هو التفرع (Branching)؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  هو قدرة البرنامج على اختيار مسار من عدة مسارات. مثلما نقول للطالب: <span className="text-red-600 font-bold">"إذا"</span> كانت درجتك أكبر من 50، فأنت ناجح، <span className="text-red-600 font-bold">"وإلا"</span> فأنت راسب.
                </p>
              </div>
            </div>
          </div>

          {/* أنواع جملة If بتصميم الشبكة التفاعلية */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">أشكال جملة If الشرطية:</h3>
          <div className="grid md:grid-cols-2 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-red-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">☝️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">If...Then</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تستخدم عندما يكون هناك أمر واحد فقط سيتم تنفيذه إذا تحقق الشرط.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-slate-800 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">✌️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">If...Then...Else</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تستخدم للاختيار بين مسارين (نفذ الأول إذا نجح الشرط، أو الثاني إذا فشل).</p>
            </div>

          </div>

          {/* قسم محاكاة كتابة الكود داخل نافذة الكود */}
          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl">
             <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h4 className="text-red-400 font-mono text-left" dir="ltr">Decision Logic View:</h4>
                <span className="text-slate-500 text-xs bg-slate-800 px-3 py-1 rounded-full">Grading_System.vb</span>
             </div>
             
             <div className="font-mono text-sm md:text-base leading-loose text-left" dir="ltr">
                <p className="text-pink-500 font-bold">If <span className="text-white">degree &gt;= 50</span> Then</p>
                <p className="text-emerald-400 ml-6">
                   MsgBox(<span className="text-white">"مبروك.. أنت ناجح!"</span>)
                </p>
                <p className="text-pink-500 font-bold">Else</p>
                <p className="text-red-400 ml-6">
                   MsgBox(<span className="text-white">"للأسف.. حاول مرة أخرى"</span>)
                </p>
                <p className="text-pink-500 font-bold">End If</p>
             </div>
          </div>

          {/* نصيحة للمبرمجين */}
          <div className="bg-red-50 border-r-8 border-red-400 p-6 rounded-xl">
            <p className="text-red-800 font-bold italic">💡 ملاحظة تقنية:</p>
            <p className="text-red-900 mt-2">لا تنسي أبداً إغلاق جملة If بكلمة <span className="font-bold">End If</span>، وإلا سيعترض البرنامج ولن يعمل!</p>
          </div>

          {/* تذييل الصفحة مع زر العودة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">برنامجك أصبح قادراً على التفكير الآن!</p>
            <a href="/content" className="w-full md:w-auto bg-red-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}