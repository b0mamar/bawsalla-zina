import React, { useState } from 'react';
import { EpisodeData } from '../types';
import { mockEpisodes } from './data/mockData';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowLeftRight, 
  Sparkles, 
  Users, 
  Clock, 
  BookOpen, 
  Award,
  CheckCircle,
  HelpCircle,
  FileText,
  Activity,
  Heart,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw
} from 'lucide-react';

interface EpisodeComparisonProps {
  onBackToDashboard?: () => void;
}

export default function EpisodeComparison({ onBackToDashboard }: EpisodeComparisonProps) {
  // Select state for the two episodes to compare side-by-side
  const [episodeAId, setEpisodeAId] = useState<string>('arslan-story');
  const [episodeBId, setEpisodeBId] = useState<string>('darkness-fear-story');

  const episodeA = mockEpisodes.find(ep => ep.id === episodeAId) || mockEpisodes[0];
  const episodeB = mockEpisodes.find(ep => ep.id === episodeBId) || mockEpisodes[1] || mockEpisodes[0];

  // Helper to calculate percentage differences
  const calculateChange = (valA: number, valB: number) => {
    if (valA === 0) return 0;
    return parseFloat((((valB - valA) / valA) * 100).toFixed(1));
  };

  const listensDiff = calculateChange(episodeA.kpis.totalListens, episodeB.kpis.totalListens);
  const retentionDiff = parseFloat((episodeB.kpis.retentionRate - episodeA.kpis.retentionRate).toFixed(1));
  const leadsDiff = calculateChange(episodeA.kpis.consultationRequests, episodeB.kpis.consultationRequests);
  const relisteningDiff = parseFloat(((episodeB.kpis.relisteningRate || 28) - (episodeA.kpis.relisteningRate || 35)).toFixed(1));
  const skipRateDiff = parseFloat(((episodeB.kpis.skipRate || 12) - (episodeA.kpis.skipRate || 8)).toFixed(1));

  // Generate automated pedagogic & strategic shift commentary
  const getStrategicShiftCommentary = () => {
    if (episodeAId === 'arslan-story' && episodeBId === 'darkness-fear-story') {
      return {
        direction: 'من طمأنينة البنية الأساسية إلى قيادة الخبرات الميدانية والصمود النفسي',
        description: 'تُظهر المقارنة تطوراً نوعياً عميقاً في الخطاب التربوي لروضة رياحين الجنة. في حلقة "أرسلان والخوف"، ركّز المحتوى على بناء الثقة الأساسية والاحتضان الوجداني، محققاً تفاعل طمأنينة بنسبة 55%. أما في حلقة "ما وراء الجدران الملونة"، فقد واجهت الروضة مباشرةً التحديات الميدانية الكبرى كصدمات الانفصال وتشتت الانتباه من المعززات الرقمية. هذا التحول أعاد تموضع الطاقم كبناة حقيقيين للصمود النفسي وكـ "خط دفاع أول" ملهم للأولياء في المنطقة.',
        recommendation: 'يُنصح بدمج النموذجين في الحملة القادمة: تقديم قصة تربوية للأطفال مبنية على تكييف "اختلاف الطباع"، بالتوازي مع ورش عمل متخصصة للأمهات لمعالجة "صدمات المربين التفاعلية" ومقاومة فخ الشاشات.',
        strengthA: 'تركيز عالٍ على الاحتواء العاطفي المباشر لتبديد مخاوف الأطفال الصغار وتنمية مشاعر الانتماء الأسرية.',
        strengthB: 'إبراز الكفاءة المنهجية الصلبة لجميع المعلمات كأخصائيات ميدانيات ذوات ثقل، مما رفع رغبة المتابعة والاستجابة من الأمهات الواعيات.'
      };
    }
    
    // Fallback dynamic commentary for general matches
    const isBBetter = episodeB.kpis.retentionRate >= episodeA.kpis.retentionRate;
    return {
      direction: `تناغم الأداء التربوي وتطوير الكفاءة بين الحملات المتلاحقة`,
      description: `يُظهر تتبع الأداء بين "${episodeA.title.split(' ')[0]}" و "${episodeB.title.split(' ')[0]}" استقراراً متميزاً في مؤشرات التأثير العاطفي العام. سجلت الروضة معدلات احتفاظ بالجمهور تبلغ ${episodeB.kpis.retentionRate}% مقارنة بـ ${episodeA.kpis.retentionRate}% سابقاً، مما يعكس تجاوباً إيجابياً من المجتمع المحلي مع أسلوب الطرح التوعوي المبتكر.`,
      recommendation: `يوصى بتسجيل الحلقات بقوالب تفاعلية قصيرة لضمان ثبات معدل الاحتفاظ فوق الـ 80% دائماً ومواصلة التركيز على هموم الأمهات اللحظية.`,
      strengthA: `تمثلت القوة هنا في التبسيط اللغوي والتدرج الوجداني لتصويب المفاهيم السلوكية الحساسة.`,
      strengthB: `برزت القوة هنا في تسليط الضوء على الحلول العملية الواقعية والمتابعة الودية الفورية للأولياء.`
    };
  };

  const shiftInfo = getStrategicShiftCommentary();

  return (
    <div id="episode-comparison-tab" className="space-y-8 animate-fadeIn">
      {/* Visual Top Header of Comparison page */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <span className="text-xs font-bold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-md border border-cyan-100 font-sans">أداة قياس التطور التربوي والاستراتيجي</span>
          <h2 className="text-xl font-extrabold text-slate-900 mt-1.5 font-sans">مقارنة أداء الحملات البودكاستية (Side-by-Side)</h2>
          <p className="text-xs text-slate-500 mt-1 font-sans">
            قارن تفاعل الأمهات والعواطف اللحظية لمستمعات البودكاست مع حلقتين مختلفتين لقياس فعالية الاستراتيجيات التدخلية لروضة رياحين الجنة.
          </p>
        </div>

        {onBackToDashboard && (
          <button 
            onClick={onBackToDashboard}
            className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-lg text-xs hover:bg-slate-200 transition-colors border border-slate-200"
          >
            ← العودة للوحة القياس الفردية
          </button>
        )}
      </div>

      {/* Selectors Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-blue-900/10 p-6 rounded-xl border border-blue-200/50">
        {/* Episode A selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-blue-900 font-sans">الحلقة الأولى (خط الأساس أو السابقة):</label>
          <div className="relative">
            <select
              value={episodeAId}
              onChange={(e) => setEpisodeAId(e.target.value)}
              className="w-full pr-10 pl-4 py-3 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] appearance-none cursor-pointer"
            >
              {mockEpisodes.map((ep) => (
                <option key={ep.id} value={ep.id} disabled={ep.id === episodeBId}>
                  {ep.title} ({ep.airDate})
                </option>
              ))}
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-cyan-600">
              <span className="text-sm font-bold">أ</span>
            </div>
          </div>
        </div>

        {/* Episode B selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-blue-900 font-sans">الحلقة الثانية (الحالية أو المستهدفة للمقارنة):</label>
          <div className="relative">
            <select
              value={episodeBId}
              onChange={(e) => setEpisodeBId(e.target.value)}
              className="w-full pr-10 pl-4 py-3 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] appearance-none cursor-pointer"
            >
              {mockEpisodes.map((ep) => (
                <option key={ep.id} value={ep.id} disabled={ep.id === episodeAId}>
                  {ep.title} ({ep.airDate})
                </option>
              ))}
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#06B6D4]">
              <span className="text-sm font-bold">ب</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Side-by-Side KPI Cards Box */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-sm font-bold text-slate-800 tracking-wider mb-5 flex items-center gap-2 font-sans">
          <Activity className="w-5 h-5 text-cyan-600" />
          <span>المقارنة الرقمية للمؤشرات الأساسية (KPIs)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* KPI 1: Listens Comparison */}
          <div className="p-5 rounded-lg border border-slate-100 bg-slate-50/50 flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-500 block font-sans">إجمالي الاستماعات الفاعلة</span>
            
            <div className="flex items-center justify-between mt-3.5">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة أ</span>
                <span className="text-lg font-black font-mono text-slate-700">{episodeA.kpis.totalListens}</span>
              </div>
              <div className="text-center font-bold text-slate-300 text-sm">vs</div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة ب</span>
                <span className="text-lg font-black font-mono text-slate-900">{episodeB.kpis.totalListens}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-sans">الفارق النسبي:</span>
              <span className={`font-mono font-bold px-2 py-0.5 rounded flex items-center gap-0.5 ${
                listensDiff >= 0 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : 'bg-rose-50 text-rose-600'
              }`}>
                {listensDiff >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{listensDiff >= 0 ? `+${listensDiff}` : listensDiff}%</span>
              </span>
            </div>

            <div className="mt-2 bg-rose-50/50 border border-rose-100/40 rounded p-1.5 flex items-center justify-between text-[10px]">
              <span className="text-rose-700 font-sans font-semibold">معدل التخطي:</span>
              <span className="font-mono text-rose-900 font-bold">{episodeA.kpis.skipRate || 8}% مقابل {episodeB.kpis.skipRate || 12}%</span>
            </div>
          </div>

          {/* KPI 2: Retention Rate */}
          <div className="p-5 rounded-lg border border-slate-100 bg-slate-50/50 flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-500 block font-sans">معدل الاحتفاظ بالجمهور</span>

            <div className="flex items-center justify-between mt-3.5">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة أ</span>
                <span className="text-lg font-black font-mono text-slate-700">{episodeA.kpis.retentionRate}%</span>
              </div>
              <div className="text-center font-bold text-slate-300 text-sm">vs</div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة ب</span>
                <span className="text-lg font-black font-mono text-slate-900">{episodeB.kpis.retentionRate}%</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-sans">الفارق المطلق:</span>
              <span className={`font-mono font-bold px-2 py-0.5 rounded flex items-center gap-0.5 ${
                retentionDiff >= 0 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : 'bg-rose-50 text-rose-600'
              }`}>
                {retentionDiff >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{retentionDiff >= 0 ? `+${retentionDiff}` : retentionDiff}%</span>
              </span>
            </div>

            <div className="mt-2 bg-emerald-50/50 border border-emerald-100/40 rounded p-1.5 flex items-center justify-between text-[10px]">
              <span className="text-emerald-700 font-sans font-semibold">تغيّر التخطي:</span>
              <span className={`font-mono font-bold ${skipRateDiff <= 0 ? 'text-emerald-700 animate-pulse' : 'text-rose-600'}`}>
                {skipRateDiff <= 0 ? `${skipRateDiff}% (تحسّن انخفاضي)` : `+${skipRateDiff}% (ارتفاع)`}
              </span>
            </div>
          </div>

          {/* KPI 3: Relistening Index */}
          <div className="p-5 rounded-lg border border-slate-100 bg-slate-50/50 flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-500 block font-sans">مؤشر إعادة الاستماع للفقرات</span>

            <div className="flex items-center justify-between mt-3.5">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة أ</span>
                <span className="text-lg font-black font-mono text-slate-700">{episodeA.kpis.relisteningRate || 35}%</span>
              </div>
              <div className="text-center font-bold text-slate-300 text-sm">vs</div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة ب</span>
                <span className="text-lg font-black font-mono text-slate-900">{episodeB.kpis.relisteningRate || 28}%</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-sans">الفارق المطلق:</span>
              <span className={`font-mono font-bold px-2 py-0.5 rounded flex items-center gap-0.5 ${
                relisteningDiff >= 0 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : 'bg-rose-50 text-rose-600'
              }`}>
                {relisteningDiff >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{relisteningDiff >= 0 ? `+${relisteningDiff}` : relisteningDiff}%</span>
              </span>
            </div>
          </div>

          {/* KPI 4: Leads generated requests */}
          <div className="p-5 rounded-lg border border-slate-100 bg-slate-50/50 flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-500 block font-sans">طلبات حجز الاستشارات (Leads)</span>

            <div className="flex items-center justify-between mt-3.5">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة أ</span>
                <span className="text-lg font-black font-mono text-slate-700">{episodeA.kpis.consultationRequests}</span>
              </div>
              <div className="text-center font-bold text-slate-300 text-sm">vs</div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 block font-sans">الحلقة ب</span>
                <span className="text-lg font-black font-mono text-slate-900">{episodeB.kpis.consultationRequests}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-sans">الفارق النسبي:</span>
              <span className={`font-mono font-bold px-2 py-0.5 rounded flex items-center gap-0.5 ${
                leadsDiff >= 0 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : 'bg-rose-50 text-rose-600'
              }`}>
                {leadsDiff >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{leadsDiff >= 0 ? `+${leadsDiff}` : leadsDiff}%</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* side-by-side Sentiment Poll & Engagement Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side: Episode A detail highlights */}
        <div className="bg-white p-6 rounded-xl border-t-4 border-cyan-500 border border-slate-200 shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <div>
              <span className="px-2 py-0.5 bg-cyan-50 text-cyan-600 rounded text-[10px] font-bold font-mono">حملة المقارنة أ</span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-1 font-sans">{episodeA.title}</h4>
            </div>
            <span className="text-[11px] text-slate-400 shrink-0 font-mono">{episodeA.airDate}</span>
          </div>

          {/* Goal & Description */}
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/60 text-xs text-slate-600 leading-relaxed space-y-1.5 font-sans">
            <p><strong>هدف الحملة الأصلي:</strong> {episodeA.campaignGoal || 'بناء سمعة الروضة والأخصائية النفسية'}</p>
            <p className="text-slate-500"><strong>تفاعل المستمعين:</strong> {episodeA.description || 'قياس استجابة الأمهات التربوية'}</p>
          </div>

          {/* Poll option percentages display for Episdoe A */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-sans">تطوير استجابات استطلاع الرأي (أ)</h5>
            {episodeA.pollResults.map((poll, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700 font-sans">{poll.option}</span>
                  <span className="font-bold text-slate-900 font-mono">{poll.percentage}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full" 
                    style={{ 
                      width: `${poll.percentage}%`, 
                      backgroundColor: poll.classificationHexColor || '#06B6D4' 
                    }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 leading-normal font-sans">{poll.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Episode B detail highlights */}
        <div className="bg-white p-6 rounded-xl border-t-4 border-blue-800 border border-slate-200 shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <div>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-800 rounded text-[10px] font-bold font-mono">حملة المقارنة ب</span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-1 font-sans">{episodeB.title}</h4>
            </div>
            <span className="text-[11px] text-slate-400 shrink-0 font-mono">{episodeB.airDate}</span>
          </div>

          {/* Goal & Description of B */}
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/60 text-xs text-slate-600 leading-relaxed space-y-1.5 font-sans">
            <p><strong>هدف الحملة الأصلي:</strong> {episodeB.campaignGoal || 'ترسيخ دور الروضة كخط دفاع أول'}</p>
            <p className="text-slate-500"><strong>تفاعل المستمعين:</strong> {episodeB.description || 'تحليل تحديات الشاشات وصدمات الانفصال'}</p>
          </div>

          {/* Poll option percentages display for Episode B */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-sans">تطوير استجابات استطلاع الرأي (ب)</h5>
            {episodeB.pollResults.map((poll, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700 font-sans">{poll.option}</span>
                  <span className="font-bold text-slate-900 font-mono">{poll.percentage}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full" 
                    style={{ 
                      width: `${poll.percentage}%`, 
                      backgroundColor: poll.classificationHexColor || '#1E3A8A' 
                    }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 leading-normal font-sans">{poll.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Highly Polished AI Developmental and Strategic analysis box */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white p-6 rounded-xl border border-slate-800 relative overflow-hidden shadow-xl">
        {/* Decorative background light */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl animate-pulse">🤖</span>
              <div>
                <span className="text-[10px] text-cyan-400 uppercase font-black font-mono tracking-wider">التقرير التحليلي المقارن الشامل</span>
                <h4 className="text-base font-extrabold text-white font-sans">رؤية قياس التطور التربوي الاستراتيجي لـ "رياحين الجنة"</h4>
              </div>
            </div>
            
            <span className="px-2 py-1 bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 rounded-md text-[10px] font-bold font-sans">المقارنة المعيارية نشطة</span>
          </div>

          {/* Core analytical breakdown */}
          <div className="space-y-4">
            <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800 space-y-2">
              <h5 className="text-xs font-black text-yellow-400 font-sans flex items-center gap-1">
                <span>🔄 اتجاه التحول الاستراتيجي بين الحملتين:</span>
              </h5>
              <p className="text-sm font-bold text-white font-sans">{shiftInfo.direction}</p>
              <p className="text-xs text-slate-300 leading-relaxed font-sans mt-2">{shiftInfo.description}</p>
            </div>

            {/* Side-by-side core strengths */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/40 rounded-lg border border-slate-800/60">
                <span className="block text-xs text-cyan-400 font-extrabold mb-1 font-sans">القيمة المضافة في دافع الأمان الأصلي (أ):</span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{shiftInfo.strengthA}</p>
              </div>

              <div className="p-4 bg-slate-900/40 rounded-lg border border-slate-800/60">
                <span className="block text-xs text-emerald-400 font-extrabold mb-1 font-sans">التفوق المهني والميداني الجديد (ب):</span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{shiftInfo.strengthB}</p>
              </div>
            </div>

            <div className="bg-emerald-950/20 p-4 rounded-lg border border-emerald-500/20">
              <h5 className="text-xs font-black text-emerald-400 font-sans">💡 توصية مستشار المنصة لتكامل التطوير مستقبلاً:</h5>
              <p className="text-xs text-slate-200 leading-relaxed font-sans mt-1.5">{shiftInfo.recommendation}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Simulation Box for generating reports */}
      <div id="print-compare-report-section" className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-4">
        <h4 className="text-sm font-extrabold text-slate-800 font-sans">هل ترغب في حفظ ومشاركة هذا التقرير التقييمي؟</h4>
        <p className="text-xs text-slate-500 max-w-xl mx-auto font-sans">
          تتيح لك المنصة تصدير ملف مقارنة الأداء المعياري بصيغة PDF معدة للطباعة والمشاركة مع الطاقم التعليمي لروضة رياحين الجنة لتقويم الاستراتيجيات المعتمدة.
        </p>
        <button
          onClick={() => {
            window.print();
          }}
          className="px-6 py-2.5 bg-[#06B6D4] text-white hover:bg-[#0891B2] font-semibold text-xs rounded-lg transition-all shadow-md shadow-cyan-500/10 inline-flex items-center gap-2 font-sans"
        >
          <FileText className="w-4 h-4" />
          <span>تصدير وطباعة تقرير التطوير الاستراتيجي</span>
        </button>
      </div>
    </div>
  );
}
