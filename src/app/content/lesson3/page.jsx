export default function Lesson3() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* الهيدر الاحترافي بتدرج لوني (بنفسجي وأرجواني) يرمز للتفاعل والذكاء */}
        <div className="relative overflow-hidden bg-gradient-to-l from-purple-700 to-pink-600 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الأولى: أساسيات البرمجة
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">الأحداث وكتابة الكود (Events)</h1>
            <p className="text-purple-100 text-lg max-w-2xl leading-relaxed">
              الآن سنمنح برنامجك "حياة"! سنتعلم كيف نجعل الكائنات تستجيب لأفعال المستخدم مثل الضغط أو التحريك.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف الحدث بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-2xl">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هو الحدث (Event)؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  هو فعل يقوم به المستخدم، وينتظر البرنامج رداً عليه. مثلما تدق الجرس (حدث) فيفتح لك صاحب البيت الباب (استجابة). في البرمجة، الحدث الأشهر هو <span className="text-purple-600 font-bold">Click</span>.
                </p>
              </div>
            </div>
          </div>

          {/* قسم أنواع الأحداث بتصميم الشبكة التفاعلية */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">أشهر الأحداث في Visual Basic:</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-purple-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🖱️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">الضغط (Click)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">يحدث عندما يقوم المستخدم بالضغط مرة واحدة بالفأرة على الزر أو الكائن.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-indigo-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🖱️🖱️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">الضغط المزدوج (DoubleClick)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">يحدث عندما يضغط المستخدم مرتين سريعتين متتاليتين على الكائن.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-pink-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">⌨️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">تغيير النص (TextChanged)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">يحدث بمجرد أن يكتب المستخدم أي حرف جديد داخل مربع النص (TextBox).</p>
            </div>

          </div>

          {/* قسم محاكاة كتابة الكود داخل نافذة الكود */}
          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl">
             <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h4 className="text-purple-400 font-mono text-left" dir="ltr">Code Editor View:</h4>
                <span className="text-slate-500 text-xs bg-slate-800 px-3 py-1 rounded-full">Form1.vb</span>
             </div>
             
             <div className="font-mono text-sm md:text-base leading-loose text-left" dir="ltr">
                <p className="text-slate-500 italic mb-2">' معالج حدث الضغط على الزر</p>
                <p className="text-blue-400">Private Sub <span className="text-yellow-400">Button1_Click</span>(...)</p>
                <p className="text-white ml-6">
                   Label1.Text = <span className="text-emerald-400">"تم تفعيل الكود بنجاح!"</span>
                </p>
                <p className="text-white ml-6">
                   Me.BackColor = Color.<span className="text-indigo-400">LightBlue</span>
                </p>
                <p className="text-blue-400">End Sub</p>
             </div>
          </div>

          {/* تذييل الصفحة مع زر العودة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <div className="flex items-center gap-3">
               <div className="w-4 h-4 bg-purple-500 rounded-full animate-ping"></div>
               <p className="text-slate-500 font-medium">أنتِ الآن تفهمين كيف تتحكمين في البرنامج!</p>
            </div>
            <a href="/content" className="w-full md:w-auto bg-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}