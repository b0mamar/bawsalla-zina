import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Phone, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  UserPlus, 
  Send, 
  CheckCircle,
  XCircle,
  ArrowUpRight,
  Filter
} from 'lucide-react';
import { Lead } from '../types';

interface LeadGenerationProps {
  leads: Lead[];
  onLeadsChange?: (updatedLeads: Lead[]) => void;
}

export default function LeadGeneration({ leads, onLeadsChange }: LeadGenerationProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('جاهز للتسجيل');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [simulationLead, setSimulationLead] = useState<Lead | null>(null);
  const [simulationLog, setSimulationLog] = useState<string>('');
  const [simulationNote, setSimulationNote] = useState('');

  // Handle lead status updates
  const handleUpdateStatus = (leadId: string, newStatus: Lead['status'], appendNote?: string) => {
    const updated = leads.map(l => {
      if (l.id === leadId) {
        return {
          ...l,
          status: newStatus,
          notes: appendNote ? `${l.notes}\n[ملاحظة اتصال]: ${appendNote}` : l.notes
        };
      }
      return l;
    });
    if (onLeadsChange) {
      onLeadsChange(updated);
    }
    // Update local selections
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  // Filter and search
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.motherName.includes(searchTerm) || 
      lead.phoneNumber.includes(searchTerm) || 
      (lead.notes && lead.notes.includes(searchTerm));
    
    if (statusFilter === 'الكل') return matchesSearch;
    return lead.status === statusFilter && matchesSearch;
  });

  const readyToRegisterCount = leads.filter(l => l.status === 'جاهز للتسجيل').length;

  const getStatusColor = (status: Lead['status']) => {
    switch (status) {
      case 'جاهز للتسجيل':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'تم الاتصال':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'جاري المتابعة':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'لا يرد':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div id="lead-generation-section" className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm mb-8">
      
      {/* Header section with required text */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-cyan-50 text-[#06B6D4] rounded-lg border border-cyan-100">
              <Users className="w-5 h-5 text-[#06B6D4]" />
            </span>
            <h3 className="font-bold text-slate-900 text-lg font-sans">قائمة العملاء المحتملين (Lead Generation)</h3>
          </div>
          <p className="text-sm text-slate-500 mt-1 font-sans">
            الأمهات اللواتي استمعن للبودكاست وقمن بالضغط الفوري على خيار <strong className="text-cyan-700">[ 📞 نعم، أود حجز موعد ]</strong>
          </p>
        </div>

        {/* Required Prominent Label */}
        <div className="bg-amber-50/70 border border-amber-250 rounded-lg p-4 flex items-center gap-3 xl:max-w-md">
          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-amber-800 font-semibold leading-relaxed">
              * هؤلاء <strong className="text-amber-950 text-sm font-bold underline font-mono">{readyToRegisterCount} أمهات</strong> جاهزات للتسجيل، بانتظار اتصال عاجل من إدارتكم لتثبيت حجزهن.
            </p>
          </div>
        </div>
      </div>

      {/* Control Panel: Search & Filtering */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="lead-search-input"
            type="text"
            placeholder="بحث باسم الأم أو رقم الجوال..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4] transition-all font-medium font-sans"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-end">
          {[
            { id: 'جاهز للتسجيل', label: 'جاهزات للتسجيل (١٢)', countKey: 'جاهز للتسجيل' },
            { id: 'تم الاتصال', label: 'تم التواصل الكلي', countKey: 'تم الاتصال' },
            { id: 'جاري المتابعة', label: 'قيد المتابعة', countKey: 'جاري المتابعة' },
            { id: 'لا يرد', label: 'لا يجيب', countKey: 'لا يرد' },
            { id: 'الكل', label: 'عرض جميع الحالات', countKey: 'الكل' }
          ].map((item) => {
            const count = item.countKey === 'الكل' 
              ? leads.length 
              : leads.filter(l => l.status === item.countKey).length;
            
            return (
              <button
                id={`lead-filter-${item.id}`}
                key={item.id}
                onClick={() => setStatusFilter(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 font-sans ${
                  statusFilter === item.id
                    ? 'bg-slate-900 border-slate-900 text-white font-bold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>{item.label.split(' ')[0]}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  statusFilter === item.id 
                    ? 'bg-[#06B6D4] text-white font-mono' 
                    : 'bg-slate-100 text-slate-500 font-mono'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Split between Table and Action Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Table representation */}
        <div className="lg:col-span-2 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-right border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-500 font-bold">
                <th className="p-4">اسم الأم</th>
                <th className="p-4">رقم جوال العميل</th>
                <th className="p-4">تاريخ طلب الموعد</th>
                <th className="p-4 text-center">عمر الطفل</th>
                <th className="p-4">الحالة</th>
                <th className="p-4 text-left">التفاعل</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 text-slate-700">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center p-8 text-slate-400">
                    لا يوجد عملاء يطابقون خيارات البحث أو التصفية الحالية.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr 
                    id={`lead-row-${lead.id}`}
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className={`hover:bg-slate-50/50 cursor-pointer transition-all duration-150 ${
                      selectedLead?.id === lead.id ? 'bg-cyan-50/40 font-medium' : ''
                    }`}
                  >
                    <td className="p-4">
                      <div className="font-bold text-slate-900 text-sm">{lead.motherName}</div>
                      <div className="text-[10px] text-slate-400">طلب استشارة عاطفية</div>
                    </td>
                    <td className="p-4 font-mono font-medium text-slate-600">{lead.phoneNumber}</td>
                    <td className="p-4 text-slate-500">{lead.date}</td>
                    <td className="p-4 text-center font-mono font-semibold">{lead.childAge ? `${lead.childAge} سنوات` : '--'}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="p-4 text-left">
                      <button
                        id={`call-btn-${lead.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSimulationLead(lead);
                          setSimulationLog(`مستعد لربط الاتصال والتحاور مع الأم [${lead.motherName}]...`);
                        }}
                        className="p-1 px-2.5 bg-slate-900 text-cyan-400 font-bold border border-slate-800 rounded-lg hover:bg-cyan-400 hover:text-slate-950 duration-200 flex items-center gap-1 inline-flex text-[10px]"
                      >
                        <Phone className="w-3 h-3 fill-current" />
                        <span>اتصال الآن</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Selected Lead Profile Details / Simulator Panel on Right */}
        <div className="space-y-6">
          
          {/* Active Call Simulator (Interactive Sandbox element) */}
          {simulationLead && (
            <div id="call-simulator-panel" className="p-5 bg-slate-950 text-slate-100 rounded-xl border border-[#06B6D4] shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center justify-between mb-4">
                <span className="flex items-center gap-1.5 text-xs text-cyan-400 font-bold animate-pulse">
                  <span className="w-2.5 h-2.5 bg-cyan-400 rounded-full"></span>
                  <span>محاكاة الاتصال الذاتي</span>
                </span>
                <button 
                  onClick={() => {
                    setSimulationLead(null);
                    setSimulationLog('');
                    setSimulationNote('');
                  }} 
                  className="text-slate-400 hover:text-slate-200 text-xs"
                >
                  إغلاق ✕
                </button>
              </div>

              <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 mb-4 text-center">
                <p className="text-xs text-slate-400">جاري الاتصال بالأم:</p>
                <h4 className="font-bold text-base text-white mt-1">{simulationLead.motherName}</h4>
                <p className="font-mono text-xs text-cyan-300 mt-0.5">{simulationLead.phoneNumber}</p>
              </div>

              <div className="text-[11px] text-slate-300 mb-4 leading-relaxed bg-slate-900/50 p-3 rounded-xl border border-slate-800 font-mono">
                {simulationLog}
              </div>

              {/* Simulation Action buttons */}
              <div className="space-y-3">
                <p className="text-slate-400 text-[10px] font-bold">تحديث الحالة السلوكية بعد المكالمة:</p>
                
                {/* Micro note input */}
                <input 
                  type="text" 
                  placeholder="أكتب ملاحظات الاتصال هنا..." 
                  value={simulationNote}
                  onChange={(e) => setSimulationNote(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 text-white rounded-xl focus:outline-none focus:border-cyan-400 transition-colors"
                />

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      handleUpdateStatus(simulationLead.id, 'تم الاتصال', simulationNote || 'تم التواصل بنجاح لتحديد موعد زيارة للروضة بالأسبوع القادم.');
                      setSimulationLog('✅ تم التوصيل وتحديث الحالة بنجاح لـ "تم الاتصال"');
                      setTimeout(() => setSimulationLead(null), 1500);
                    }}
                    className="p-2 bg-emerald-500 text-white font-bold text-[10px] rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>تم التحدث بنجاح</span>
                  </button>

                  <button
                    onClick={() => {
                      handleUpdateStatus(simulationLead.id, 'لا يرد', simulationNote || 'العميل لا يرد على الاتصالات المتكررة.');
                      setSimulationLog('❌ تم تحديد الحالة بنجاح لـ "لا يجيب"');
                      setTimeout(() => setSimulationLead(null), 1500);
                    }}
                    className="p-2 bg-rose-600 text-white font-bold text-[10px] rounded-lg hover:bg-rose-700 transition-colors flex items-center justify-center gap-1"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>لا ترد على المكالمة</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Lead Card Detail View */}
          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">تفاصيل العميل النشط</h4>
            
            {selectedLead ? (
              <div id="lead-details-card" className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-extrabold text-slate-900 text-base">{selectedLead.motherName}</h5>
                    <span className="text-[10px] text-slate-400 leading-none">تاريخ الانضمام: {selectedLead.date}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusColor(selectedLead.status)}`}>
                    {selectedLead.status}
                  </span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-250 font-mono space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>رقم الجوال:</span>
                    <strong className="text-slate-900">{selectedLead.phoneNumber}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>عمر الطفل المقترح:</span>
                    <strong className="text-slate-900">{selectedLead.childAge} سنوات</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>الخدمة المطلوبة:</span>
                    <strong className="text-cyan-700 font-bold font-sans">حجز موعد زيارة وتقييم عاطفي</strong>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block">ملاحظات ودافع الأم:</span>
                  <p className="text-xs text-slate-705 p-3 bg-white rounded-xl border border-slate-200 font-medium leading-relaxed">
                    {selectedLead.notes}
                  </p>
                </div>

                {/* Simulated quick quick contact */}
                <div className="pt-2 flex items-center gap-2">
                  <a 
                    href={`tel:${selectedLead.phoneNumber}`}
                    className="flex-1 p-2 bg-slate-900 border border-slate-800 text-cyan-400 font-bold text-center rounded-xl hover:bg-slate-800 transition-all text-xs"
                  >
                    اتصال بالهاتف
                  </a>
                  <a 
                    href={`https://wa.me/${selectedLead.phoneNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 p-2 bg-emerald-500 text-white font-bold text-center rounded-xl hover:bg-emerald-600 transition-all text-xs"
                  >
                    مراسلة واتساب
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-400">قم بالنقر على أي صف في الجدول لعرض تفاصيل العميل والبدء بإجراءات التواصل والتسجيل.</p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
