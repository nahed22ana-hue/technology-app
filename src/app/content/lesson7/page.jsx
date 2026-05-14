export default function Lesson7() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* هيدر الدرس بتدرج لبني (Cyan) هادئ ومنظم */}
        <div className="relative overflow-hidden bg-gradient-to-l from-cyan-600 to-blue-500 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الثالثة: الجمل الشرطية
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">الاختيار باستخدام Select Case</h1>
            <p className="text-cyan-50 text-lg max-w-2xl leading-relaxed">
              عندما تكثر الاختيارات، تصبح Select Case هي الحل الأمثل! بدلاً من كتابة الكثير من جمل If، ننظم خياراتنا في حالات محددة.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف Select Case بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-cyan-100 p-3 rounded-2xl">
                <span className="text-2xl">📋</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">لماذا نستخدم Select Case؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  تستخدم للاختيار بين بدائل عديدة بناءً على قيمة "متغير واحد". هي تجعل الكود أسهل في القراءة والتعديل مقارنة بجمل <span className="text-cyan-600 font-bold">If...ElseIf</span> المتكررة.
                </p>
              </div>
            </div>
          </div>

          {/* مميزات Select Case بتصميم الشبكة */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border-r-8 border-cyan-500 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-2">أكثر تنظيماً ✨</h4>
              <p className="text-slate-500 text-sm">ترتب الكود بشكل عمودي واضح يسهل على أي مبرمج فهمه بسرعة.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border-r-8 border-blue-400 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-2">أداء أسرع 🚀</h4>
              <p className="text-slate-500 text-sm">في حالات الاختيارات الكثيرة، يكون تنفيذها برمجياً أحياناً أفضل من جمل If المتداخلة.</p>
            </div>
          </div>

          {/* قسم محاكاة الكود (مثال تقديرات الطلاب) */}
          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl">
             <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h4 className="text-cyan-400 font-mono text-left" dir="ltr">Case Selection View:</h4>
                <span className="text-slate-500 text-xs bg-slate-800 px-3 py-1 rounded-full">Grades_System.vb</span>
             </div>
             
             <div className="font-mono text-sm md:text-base leading-loose text-left" dir="ltr">
                <p className="text-pink-500 font-bold">Select Case <span className="text-white">grade</span></p>
                
                <p className="text-cyan-300 ml-6">Case <span className="text-white">85 To 100</span></p>
                <p className="text-slate-400 ml-12">result = <span className="text-emerald-400">"ممتاز"</span></p>
                
                <p className="text-cyan-300 ml-6">Case <span className="text-white">75 To 84</span></p>
                <p className="text-slate-400 ml-12">result = <span className="text-emerald-400">"جيد جداً"</span></p>
                
                <p className="text-cyan-300 ml-6">Case Else</p>
                <p className="text-slate-400 ml-12">result = <span className="text-emerald-400">"تحتاج لمذاكرة أكثر"</span></p>
                
                <p className="text-pink-500 font-bold">End Select</p>
             </div>
          </div>

          {/* معلومة إضافية */}
          <div className="bg-blue-50 border-r-8 border-blue-400 p-6 rounded-xl">
            <p className="text-blue-800 font-bold italic underline">💡 Case Else:</p>
            <p className="text-blue-900 mt-2">نستخدمها في النهاية لتغطية أي قيمة "لم نتوقعها" أو لم نكتب لها حالة خاصة، وهي تشبه <span className="font-bold text-cyan-700">Else</span> في جملة If.</p>
          </div>

          {/* تذييل الصفحة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">الآن كود برنامجك أصبح أكثر أناقة!</p>
            <a href="/content" className="w-full md:w-auto bg-cyan-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-cyan-700 transition-all shadow-lg shadow-cyan-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}