"use client";

export default function Lesson10() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* هيدر الدرس العاشر - اللون الذهبي الملكي للختام */}
        <div className="relative overflow-hidden bg-gradient-to-l from-amber-600 to-yellow-500 rounded-[2.5rem] p-8 md:p-12 shadow-2xl mb-10 text-white text-center">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
              الوحدة السادسة: المشروع النهائي
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">المشروع الختامي التطبيقي</h1>
            <p className="text-amber-50 text-lg max-w-2xl mx-auto leading-relaxed">
              حان الوقت لدمج كل مهاراتك البرمجية في مشروع واحد متكامل. مبروك وصولك لهذه المرحلة!
            </p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-20 -translate-y-20 blur-3xl"></div>
        </div>

        <div className="space-y-8">
          
          {/* قسم تعريف المشروع بتصميم البطاقة العائمة */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-2xl">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-3">ما هو مشروعنا اليوم؟</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  سنقوم بتصميم "نظام تقدير الطلاب الذكي". هذا البرنامج سيطلب اسم الطالب ودرجته، ثم يستخدم منطق البرمجة ليقرر النتيجة ويظهر رسالة تفاعلية للمستخدم.
                </p>
              </div>
            </div>
          </div>

          {/* شبكة خطوات التنفيذ - بنفس استايل الدروس السابقة */}
          <h3 className="text-2xl font-black text-slate-800 pr-4 mb-4">خطوات بناء تطبيقك:</h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="group bg-white p-6 rounded-3xl border-b-8 border-amber-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">✏️</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">مدخلات البيانات</h4>
              <p className="text-slate-500 text-sm leading-relaxed">تعريف المتغيرات لاستقبال "الاسم" و "الدرجة" من صناديق النصوص.</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-emerald-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">🧠</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">منطق التفرع</h4>
              <p className="text-slate-500 text-sm leading-relaxed">استخدام جملة If للتأكد من حالة النجاح (أكبر من أو يساوي 50).</p>
            </div>

            <div className="group bg-white p-6 rounded-3xl border-b-8 border-blue-500 shadow-sm hover:-translate-y-2 transition-all duration-300">
              <div className="text-3xl mb-4">📢</div>
              <h4 className="font-bold text-lg text-slate-800 mb-2">إظهار النتيجة</h4>
              <p className="text-slate-500 text-sm leading-relaxed">استخدام MsgBox لعرض النتيجة النهائية بشكل تفاعلي ومبهج.</p>
            </div>

          </div>

          {/* قسم محاكاة الكود الختامي */}
          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl border-t-8 border-amber-500">
             <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h4 className="text-amber-400 font-mono text-left" dir="ltr">Final Project Code:</h4>
                <span className="text-slate-500 text-xs bg-slate-800 px-3 py-1 rounded-full">SchoolSystem.vb</span>
             </div>
             
             <div className="font-mono text-sm md:text-base leading-loose text-left" dir="ltr">
                <p className="text-pink-500 font-bold">Dim <span className="text-white">score</span> As Integer = Val(txt_Score.Text)</p>
                <p className="text-pink-500 font-bold">Dim <span className="text-white">name</span> As String = txt_Name.Text</p>
                
                <p className="text-blue-400 mt-4">If <span className="text-white">score &gt;= 50</span> Then</p>
                <p className="text-emerald-400 ml-6">
                   MsgBox(<span className="text-white">"مبروك يا "</span> & name & <span className="text-white">" لقد نجحت!"</span>)
                </p>
                <p className="text-blue-400">Else</p>
                <p className="text-red-400 ml-6">
                   MsgBox(<span className="text-white">"حظاً أوفر يا "</span> & name)
                </p>
                <p className="text-blue-400">End If</p>
             </div>
          </div>

          {/* تذييل الصفحة مع زر الطباعة */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-200">
            <div className="flex items-center gap-3">
               <div className="w-4 h-4 bg-amber-500 rounded-full animate-bounce"></div>
               <p className="text-slate-500 font-medium font-bold italic">مبروك إتمام المنهج يا بطلة!</p>
            </div>
            <button 
              onClick={() => window.print()}
              className="w-full md:w-auto bg-amber-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-200 text-center"
            >
               طباعة المشروع الختامي 🎓
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}