import React from 'react';
import { Headphones, Clock, HelpCircle, PhoneCall, TrendingUp, ArrowUpRight, ArrowDownRight, RotateCcw } from 'lucide-react';
import { KPIStats } from '../types';

interface KPICardsProps {
  kpis: KPIStats;
  onLeadsCardClick?: () => void;
}

export default function KPICards({ kpis, onLeadsCardClick }: KPICardsProps) {
  const cards = [
    {
      id: 'listens',
      title: 'إجمالي الاستماعات',
      value: kpis.totalListens.toLocaleString(),
      suffix: 'استماع',
      subtext: 'معدل وصول مرتفع للفئة المستهدفة',
      icon: Headphones,
      color: 'from-cyan-500/10 to-blue-500/5',
      iconColor: 'text-cyan-500 bg-cyan-500/10',
      badge: {
        text: `+${kpis.changeListens}%`,
        isPositive: kpis.changeListens >= 0,
      }
    },
    {
      id: 'retention',
      title: 'متوسط مدة الاستماع (الاحتفاظ)',
      value: `${kpis.retentionRate}%`,
      suffix: '',
      subtext: '85% من مدة الحلقة تم استماعها بالكامل',
      icon: Clock,
      color: 'from-emerald-500/10 to-teal-500/5',
      iconColor: 'text-emerald-500 bg-emerald-500/10',
      badge: {
        text: `+${kpis.changeRetention}%`,
        isPositive: kpis.changeRetention >= 0,
      }
    },
    {
      id: 'relistening',
      title: 'مؤشر إعادة الاستماع للفقرات',
      value: kpis.relisteningRate ? `${kpis.relisteningRate}%` : '35%',
      suffix: '',
      subtext: kpis.relisteningDetail || 'تركز الإعادة بمقطع الأخصائية النفسية',
      icon: RotateCcw,
      color: 'from-amber-500/10 to-orange-500/5',
      iconColor: 'text-amber-500 bg-amber-500/10',
      badge: {
        text: `+${kpis.changeRelistening || 14.5}%`,
        isPositive: (kpis.changeRelistening || 14.5) >= 0,
      }
    },
    {
      id: 'consultations',
      title: 'طلبات الاستشارة (التحويل)',
      value: kpis.consultationRequests.toString(),
      suffix: 'طلب استشارة',
      subtext: 'هناك 12 أماً جاهزات للتسجيل الفوري!',
      icon: PhoneCall,
      color: 'from-sky-500/10 to-indigo-500/5',
      iconColor: 'text-sky-500 bg-sky-500/10',
      badge: {
        text: `+${kpis.changeConsultations} طلب`,
        isPositive: kpis.changeConsultations >= 0,
      },
      interactive: true,
      onClick: onLeadsCardClick
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            id={`kpi-card-${card.id}`}
            key={card.id}
            onClick={card.onClick}
            className={`p-6 bg-white rounded-xl border border-slate-200 shadow-sm relative overflow-hidden transition-all duration-300 ${
              card.interactive ? 'cursor-pointer hover:shadow-md hover:border-cyan-400 hover:-translate-y-0.5 group' : ''
            }`}
          >
            {/* Background Gradient Accent */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-30 pointer-events-none`} />

            <div className="relative flex items-center justify-between z-10">
              <span className="text-sm font-semibold text-slate-500 font-sans">{card.title}</span>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.iconColor}`}>
                <Icon className="w-5 h-5 shrink-0" />
              </div>
            </div>

            <div className="relative mt-4 flex items-baseline gap-2 z-10">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight font-mono">
                {card.value}
              </span>
              {card.suffix && (
                <span className="text-xs font-bold text-slate-400 font-sans">{card.suffix}</span>
              )}
            </div>

            {card.id === 'listens' && (
              <div className="relative z-10 mt-2 flex items-center gap-1.5 text-[11px] text-cyan-700 bg-cyan-50 border border-cyan-100/60 rounded-md px-2 py-0.5 w-fit font-sans">
                <span className="font-semibold">معدل التخطي:</span>
                <span className="font-mono font-bold text-cyan-900">{kpis.skipRate || 8}%</span>
                <span className="text-[9px] text-cyan-500 font-medium">(أقل من المعدل العام)</span>
              </div>
            )}

            {card.id === 'retention' && (
              <div className="relative z-10 mt-2 flex items-center gap-1.5 text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-100/60 rounded-md px-2 py-0.5 w-fit font-sans">
                <span className="font-semibold">مؤشر التخطي:</span>
                <span className="font-mono font-bold text-emerald-900">{kpis.skipRate || 8}%</span>
                <span className="text-[9px] text-emerald-500 font-medium">(ثبات مستمر)</span>
              </div>
            )}

            <div className="relative mt-3 flex items-center justify-between z-10 pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-400 font-medium truncate font-sans">{card.subtext}</span>
              
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                card.badge.isPositive 
                  ? 'bg-emerald-500/10 text-emerald-600' 
                  : 'bg-rose-500/10 text-rose-600'
              }`}>
                {card.badge.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{card.badge.text}</span>
              </div>
            </div>

            {/* Micro visual hint for interactive cards */}
            {card.interactive && (
              <div className="absolute bottom-2 left-6 text-[10px] text-cyan-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-sans">
                <span>اضغط للانتقال للعملاء</span>
                <span className="text-xs">←</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
