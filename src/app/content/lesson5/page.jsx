export default function Lesson5() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* هيدر الدرس بتدرج برتقالي حيوي */}
        <div className="relative overflow-hidden bg-gradient-to-l from-orange-600 to-amber-500 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الثانية: معالجة البيانات
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">العمليات الحسابية والمنطقية</h1>
            <p className="text-orange-50 text-lg max-w-2xl leading-relaxed">
              كيف يفكر الكمبيوتر؟ سنتعلم اليوم كيف نجري العمليات الحسابية ونقارن بين الأرقام لاتخاذ القرارات.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم العمليات الحسابية بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-2xl">
                <span className="text-2xl">➕</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">أولاً: العمليات الحسابية</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  يستخدم الفيجوال بيسك الرموز التقليدية للحساب: <span className="font-bold text-orange-600">(+ , - , * , /)</span>. بالإضافة إلى الأسس باستخدام رمز <span className="font-bold text-orange-600">(^)</span>.
                </p>
              </div>
            </div>
          </div>

          {/* شبكة المعاملات المنطقية */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">ثانياً: معاملات المقارنة (Logic):</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-orange-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">⚖️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">المساواة (=)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تستخدم للتأكد من أن القيمة الأولى تساوي تماماً القيمة الثانية.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-red-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🚫</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">عدم المساواة (&lt;&gt;)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تستخدم للتحقق من أن القيمتين مختلفتان (لا تساوي).</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-blue-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">📈</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">أكبر وأصغر (&gt; , &lt;)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تستخدم لمقارنة الأحجام والأرقام (مثلاً: هل الدرجة أكبر من 50؟).</p>
            </div>

          </div>

          {/* قسم ترتيب الأولويات (محاكاة سبورة تعليمية) */}
          <div className="bg-slate-800 rounded-[2rem] p-8 shadow-2xl border-4 border-slate-700">
             <h4 className="text-orange-400 font-bold mb-4">💡 قاعدة ترتيب الأولويات:</h4>
             <ul className="space-y-4 text-slate-200 list-decimal pr-6 font-medium">
                <li>الأقواس أولاً <span className="text-slate-500">( )</span></li>
                <li>الأسس <span className="text-orange-300">^</span></li>
                <li>الضرب والقسمة <span className="text-orange-300">* /</span></li>
                <li>الجمع والطرح <span className="text-orange-300">+ -</span></li>
             </ul>
          </div>

          {/* مثال برمجي */}
          <div className="bg-slate-900 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group">
             <pre className="font-mono text-orange-300 text-sm md:text-base text-left" dir="ltr">
                <code>
                  <span className="text-slate-500">' مثال لحساب مساحة مستطيل</span> <br/>
                  <span className="text-pink-500">Dim</span> width <span className="text-pink-500">As Integer</span> = 10 <br/>
                  <span className="text-pink-500">Dim</span> height <span className="text-pink-500">As Integer</span> = 5 <br/>
                  <span className="text-pink-500">Dim</span> area <span className="text-pink-500">As Integer</span> <br/>
                  <br/>
                  area = width * height <br/>
                  MsgBox(<span className="text-emerald-400">"المساحة تساوي: "</span> & area)
                </code>
             </pre>
          </div>

          {/* تذييل الصفحة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">برنامجك أصبح قادراً على الحساب الآن!</p>
            <a href="/content" className="w-full md:w-auto bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-lg text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}