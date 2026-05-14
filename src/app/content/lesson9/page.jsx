export default function Lesson9() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* هيدر الدرس بتدرج وردي (Pink) ملفت وجذاب */}
        <div className="relative overflow-hidden bg-gradient-to-l from-pink-600 to-rose-500 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة الخامسة: التفاعل مع المستخدم
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">صناديق الحوار MsgBox</h1>
            <p className="text-pink-50 text-lg max-w-2xl leading-relaxed">
              اجعلي برنامجك يتواصل مع المستخدم! سنتعلم كيف نظهر رسائل الترحيب، التنبيه، أو حتى طلب التأكيد قبل تنفيذ أمر معين.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف MsgBox بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-pink-100 p-3 rounded-2xl">
                <span className="text-2xl">💬</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هي الـ MsgBox؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  هي اختصار لـ <span className="text-pink-600 font-bold">Message Box</span>، وهي نافذة صغيرة تظهر للمستخدم لإبلاغه بمعلومة (Information) أو تحذيره من خطأ (Critical) أو طرح سؤال عليه.
                </p>
              </div>
            </div>
          </div>

          {/* مكونات الرسالة بتصميم الشبكة */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">محتويات صندوق الرسالة:</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-pink-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">📝</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">نص الرسالة</h4>
              <p className="text-slate-500 text-sm leading-relaxed">المحتوى الأساسي الذي يقرأه المستخدم داخل النافذة.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-indigo-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">⚠️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">أيقونة التنبيه</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تحدد شكل الأيقونة (مثل علامة التعجب أو علامة الخطأ).</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-slate-800 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">📌</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">عنوان النافذة</h4>
              <p className="text-slate-500 text-sm leading-relaxed">النص الذي يظهر في شريط العنوان بالأعلى.</p>
            </div>

          </div>

          {/* قسم محاكاة الكود (رسالة ترحيب احترافية) */}
          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl">
             <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h4 className="text-pink-400 font-mono text-left" dir="ltr">MsgBox Syntax:</h4>
                <span className="text-slate-500 text-xs bg-slate-800 px-3 py-1 rounded-full">Interaction.vb</span>
             </div>
             
             <div className="font-mono text-sm md:text-base leading-loose text-left" dir="ltr">
                <p className="text-slate-500 italic mb-2">' أبسط طريقة لإظهار رسالة</p>
                <p className="text-white">MsgBox(<span className="text-emerald-400">"مرحباً بك في برنامجنا"</span>)</p>
                
                <div className="mt-6 pt-4 border-t border-slate-800">
                   <p className="text-slate-500 italic mb-2">' رسالة احترافية مع أيقونة وعنوان</p>
                   <p className="text-white">
                      MsgBox(<span className="text-emerald-400">"هل تريد الخروج؟"</span>, <span className="text-pink-400">vbQuestion + vbYesNo</span>, <span className="text-emerald-400">"تأكيد"</span>)
                   </p>
                </div>
             </div>
          </div>

          {/* محاكاة شكل الرسالة في الويندوز */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-xl max-w-sm mx-auto overflow-hidden">
             <div className="bg-slate-100 p-2 text-xs flex justify-between items-center border-b">
                <span>تنبيه من البرنامج</span>
                <span className="text-slate-400">✕</span>
             </div>
             <div className="p-6 flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">i</div>
                <p className="text-sm font-medium text-slate-700">تم حفظ البيانات بنجاح!</p>
             </div>
             <div className="bg-slate-50 p-3 flex justify-end">
                <button className="bg-white border px-6 py-1 text-xs rounded hover:bg-slate-100 shadow-sm transition-colors">موافق</button>
             </div>
          </div>

          {/* تذييل الصفحة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <p className="text-slate-500 font-medium">الآن برنامجك أصبح اجتماعياً ويتحدث مع الآخرين!</p>
            <a href="/content" className="w-full md:w-auto bg-pink-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-pink-700 transition-all shadow-lg shadow-pink-200 text-center">
               العودة للفهرس الرئيسي ←
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}