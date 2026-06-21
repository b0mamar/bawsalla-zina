import React from 'react';
import { BrainCircuit, Lightbulb, Heart, HelpCircle, Eye, Star, Zap } from 'lucide-react';
import { ResponseAnalysis } from '../types';

interface AIAnalysisProps {
  analysisResults: ResponseAnalysis[];
}

export default function AIAnalysis({ analysisResults }: AIAnalysisProps) {
  const getScoreMeta = (score: ResponseAnalysis['emotionalScore']) => {
    switch (score) {
      case 'high':
        return {
          bg: 'bg-emerald-50 border-emerald-100',
          indicator: 'bg-emerald-500',
          text: 'text-emerald-800',
          iconBg: 'bg-emerald-100 text-emerald-600',
          icon: Heart,
          meterWidth: 'w-full',
          percentageText: 'ارتباط عاطفي فائق (High)'
        };
      case 'medium':
        return {
          bg: 'bg-amber-50 border-amber-100',
          indicator: 'bg-amber-500',
          text: 'text-amber-800',
          iconBg: 'bg-amber-100 text-amber-600',
          icon: Zap,
          meterWidth: 'w-2/3',
          percentageText: 'قيمة تنافسية متحققة (Medium)'
        };
      case 'cautious':
      default:
        return {
          bg: 'bg-slate-50 border-slate-200',
          indicator: 'bg-slate-400',
          text: 'text-slate-800',
          iconBg: 'bg-slate-200 text-slate-600',
          icon: Eye,
          meterWidth: 'w-1/3',
          percentageText: 'حذر بحاجة لإقناع (Cautious)'
        };
    }
  };

  return (
    <div id="ai-analysis-section" className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm mb-8">
      
      {/* Title */}
      <div className="border-b border-slate-100 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-gradient-to-r from-cyan-50 to-blue-50 text-[#06B6D4] rounded-lg border border-cyan-100">
            <BrainCircuit className="w-5 h-5 text-[#06B6D4]" />
          </span>
          <h3 className="font-bold text-slate-900 text-lg font-sans">الذكاء الاصطناعي وتحليل دوافع المشاعر (Sentiment Mapping)</h3>
        </div>
        <p className="text-sm text-slate-500 mt-1 font-sans">
          يقوم الذكاء الاصطناعي للمنصة برربط نقرات واستطلاعات الأمهات بدوافعهن النفسية وتوجيهها تسويقياً
        </p>
      </div>

      {/* Grid representation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {analysisResults.map((item, idx) => {
          const meta = getScoreMeta(item.emotionalScore);
          const IconComponent = meta.icon;

          return (
            <div 
              id={`ai-analysis-card-${idx}`}
              key={idx} 
              className={`p-6 rounded-xl border flex flex-col justify-between transition-all duration-300 hover:shadow-md ${meta.bg}`}
            >
              <div>
                {/* Option Header & Pill Indicator */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-bold text-slate-800 text-xs bg-white px-3 py-1.5 rounded-lg shadow-sm border border-slate-150 font-sans">
                    إجابة: {item.option}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${meta.iconBg}`}>
                    <IconComponent className="w-4 h-4 shrink-0" />
                  </div>
                </div>

                {/* AI Classification */}
                <div className="mb-4">
                  <p className="text-[10px] text-slate-400 font-bold tracking-wider uppercase mb-1">تصنيف الذكاء الاصطناعي:</p>
                  <h4 className={`font-extrabold text-sm ${meta.text}`}>
                    {item.classification}
                  </h4>
                </div>

                {/* Emotional Meter Bar */}
                <div className="mb-4 bg-slate-200/50 h-2 rounded-full w-full overflow-hidden">
                  <div className={`h-full rounded-full ${meta.indicator} ${meta.meterWidth}`} />
                </div>
                <div className="text-[10px] text-slate-500 font-medium font-mono mb-4">
                  مقياس الارتباط: {meta.percentageText}
                </div>

                {/* Marketing Meaning */}
                <div className="space-y-1.5 pt-4 border-t border-slate-200/50">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">المعنى التسويقي والتوجيه التنافسي:</span>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {item.marketingMeaning}
                  </p>
                </div>
              </div>

              {/* Card Footer Micro Highlight */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-current text-amber-400 border-none" />
                  <span>دليل التسويق العاطفي لبث الأمل</span>
                </span>
                <span>Bawsala AI Engine v3.2</span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
