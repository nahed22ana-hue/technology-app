"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function ExamPage() {
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    { q: "ما هي لغة البرمجة التي نستخدمها في هذا المنهج؟", a: ["Visual Basic", "Python", "Java", "C++"], correct: 0 },
    { q: "أي خاصية تستخدم لتغيير النص الظاهر على الزر؟", a: ["Name", "Text", "Color", "Font"], correct: 1 },
    { q: "ما هو الرمز المستخدم لعملية الضرب؟", a: ["+", "-", "x", "*"], correct: 3 },
    { q: "قاعدة Select Case تستخدم لـ:", a: ["التكرار", "تعريف متغير", "تعدد المسارات", "حذف كود"], correct: 2 },
    { q: "نوع البيانات المناسب لتخزين اسم الطالب هو:", a: ["Integer", "Boolean", "String", "Double"], correct: 2 },
    { q: "تستخدم For...Next في:", a: ["اتخاذ القرار", "الحلقات التكرارية", "صناديق الحوار", "الجمع"], correct: 1 },
    { q: "الأمر MsgBox يستخدم لـ:", a: ["إظهار رسالة", "إدخال نص", "إغلاق البرنامج", "تغيير اللون"], correct: 0 },
    { q: "المتغير من النوع Boolean يحتمل قيمتين هما:", a: ["1 و 2", "True و False", "A و B", "صح و خطأ"], correct: 1 },
    { q: "أي أداة تستخدم لاستقبال نص طويل من المستخدم؟", a: ["Label", "Button", "TextBox", "PictureBox"], correct: 2 },
    { q: "نهاية كود قاعدة If Statement هي:", a: ["End", "End If", "Next", "Stop"], correct: 1 },
  ];

  const handleSelect = (qIndex, aIndex) => {
    // لو السؤال متجاوب عليه قبل كدة، ارفضي التغيير فوراً
    if (userAnswers[qIndex] !== undefined) return;

    setUserAnswers({ ...userAnswers, [qIndex]: aIndex });
  };

  const handleSubmit = () => {
    let currentScore = 0;
    questions.forEach((question, index) => {
      if (userAnswers[index] === question.correct) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f0f7ff] py-12 px-6 font-sans" dir="rtl">
      <div className="max-w-3xl mx-auto">
        
        {!submitted ? (
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border-4 border-white">
            <header className="text-center mb-12">
              <div className="text-5xl mb-4 animate-bounce">🎯</div>
              <h1 className="text-4xl font-black text-slate-800 mb-2">تحدي المبرمجين الذكي 🚀</h1>
              <p className="text-rose-500 font-bold bg-rose-50 inline-block px-4 py-1 rounded-full text-sm mt-2">
                انتبهي: لا يمكن تغيير الإجابة بعد اختيارها!
              </p>
            </header>

            {questions.map((item, qIndex) => {
              const answeredIndex = userAnswers[qIndex];
              const isAnswered = answeredIndex !== undefined;

              return (
                <div key={qIndex} className={`mb-10 p-8 rounded-[2.5rem] border-4 transition-all duration-500 ${isAnswered ? 'bg-white border-slate-100 opacity-90' : 'bg-slate-50 border-transparent shadow-sm hover:bg-white hover:border-blue-100'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <span className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black shadow-md transition-colors ${isAnswered ? 'bg-slate-400' : 'bg-blue-600'} text-white`}>
                      {qIndex + 1}
                    </span>
                    <p className="text-xl md:text-2xl font-black text-slate-800 leading-tight">{item.q}</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {item.a.map((option, aIndex) => {
                      const isThisOptionSelected = answeredIndex === aIndex;
                      const isCorrectOption = aIndex === item.correct;
                      
                      // تحديد الستايل بناءً على حالة السؤال
                      let btnStyle = "bg-white border-slate-100 text-slate-600 hover:bg-blue-50 hover:border-blue-200";
                      
                      if (isAnswered) {
                        if (isThisOptionSelected) {
                          btnStyle = isCorrectOption 
                            ? "bg-emerald-500 border-emerald-200 text-white shadow-lg ring-4 ring-emerald-100" 
                            : "bg-rose-500 border-rose-200 text-white shadow-lg ring-4 ring-rose-100";
                        } else if (isCorrectOption) {
                          // إظهار الإجابة الصحيحة حتى لو الطالب غلط
                          btnStyle = "bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60";
                        } else {
                          btnStyle = "bg-slate-50 border-transparent text-slate-300 cursor-not-allowed";
                        }
                      }

                      return (
                        <button
                          key={aIndex}
                          disabled={isAnswered}
                          onClick={() => handleSelect(qIndex, aIndex)}
                          className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-right font-bold text-lg ${btnStyle}`}
                        >
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                            ${isThisOptionSelected ? 'bg-white border-white text-current' : 'bg-slate-100 border-slate-200 text-transparent'}`}>
                            {isThisOptionSelected && (isCorrectOption ? '✓' : '✕')}
                          </div>
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <button 
              onClick={handleSubmit}
              disabled={Object.keys(userAnswers).length < 10}
              className={`w-full py-6 rounded-[2rem] font-black text-2xl shadow-2xl transition-all
                ${Object.keys(userAnswers).length < 10 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 animate-pulse'
                }`}
            >
              🎉 النتيجة النهائية 🎉
            </button>
          </div>
        ) : (
          /* قسم النتيجة (يبقى كما هو أو بلمسة إضافية) */
          <div className="bg-white p-12 rounded-[4rem] shadow-2xl text-center animate-in zoom-in duration-500">
            <div className="text-8xl mb-8 leading-none">{score >= 8 ? '👑' : '📚'}</div>
            <h2 className="text-4xl font-black text-slate-800 mb-2">انتهى التحدي!</h2>
            <div className="my-10 p-10 bg-indigo-50 rounded-[3rem] border-4 border-indigo-100 inline-block">
              <p className="text-8xl font-black text-indigo-600">{score}<span className="text-3xl text-indigo-300">/10</span></p>
            </div>
            <div className="flex flex-col gap-4 max-w-sm mx-auto">
              <button onClick={() => {setSubmitted(false); setUserAnswers({});}} className="bg-blue-600 text-white py-5 rounded-3xl font-black text-xl hover:shadow-xl transition-all">إعادة المحاولة 🔄</button>
              <Link href="/" className="bg-slate-100 text-slate-600 py-5 rounded-3xl font-black text-xl hover:bg-slate-200">العودة للرئيسية 🏠</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}