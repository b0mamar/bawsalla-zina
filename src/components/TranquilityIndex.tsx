import React from 'react';
import { ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { SentimentPollData } from '../types';

interface TranquilityIndexProps {
  pollResults: SentimentPollData[];
}

export default function TranquilityIndex({ pollResults }: TranquilityIndexProps) {
  // Sum up Tranquility + Search options
  const targetResultsOfGreenType = pollResults.filter(
    item => item.option.includes('طمأنينة') || item.option.includes('أبحث عنه لطفلي')
  );
  
  const greenTotalPercentage = targetResultsOfGreenType.reduce((sum, item) => sum + item.percentage, 0);

  // SVG parameters for standard donut
  const size = 180;
  const radius = 70;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;

  // Let's compute custom dasharrays for slices
  // In our mockup, let's represent the slices in the donut circle:
  // Slice 1: 55% green-1 (#10B981)
  // Slice 2: 30% green-2 (#34D399)
  // Slice 3: 10% yellow (#FBBF24)
  // Slice 4: 5% gray (#94A3B8)
  
  let currentOffset = 0;
  
  const formattedSlices = pollResults.map((item) => {
    // Percentage to stroke dash offset
    const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
    const strokeDashoffset = currentOffset;
    currentOffset -= (item.percentage / 100) * circumference;
    
    // Check if it belongs to success green
    const isSuccessGreen = item.option.includes('طمأنينة') || item.option.includes('أبحث عنه لطفلي');

    return {
      ...item,
      strokeDasharray,
      strokeDashoffset,
      isSuccessGreen
    };
  });

  return (
    <div id="tranquility-index-section" className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
      {/* Title */}
      <div className="border-b border-slate-100 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <h3 className="font-bold text-slate-900 text-lg font-sans">مؤشر الطمأنينة والاستجابة</h3>
        </div>
        <p className="text-sm text-slate-500 mt-1 font-sans">
          نتيجة استطلاعات المستمعات التفاعلية داخل حلقة البودكاست
        </p>
      </div>

      {/* Main Content Split: Donut and Legend */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-around gap-6">
        
        {/* Beautiful Donut Chart representation */}
        <div className="relative flex items-center justify-center">
          <svg width={size} height={size} className="transform rotate-[-90deg]">
            {/* Gray base circle background */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="#F1F5F9"
              strokeWidth={strokeWidth}
            />

            {/* Slices */}
            {formattedSlices.map((slice, idx) => (
              <circle
                key={idx}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={slice.classificationHexColor}
                strokeWidth={strokeWidth}
                strokeDasharray={slice.strokeDasharray}
                strokeDashoffset={slice.strokeDashoffset}
                strokeLinecap="butt"
                className="transition-all duration-500 hover:opacity-95 cursor-pointer"
                style={{ transformOrigin: 'center' }}
              />
            ))}
          </svg>

          {/* Center Text displaying 85% highlight */}
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-extrabold text-emerald-600 font-mono tracking-tight">
              {greenTotalPercentage}%
            </span>
            <span className="text-xs text-slate-500 font-semibold mt-0.5">مؤشر الطمأنينة</span>
            <span className="text-[9px] text-emerald-500 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-full mt-1.5 border border-emerald-100">
              وصلت بنجاح 🩵
            </span>
          </div>
        </div>

        {/* Legend / Survey Option Details */}
        <div className="flex-1 space-y-3.5 w-full">
          {formattedSlices.map((slice, idx) => (
            <div 
              key={idx} 
              className={`p-3 rounded-lg border transition-all ${
                slice.isSuccessGreen 
                  ? 'bg-emerald-50/40 border-emerald-100 hover:bg-emerald-50/80' 
                  : 'bg-slate-50/40 border-slate-100 hover:bg-slate-50/80'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <span 
                    className="w-3.5 h-3.5 rounded-full shrink-0 border border-white shadow-xs" 
                    style={{ backgroundColor: slice.classificationHexColor }}
                  />
                  <span className="text-xs font-bold text-slate-800 font-sans">{slice.option}</span>
                </div>
                <span className="text-sm font-extrabold text-slate-800 font-mono">
                  {slice.percentage}%
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mr-5 leading-normal font-sans">
                {slice.description}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* Visual Analysis Outcome Highlight */}
      <div className="mt-6 pt-5 border-t border-slate-100 bg-emerald-500/[0.04] -mx-6 -mb-6 p-6 rounded-b-xl">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
            <Heart className="w-4 h-4 text-emerald-600 fill-emerald-600/10" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-emerald-800 mb-1 font-sans">التحليل المرئي لمؤشر الأثر العاطفي:</p>
            <p className="text-xs text-emerald-700 leading-relaxed font-medium font-sans">
              اللون الأخضر يطغى بشكل كامل على اللوحة القياسية (بنسبة إجمالية تبلغ <strong className="font-mono text-emerald-900 font-bold">{greenTotalPercentage}%</strong>)، مما يعني أن "رسالة الأمان العاطفي والرعاية" التي بثها الإعلان للوالدين قد تكللت بالوصول والتأثير والتحويل البناء بنجاح فائق!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
