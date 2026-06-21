import React, { useState } from 'react';
import { Sparkles, HelpCircle, Heart, Radio, Activity, MessageCircle, ChevronDown, Filter } from 'lucide-react';
import { HeatmapPoint } from '../types';

interface SentimentHeatmapProps {
  heatmapData: HeatmapPoint[];
}

export default function SentimentHeatmap({ heatmapData }: SentimentHeatmapProps) {
  const [hoveredPoint, setHoveredPoint] = useState<HeatmapPoint | null>(null);
  const [selectedSentiment, setSelectedSentiment] = useState<string>('الكل');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Find the peak point
  const peakPoint = heatmapData.find(p => p.isPeak);

  // Filter keys with details
  const sentimentOptions = [
    { value: 'الكل', labelKr: 'جميع المشاعر', labelEn: 'All Emotions', icon: '🎭', color: 'text-cyan-500', desc: 'استعراض كافة تفاعلات وثنايا القصة' },
    { value: 'أمان', labelKr: 'طمأنينة (Tranquility)', labelEn: 'Tranquility', icon: '🩵', color: 'text-cyan-500', desc: 'مشاعر الطمأنينة والأمان النفسي لحديث الأخصائية' },
    { value: 'تأثرت', labelKr: 'بهجة وتأثر (Joy)', labelEn: 'Joy / Delight', icon: '💗', color: 'text-rose-500', desc: 'الاندماج العاطفي العالي وسماع معاناة وقصص الأطفال' },
    { value: 'تساؤل', labelKr: 'قلق وتساؤل (Anxiety)', labelEn: 'Anxiety / Inquiry', icon: '💡', color: 'text-amber-500', desc: 'تساؤلات الأولياء وتخوفاتهم من فرط الحركة والعلاج' }
  ];

  // Icons / colors for sentiment types
  const sentimentMeta = {
    'أمان': { icon: '🩵', color: 'text-cyan-500', bg: 'bg-cyan-500/15', border: 'border-cyan-400' },
    'تأثرت': { icon: '💗', color: 'text-rose-500', bg: 'bg-rose-500/15', border: 'border-rose-400' },
    'تساؤل': { icon: '💡', color: 'text-amber-500', bg: 'bg-amber-500/15', border: 'border-amber-400' }
  };

  // Dimensions for SVG
  const width = 800;
  const height = 280;
  const paddingX = 50;
  const paddingY = 40;

  // Max values for scaling
  const maxMin = Math.max(...heatmapData.map(d => d.minute));
  const maxEng = 100;

  // Coordinate getters
  const getX = (min: number) => {
    return paddingX + (min / maxMin) * (width - 2 * paddingX);
  };

  const getY = (eng: number) => {
    return height - paddingY - (eng / maxEng) * (height - 2 * paddingY);
  };

  // Generate SVG path for the line
  const linePoints = heatmapData.map(d => `${getX(d.minute)},${getY(d.engagement)}`).join(' ');
  const areaPoints = [
    `${getX(0)},${height - paddingY}`,
    ...heatmapData.map(d => `${getX(d.minute)},${getY(d.engagement)}`),
    `${getX(maxMin)},${height - paddingY}`
  ].join(' ');

  return (
    <div id="sentiment-heatmap-section" className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm mb-8">
      {/* Header of Heatmap */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-cyan-50 text-[#06B6D4] rounded-lg">
              <Activity className="w-5 h-5" />
            </span>
            <h3 className="font-bold text-slate-900 text-lg font-sans">خريطة المشاعر اللحظية للبودكاست</h3>
          </div>
          <p className="text-sm text-slate-500 mt-1 font-sans">
            خط يعكس مستوى التفاعل العاطفي للمستمعين لحظةً بلحظة على مدار عمر الحلقة
          </p>
        </div>

        {/* Sentiment Filter Dropdown */}
        <div className="relative z-30 self-start">
          <button
            id="sentiment-filter-dropdown-trigger"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-gradient-to-r from-slate-50 to-white hover:from-slate-100 hover:to-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 text-sm font-semibold text-slate-700"
          >
            <Filter className="w-4 h-4 text-cyan-600 animate-pulse" />
            <span className="font-sans text-slate-500">مصفاة المشاعر:</span>
            <span className="font-bold text-[#06B6D4] bg-cyan-50/80 px-2.5 py-0.5 rounded-lg border border-cyan-100/50 font-sans">
              {sentimentOptions.find(o => o.value === selectedSentiment)?.labelKr || 'جميع المشاعر'}
            </span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-250 ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Floating Dropdown Menu */}
          {dropdownOpen && (
            <>
              {/* Overlay background to dismiss */}
              <div 
                className="fixed inset-0 z-20" 
                onClick={() => setDropdownOpen(false)}
              />
              
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-200/80 shadow-xl z-30 p-1.5 divide-y divide-slate-100 transition-all text-right animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="p-2 text-[10px] font-bold text-slate-400 tracking-wider uppercase font-sans">
                  اختر تصنيفاً للتصفية التاريخية:
                </div>
                <div className="py-1">
                  {sentimentOptions.map((opt) => {
                    const isSelected = selectedSentiment === opt.value;
                    return (
                      <button
                        key={opt.value}
                        id={`sentiment-filter-${opt.value}`}
                        onClick={() => {
                          setSelectedSentiment(opt.value);
                          setDropdownOpen(false);
                        }}
                        className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all text-right font-sans ${
                          isSelected
                            ? 'bg-[#06B6D4]/10 text-cyan-950 font-bold border border-cyan-100/50'
                            : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900 border border-transparent'
                        }`}
                      >
                        <span className="text-xl mt-0.5">{opt.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className={`text-xs ${isSelected ? 'text-cyan-900 font-bold' : 'text-slate-800 font-semibold'}`}>{opt.labelKr}</span>
                            <span className="text-[10px] text-slate-400 font-mono font-medium">{opt.labelEn}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed font-normal">
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main Grid: Graph and Side details */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 relative">
          
          {/* Legend/Y-Axis hints */}
          <div className="absolute right-2 top-0 flex flex-col gap-1 text-[10px] text-slate-400 font-medium">
            <span className="flex items-center gap-1">📈 تفاعل عالي جداً (100%)</span>
            <span className="flex items-center gap-1">📉 تفاعل منخفض</span>
          </div>

          {/* SVG Line Graph Container */}
          <div className="overflow-x-auto overflow-y-hidden pb-2">
            <div className="min-w-[700px] relative">
              <svg 
                viewBox={`0 0 ${width} ${height}`} 
                className="w-full h-auto overflow-visible"
              >
                {/* Definitions for Gradients */}
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.00" />
                  </linearGradient>
                  <linearGradient id="peakRingGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#14B8A6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>

                {/* Grid Lines */}
                {[0, 25, 50, 75, 100].map((level, idx) => {
                  const y = getY(level);
                  return (
                    <g key={idx}>
                      <line 
                        x1={paddingX} 
                        y1={y} 
                        x2={width - paddingX} 
                        y2={y} 
                        stroke="#F1F5F9" 
                        strokeWidth="1.5"
                        strokeDasharray={idx === 0 || idx === 4 ? "0" : "4 4"}
                      />
                      <text 
                        x={paddingX - 12} 
                        y={y + 4} 
                        fill="#94A3B8" 
                        fontSize="10" 
                        textAnchor="end"
                        className="font-mono"
                      >
                        {level}%
                      </text>
                    </g>
                  );
                })}

                {/* Main Graph Area Gradient Fill */}
                <polygon 
                  points={areaPoints} 
                  fill="url(#chartGradient)"
                />

                {/* Main Graph Cyan Line */}
                <polyline 
                  points={linePoints} 
                  fill="none" 
                  stroke="#06B6D4" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="drop-shadow-[0_4px_8px_rgba(6,182,212,0.3)]"
                />

                {/* Interactive Points / Circles */}
                {heatmapData.map((pt, idx) => {
                  const cx = getX(pt.minute);
                  const cy = getY(pt.engagement);
                  const isHovered = hoveredPoint?.minute === pt.minute;
                  const isFiltered = selectedSentiment === 'الكل' || pt.sentimentType === selectedSentiment;

                  return (
                    <g key={idx} className="transition-opacity duration-300" opacity={isFiltered ? 1 : 0.2}>
                      
                      {/* Interactive Hover Area (Transparent) */}
                      <circle 
                        cx={cx} 
                        cy={cy} 
                        r="18" 
                        fill="transparent" 
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPoint(pt)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      />

                      {/* Regular Point Point */}
                      <circle 
                        cx={cx} 
                        cy={cy} 
                        r={isHovered ? "6" : "4"} 
                        fill={isHovered ? "#FFFFFF" : "#06B6D4"}
                        stroke={isHovered ? "#06B6D4" : "#FFFFFF"}
                        strokeWidth={isHovered ? "3" : "1.5"}
                        className="transition-all duration-150 pointer-events-none"
                      />

                      {/* Special Peak Indicator representing Psychologist event */}
                      {pt.isPeak && (
                        <g>
                          {/* Pulsing Outer Rings */}
                          <circle 
                            cx={cx} 
                            cy={cy} 
                            r="11" 
                            fill="none" 
                            stroke="#06B6D4" 
                            strokeWidth="1.5"
                            className="animate-ping origin-center"
                          />
                          <circle 
                            cx={cx} 
                            cy={cy} 
                            r="6" 
                            fill="#06B6D4" 
                            stroke="#FFFFFF" 
                            strokeWidth="2.5"
                            className="pointer-events-none"
                          />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* X-Axis labels */}
                {heatmapData.map((pt, idx) => {
                  const cx = getX(pt.minute);
                  // Only plot specific keys to avoid text overlapping
                  const shouldShowLabel = pt.minute % 2 === 0 || pt.minute === maxMin || pt.isPeak;
                  if (!shouldShowLabel) return null;

                  return (
                    <text 
                      key={idx}
                      x={cx} 
                      y={height - paddingY + 20} 
                      fill={pt.isPeak ? "#0891B2" : "#64748B"} 
                      fontSize="10" 
                      fontWeight={pt.isPeak ? "bold" : "normal"}
                      textAnchor="middle"
                      className="font-mono"
                    >
                      {pt.minute === 15 ? '15:20' : `${pt.minute}د`}
                    </text>
                  );
                })}

                {/* Graph Title Line */}
                <line 
                  x1={paddingX} 
                  y1={height - paddingY} 
                  x2={width - paddingX} 
                  y2={height - paddingY} 
                  stroke="#CBD5E1" 
                  strokeWidth="1.5" 
                />
              </svg>

              {/* Float Custom Card for Psychologist Peak */}
              {peakPoint && (
                <div 
                  className="absolute p-3 bg-gradient-to-l from-[#1E3A8A] to-[#1e40af] rounded-lg border border-cyan-400 text-white shadow-lg text-xs z-10 w-64 text-right pointer-events-none"
                  style={{
                    left: `${(getX(peakPoint.minute) / width) * 100}%`,
                    top: `${(getY(peakPoint.engagement) / height) * 100 - 32}%`,
                    transform: 'translate(-50%, -100%)'
                  }}
                >
                  <div className="flex items-center gap-1 mb-1 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-spin" />
                    <span className="font-sans">الدقيقة {peakPoint.timeStr} (ذروة الأمان)</span>
                  </div>
                  <p className="leading-relaxed font-light text-cyan-100 font-sans">
                    بدأت الأخصائية النفسية الحديث. ارتفعت عاطفة <strong className="text-white">🩵 أمان وتأثر</strong> لتبلغ {peakPoint.engagement}%!
                  </p>
                  {/* Small tooltip tail arrow */}
                  <div className="w-3 h-3 bg-[#1e40af] border-r border-b border-cyan-400 rotate-45 absolute bottom-[-7px] left-1/2 -translate-x-1/2"></div>
                </div>
              )}

              {/* Dynamic Mouse Hover Tooltip */}
              {hoveredPoint && !hoveredPoint.isPeak && (
                <div 
                  className="absolute p-3 bg-slate-900 text-slate-100 rounded-xl border border-slate-700 shadow-xl text-xs z-20 w-48 text-right pointer-events-none"
                  style={{
                    left: `${(getX(hoveredPoint.minute) / width) * 100}%`,
                    top: `${(getY(hoveredPoint.engagement) / height) * 100 - 15}%`,
                    transform: 'translate(-50%, -100%)'
                  }}
                >
                  <div className="font-bold flex items-center justify-between border-b border-slate-800 pb-1.5 mb-1.5">
                    <span className="font-mono text-cyan-400">{hoveredPoint.timeStr} د</span>
                    <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">نقطة قياس</span>
                  </div>
                  <div className="space-y-1 text-slate-300">
                    <p className="flex justify-between">
                      <span>مستوى التفاعل:</span>
                      <strong className="text-white font-mono">{hoveredPoint.engagement}%</strong>
                    </p>
                    <p className="flex justify-between items-center">
                      <span>الشعور الطاغي:</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] ${sentimentMeta[hoveredPoint.sentimentType]?.bg} ${sentimentMeta[hoveredPoint.sentimentType]?.color}`}>
                        {sentimentMeta[hoveredPoint.sentimentType]?.icon} {hoveredPoint.sentimentType}
                      </span>
                    </p>
                  </div>
                  {/* Small tooltip tail arrow */}
                  <div className="w-2.5 h-2.5 bg-slate-900 border-r border-b border-slate-700 rotate-45 absolute bottom-[-6px] left-1/2 -translate-x-1/2"></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Heatmap Legend and Psychological Insights Sidebar inside Heatmap */}
        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-slate-400 tracking-wider mb-3.5 uppercase">دليل الانفعالات العاطفية</h4>
            
            <div className="space-y-3.5">
              <div className="p-3 bg-white rounded-xl border border-slate-200/60 shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base text-cyan-500">🩵</span>
                  <span className="text-xs font-bold text-slate-800">تفاعل أمان (🩵 أمان)</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  يضغط عليه المستمع لتسجيل شعور بالطمأنينة وارتياحه للمحتوى أو للحلول المطروحة.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200/60 shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base text-rose-500">💗</span>
                  <span className="text-xs font-bold text-slate-800">تفاعل تأثرت (💗 تأثرت)</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  المرتبط بفقرات رواية الحالة النفسية والقصة الإنسانية للطفل ومعاناته مع المشكلة.
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200/60 shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base text-amber-500">💡</span>
                  <span className="text-xs font-bold text-slate-800">تفاعل تساؤل (💡 تساؤل)</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  يطغى عند طرح المشكلة أو عند حدوث نقطة تشويق تدعو للتفكير والبحث عن علاج سلوكي.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 bg-cyan-50/50 p-3 rounded-xl border border-cyan-200/60">
            <div className="text-xs text-cyan-950 font-medium">
              <p className="font-bold flex items-center gap-1 mb-1.5 text-cyan-800">
                <span>💡 مؤشر إعادة الاستماع (35%):</span>
              </p>
              <span className="leading-relaxed block text-cyan-900">
                تركزت إعادات الاستماع بنسبة <strong className="font-mono text-cyan-950 font-bold">35%</strong> بالكامل في مقطع الأخصائية النفسية؛ مما يدل على اهتمام الأولياء العارم بالمنظور العلمي والحلول العلاجية السلوكية المعتمدة.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
