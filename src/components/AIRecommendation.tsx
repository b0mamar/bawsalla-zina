import React, { useState } from 'react';
import { Sparkles, ArrowLeft, CheckCircle2, MessageSquare, Compass, Send, Check } from 'lucide-react';
import { AIAdvice } from '../types';

interface AIRecommendationProps {
  advice: AIAdvice;
  onNavigateToLeads?: () => void;
}

export default function AIRecommendation({ advice, onNavigateToLeads }: AIRecommendationProps) {
  const [checkedItems, setCheckedItems] = useState<{ [key: number]: boolean }>({});
  const [draftMessageSent, setDraftMessageSent] = useState(false);
  const [draftText, setDraftText] = useState(
    'مرحباً بالصحفية الكريمة، بناءً على توصيات لوحة القياس لبوصلة كاست، نرجو تخصيص المساحة الكبرى في الحلقة القادمة لـ "التعامل مع فرط الحركة والتشتت" واستضافة الأخصائية النفسية لإبداء الحلول السلوكية للأهالي.'
  );

  const toggleCheck = (idx: number) => {
    setCheckedItems(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setDraftMessageSent(true);
    setTimeout(() => setDraftMessageSent(false), 4000);
  };

  return (
    <div id="ai-recommendation-section" className="p-6 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950 text-white rounded-xl border border-slate-800 shadow-xl relative overflow-hidden mb-8">
      {/* Visual background lights */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header section with branding */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-5 mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-400/15 border border-cyan-400/30 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🤖</span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#06B6D4] font-mono">رؤية بوصلة كاست التلقائية</span>
            <h3 className="text-lg font-extrabold text-white font-sans">رؤية Bawsala Cast الذكية وملخص الاستشاري</h3>
          </div>
        </div>
        <div className="bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 font-sans">
          <Sparkles className="w-4 h-4 animate-pulse stroke-[2.5]" />
          <span>توصيات الذكاء الاصطناعي نشطة</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        
        {/* Main Advisory Left side (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Exact text required by user */}
          <div className="bg-slate-900/60 p-5 rounded-lg border border-slate-800 leading-relaxed text-sm font-sans">
            <h4 className="text-yellow-400 font-bold text-xs mb-2.5 flex items-center gap-1.5 leading-none">
              <span>📊 التحليل الموضوعي لقالب التفاعل:</span>
            </h4>
            <p className="text-slate-200 leading-relaxed font-light text-base">
              {advice.insightText}
            </p>
          </div>

          {/* Actionable recommendations list */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-4 uppercase font-sans">التوصيات العملية الفورية (اضغط لوضع علامة المكتمل):</h4>
            
            <div className="space-y-3.5">
              {advice.recommendations.map((rec, idx) => {
                const isChecked = checkedItems[idx] || false;
                return (
                  <div 
                    key={idx}
                    onClick={() => toggleCheck(idx)}
                    className={`p-4 rounded-lg border transition-all cursor-pointer flex gap-3.5 items-start font-sans ${
                      isChecked 
                        ? 'bg-slate-900/40 border-slate-800 text-slate-500 line-through' 
                        : 'bg-emerald-950/20 border-emerald-500/30 text-white hover:bg-emerald-950/35 hover:-translate-x-0.5'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                      isChecked 
                        ? 'bg-emerald-500 border-emerald-500' 
                        : 'border-slate-600 bg-slate-900'
                    }`}>
                      {isChecked && <Check className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-relaxed">{rec}</p>
                      {idx === 0 && !isChecked && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onNavigateToLeads) onNavigateToLeads();
                          }}
                          className="mt-2 text-xs font-bold text-[#06B6D4] flex items-center gap-1 hover:underline font-sans"
                        >
                          <span>عرض قائمة العملاء المحتملين الـ 12</span>
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Dynamic Sandbox Utility: Quick script request */}
        <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-[#06B6D4]" />
              <h5 className="font-bold text-xs text-white font-sans">تعديل السيناريو للحلقة التالية</h5>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-4 font-sans">
              أرسل طلباً لصاحب البودكاست في بوصلة كاست لتبني توصية التعديل (فرط الحركة وتشتت الانتباه) فورياً.
            </p>

            <form onSubmit={handleSendDraft} className="space-y-3">
              <textarea
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-3 rounded-lg text-xs focus:outline-none focus:border-[#06B6D4] transition-colors leading-relaxed font-sans"
                placeholder="أرسل تحديثاً للمعد..."
              />
              <button
                type="submit"
                disabled={draftMessageSent}
                className={`w-full p-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 duration-200 ${
                  draftMessageSent 
                    ? 'bg-emerald-500 text-slate-950' 
                    : 'bg-[#06B6D4] text-white hover:bg-[#0891B2]'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span className="font-sans">{draftMessageSent ? 'تم الإرسال لمنتجي حلقة أرسلان!' : 'إرسال التعديل للصحفي والمعد'}</span>
              </button>
            </form>
          </div>

          <div className="mt-5 pt-3.5 border-t border-slate-800 text-[10px] text-slate-500 leading-normal font-sans">
            * هذا التعديل يضمن تحسين كفاءة الحلقة وتوفير المحتوى المتخصص للأهالي في حلقة كاملة مقبلة بناءً على رغبة 85% من مستمعيكم.
          </div>
        </div>

      </div>

    </div>
  );
}
