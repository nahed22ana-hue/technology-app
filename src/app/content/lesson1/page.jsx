export default function Lesson1() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* الهيدر الاحترافي بتدرج لوني */}
        <div className="relative overflow-hidden bg-gradient-to-l from-blue-700 to-indigo-600 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الأولى: أساسيات البرمجة
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">بيئة التطوير Visual Studio</h1>
            <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
              رحلتك لبرمجة أول تطبيق لك تبدأ من هنا! سنتعرف على "الورشة" التي سنبني فيها تطبيقاتنا.
            </p>
          </div>
          {/* لمسة فنية خلف الهيدر */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف الـ IDE بتصميم "البطاقة العائمة" */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-2xl">
                <span className="text-2xl">💻</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هي بيئة الـ IDE؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  تخيل المبرمج كأنه مهندس يحتاج لمكتب للرسم وأدوات للبناء. الـ <span className="text-blue-600 font-bold">IDE</span> هي المكتب المتكامل الذي يجمع لك أدوات التصميم، وكتابة الكود، واختبار البرنامج في مكان واحد بدلاً من استخدام برامج منفصلة.
                </p>
              </div>
            </div>
          </div>

          {/* قسم الأدوات بتصميم "الشبكة التفاعلية" */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">أهم 3 نوافذ ستقابلها:</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-emerald-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🛠️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">صندوق الأدوات (Toolbox)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">المكان الذي تختار منه الأزرار، مربعات النصوص، والصور لتضعها في برنامجك.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-purple-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🎨</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">نافذة الخصائص (Properties)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تتحكم في "شخصية" كل أداة؛ مثل تغيير لون الزر، حجم الخط، أو العنوان المكتوب.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-amber-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">📂</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">مستكشف الحل (Solution)</h4>
              <p className="text-slate-500 text-sm leading-relaxed">خريطة مشروعك التي تعرض لك كل الملفات والصفحات التي يتكون منها برنامجك.</p>
            </div>

          </div>

          {/* قسم الكود (محاكاة شكل الكود الحقيقي) */}
          <div className="bg-slate-900 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group">
             <div className="flex gap-2 mb-4 border-b border-slate-700 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-slate-500 text-xs mr-auto font-mono">VB_Project.vb</span>
             </div>
             <pre className="font-mono text-blue-300 text-sm md:text-base overflow-x-auto text-left" dir="ltr">
                <code>
                  <span className="text-pink-500">Public Class</span> Form1 <br/>
                  &nbsp;&nbsp;<span className="text-slate-500">' هذا هو المكان الذي نكتب فيه الأوامر</span> <br/>
                  &nbsp;&nbsp;<span className="text-pink-500">Private Sub</span> Button1_Click(...) <br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;MsgBox(<span className="text-emerald-400">"أهلاً بك في أول برنامج لك!"</span>) <br/>
                  &nbsp;&nbsp;<span className="text-pink-500">End Sub</span> <br/>
                  <span className="text-pink-500">End Class</span>
                </code>
             </pre>
          </div>

          {/* تذييل الصفحة مع زر العودة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">هل أنتِ مستعدة للدرس القادم؟</p>
            <a href="/content" className="w-full md:w-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}