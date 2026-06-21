import React, { useState } from 'react';
// @ts-ignore
import bawsalaLogo from '../assets/images/bawsala_logo_v7.png';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  PlusCircle, 
  Trash2, 
  Radio, 
  ListMusic, 
  Calendar, 
  Clock, 
  Building, 
  Target, 
  Users, 
  MessageSquare,
  Sparkles,
  LogOut,
  Tv,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { EpisodeData, Lead } from '../types';

interface AdminDashboardProps {
  episodes: EpisodeData[];
  onAddEpisode: (episode: EpisodeData) => void;
  onDeleteEpisode: (id: string) => void;
  onLogout: () => void;
  onSwitchView: (role: 'listener' | 'company') => void;
}

export default function AdminDashboard({ 
  episodes, 
  onAddEpisode, 
  onDeleteEpisode, 
  onLogout,
  onSwitchView
}: AdminDashboardProps) {
  const [title, setTitle] = useState('');
  const [airDate, setAirDate] = useState('12 يونيو 2026');
  const [duration, setDuration] = useState('14:40 دقيقة');
  const [description, setDescription] = useState('');
  const [campaignGoal, setCampaignGoal] = useState('إبراز كفاءة المعلمين السلوكية');
  const [sponsorInfo, setSponsorInfo] = useState('مدرسة وروضة المبدعون الصغار');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Active sub-tab inside Admin
  const [adminTab, setAdminTab] = useState<'add-podcast' | 'list-podcasts' | 'parents-feedback'>('add-podcast');

  // Load custom feedback (questions & calls) from B2C to show system consolidation
  const getB2CQuestions = () => {
    try {
      const q = localStorage.getItem('bawsala_b2c_questions');
      return q ? JSON.parse(q) : [];
    } catch(e) {
      return [];
    }
  };

  const getB2CConsultations = () => {
    try {
      const c = localStorage.getItem('bawsala_b2c_leads');
      return c ? JSON.parse(c) : [];
    } catch(e) {
      return [];
    }
  };

  const b2cQuestions = getB2CQuestions();
  const b2cConsultations = getB2CConsultations();

  const handleAddEpisodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!title || !description) {
      setErrorMsg('فضلاً املأ عنوان الحلقة والوصف التفصيلي الخاص بها.');
      return;
    }

    // Auto generate realistic interactive data for charts and simulations
    const newId = 'ep-' + Date.now();
    
    // Seed high-quality mock analytical data matching our system templates
    const newEpisode: EpisodeData = {
      id: newId,
      title,
      airDate: airDate || 'اليوم',
      duration: duration || '10:00 دقيقة',
      description,
      campaignGoal,
      sponsorInfo,
      kpis: {
        totalListens: Math.floor(Math.random() * 2500) + 1000,
        retentionRate: Math.floor(Math.random() * 25) + 65,
        consultationRequests: Math.floor(Math.random() * 15) + 5,
        changeListens: parseFloat((Math.random() * 20 - 5).toFixed(1)),
        changeRetention: parseFloat((Math.random() * 8 - 2).toFixed(1)),
        changeConsultations: Math.floor(Math.random() * 8) + 1,
        relisteningRate: Math.floor(Math.random() * 15) + 15,
        changeRelistening: parseFloat((Math.random() * 10).toFixed(1)),
        relisteningDetail: "توزيع تفاعلي قياسي مبني على طرح الأسئلة السلوكية من قبل المستمعين.",
        skipRate: Math.floor(Math.random() * 8) + 5,
        changeSkip: parseFloat((-Math.random() * 3).toFixed(1))
      },
      heatmap: [
        { minute: 0, timeStr: '00:00', engagement: 40, sentimentType: 'تساؤل' },
        { minute: 2, timeStr: '02:00', engagement: 48, sentimentType: 'تساؤل' },
        { minute: 4, timeStr: '04:00', engagement: 58, sentimentType: 'تأثرت' },
        { minute: 6, timeStr: '06:00', engagement: 72, sentimentType: 'أمان', isPeak: true, peakDescription: 'سلوك الطمأنينة والتوجيه المباشر أدى لقفزة بوعي المستمعين' },
        { minute: 8, timeStr: '08:00', engagement: 65, sentimentType: 'أمان' },
        { minute: 10, timeStr: '10:00', engagement: 60, sentimentType: 'تأثرت' }
      ],
      pollResults: [
        { option: '💗 طمأنينة وأمل', percentage: 50, classificationHexColor: '#10B981', description: 'الشعور بالاطمئنان والوعي التربوي السلوكي' },
        { option: '💡 بالتأكيد، أريد تسجيل طفلي', percentage: 25, classificationHexColor: '#34D399', description: 'أبدى رغبة مباشرة باتخاذ قرار فوري' },
        { option: '💡 أحياناً وأحتاج للتوجيه', percentage: 15, classificationHexColor: '#FBBF24', description: 'بحاجة مشورة وإرشاد تخصيصي مع الأخصائي' },
        { option: '🌐 أريد معرفة المزيد', percentage: 10, classificationHexColor: '#94A3B8', description: 'اهتمام أولي يطلب دراسة التفاصيل' }
      ],
      leads: [
        { id: 'L-new-1', motherName: 'أم ياسين الفاضل', phoneNumber: '0555123444', date: '2026-06-09', status: 'جاري المتابعة', childAge: 4, notes: 'سألت عن الأسعار والمواصلات بعد الاستماع.' }
      ],
      analysis: [
        { option: '💗 طمأنينة وأمل', classification: 'توافق وجداني متزن', marketingMeaning: 'شعبية واسعة ناتجة عن معالجة التحديات بحب وبدون تهويل', emotionalScore: 'high' }
      ],
      advice: {
        insightText: `لقد حققت حلقة "${title}" ردود فعل أولية ممتازة لدى مجتمع المستمعين، ونوصي المؤسسة بالتفاعل الفوري مع التساؤلات المرفوعة.`,
        recommendations: [
          'ركزوا على إبراز دور الروضة في الدعم النفسي كأولوية في منشوراتكم.',
          'تواصلوا مع أولياء الأمور الذين استفسروا في غضون ٢٤ ساعة لترسيخ الثقة.'
        ]
      }
    };

    onAddEpisode(newEpisode);
    
    // Clear fields
    setTitle('');
    setDescription('');
    setSuccessMsg(`🎉 تم حفظ البودكاست وتكامله بنجاح! يمكن لجميع المستمعين الاستماع إليه، وللشركة تصفحه في لوحة التحكم الخاصة بهم.`);
    
    // Auto switch to list after timeout
    setTimeout(() => {
      setAdminTab('list-podcasts');
      setSuccessMsg('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-white font-sans" dir="rtl">
      {/* Top Admin Navigation Banner */}
      <header className="border-b border-zinc-800 bg-slate-950/85 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & title */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-950 border border-zinc-800 flex items-center justify-center p-1">
              <img 
                src={bawsalaLogo} 
                alt="BawsalaCast" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-[#00F5D4] text-base leading-none">لوحة تحكم مدير النظام</h1>
                <span className="text-[10px] bg-purple-500/20 text-purple-300 font-bold px-1.5 py-0.5 rounded border border-purple-500/20">Admin</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-1 font-mono">Bawsala Cast System Engine</p>
            </div>
          </div>

          {/* Quick Route Switcing Tools for Testing */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-zinc-400 font-bold hidden xl:inline">اختبار سريع للصلاحيات الحية:</span>
            
            <button
              onClick={() => onSwitchView('listener')}
              className="px-3.5 py-2 rounded-lg bg-sky-950/40 border border-sky-400/20 hover:border-sky-400 text-sky-300 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95"
              title="دخول فوري بصفة مستمع لمعاينة الحلقة المضافة"
            >
              <span>🎧 واجهة المستمع</span>
            </button>

            <button
              onClick={() => onSwitchView('company')}
              className="px-3.5 py-2 rounded-lg bg-emerald-950/40 border border-emerald-400/20 hover:border-emerald-400 text-emerald-300 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95"
              title="دخول فوري بصفة شركة لمعاينة لوحة الإحصائيات"
            >
              <span>📊 لوحة القياس B2B</span>
            </button>

            <div className="w-px h-6 bg-zinc-800 mx-1 hidden md:block" />

            <button
              onClick={onLogout}
              className="p-2 bg-red-950/30 hover:bg-red-900/40 border border-red-500/20 text-red-400 rounded-lg transition-all flex items-center gap-1.5 text-xs font-bold font-sans cursor-pointer"
              title="تسجيل الخروج من الحساب"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Admin Section Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Welcome / Dashboard Status message */}
        <div className="bg-gradient-to-l from-slate-900 to-indigo-950/40 border border-zinc-800 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-right">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-purple-400 animate-pulse" />
              <span>مرحباً بك مجدداً بكائن الإدارة (أدمن المنصة)</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1 font-sans leading-relaxed">
              هنا يمكنك تنزيل وبث حلقات البودكاست وتعديل أهداف الرعاة لتغذية لوحات تحكم الشركات وتحميل واجهات الأولياء بشكل فوري.
            </p>
          </div>
          
          {/* Quick numbers summary */}
          <div className="grid grid-cols-3 gap-4 font-sans text-center">
            <div className="bg-slate-950/40 px-4 py-2 border border-zinc-800 rounded-xl min-w-[100px]">
              <span className="text-[10px] text-zinc-500 font-bold block uppercase">سجل الحلقات</span>
              <span className="text-lg font-black text-[#00F5D4]">{episodes.length}</span>
            </div>
            <div className="bg-slate-950/40 px-4 py-2 border border-zinc-800 rounded-xl min-w-[100px]">
              <span className="text-[10px] text-zinc-500 font-bold block uppercase">التساؤلات</span>
              <span className="text-lg font-black text-sky-400">{b2cQuestions.length}</span>
            </div>
            <div className="bg-slate-950/40 px-4 py-2 border border-zinc-800 rounded-xl min-w-[100px]">
              <span className="text-[10px] text-zinc-500 font-bold block uppercase">حجوزات</span>
              <span className="text-lg font-black text-emerald-400">{b2cConsultations.length}</span>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-zinc-800 mb-8 gap-2">
          <button
            onClick={() => setAdminTab('add-podcast')}
            className={`px-5 py-3 text-xs font-bold rounded-t-xl flex items-center gap-2 transition-all cursor-pointer ${
              adminTab === 'add-podcast' 
                ? 'bg-[#00B4D8]/10 text-[#00F5D4] border-b-2 border-[#00F5D4]' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>بث بودكاست جديد (إضافة حلقة)</span>
          </button>

          <button
            onClick={() => setAdminTab('list-podcasts')}
            className={`px-5 py-3 text-xs font-bold rounded-t-xl flex items-center gap-2 transition-all cursor-pointer ${
              adminTab === 'list-podcasts' 
                ? 'bg-[#00B4D8]/10 text-[#00F5D4] border-b-2 border-[#00F5D4]' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <ListMusic className="w-4 h-4" />
            <span>الحلقات المسجلة حالياً ({episodes.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('parents-feedback')}
            className={`px-5 py-3 text-xs font-bold rounded-t-xl flex items-center gap-2 transition-all cursor-pointer ${
              adminTab === 'parents-feedback' 
                ? 'bg-[#00B4D8]/10 text-[#00F5D4] border-b-2 border-[#00F5D4]' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>تساؤلات وحجوزات الأولياء ({b2cQuestions.length + b2cConsultations.length})</span>
          </button>
        </div>

        {/* Feedbacks Alerts inside main content area */}
        {successMsg && (
          <div className="mb-6 bg-emerald-950/45 border border-emerald-500/30 p-4 rounded-xl flex items-start gap-3 text-emerald-300 text-xs animate-fadeIn">
            <CheckCircle className="w-4.5 h-4.5 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 bg-red-950/40 border border-red-500/30 p-4 rounded-xl flex items-start gap-3 text-red-200 text-xs animate-fadeIn">
            <AlertCircle className="w-4.5 h-4.5 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Tab Content Display */}
        <div className="bg-slate-900/40 backdrop-blur-lg rounded-2xl p-6 border border-zinc-800 shadow-inner">
          
          {adminTab === 'add-podcast' && (
            <div className="animate-fadeIn">
              <div className="mb-6">
                <h3 className="text-lg font-extrabold text-white">تفاصيل الحلقة والهدف التسويقي</h3>
                <p className="text-xs text-zinc-400 mt-1">املاً البيانات التالية لنشر البودكاست وتوفيره لجميع حسابات المستمعين وتفعيل الإحصائيات الفورية والتحليلات الخاصة به.</p>
              </div>

              <form onSubmit={handleAddEpisodeSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right">
                
                {/* Right Inputs Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">عنوان البودكاست / الحلقة *</label>
                    <div className="relative">
                      <Radio className="absolute right-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500" />
                      <input 
                        type="text"
                        placeholder="مثال: الحلقة التاسعة: معالجة نوبات ذعر الأطفال بالروضات"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-2.5 pr-10 pl-4 text-xs text-white focus:outline-none transition-all placeholder:text-zinc-600"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">تاريخ البث الفعلي</label>
                      <div className="relative">
                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input 
                          type="text"
                          placeholder="مثال: 12 يونيو 2026"
                          value={airDate}
                          onChange={(e) => setAirDate(e.target.value)}
                          className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-2.5 pr-9 pl-4 text-xs text-white focus:outline-none placeholder:text-zinc-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1.5">مدة التسجيل الكلية</label>
                      <div className="relative">
                        <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input 
                          type="text"
                          placeholder="مثال: 14:40 دقيقة"
                          value={duration}
                          onChange={(e) => setDuration(e.target.value)}
                          className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-2.5 pr-9 pl-4 text-xs text-white focus:outline-none placeholder:text-zinc-600"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">اسم الجهة الشريكة / الراعي</label>
                    <div className="relative">
                      <Building className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text"
                        placeholder="مثال: روضة المبدعون الصغار أو رياض أطفال الياسمين"
                        value={sponsorInfo}
                        onChange={(e) => setSponsorInfo(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-2.5 pr-9 pl-4 text-xs text-white focus:outline-none placeholder:text-zinc-600"
                      />
                    </div>
                  </div>
                </div>

                {/* Left Inputs Column */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">الهدف من الحملة الإعلانية للراعي</label>
                    <div className="relative">
                      <Target className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text"
                        placeholder="مثال: بناء الروضة كمركز أمان وصحة نفسية للأطفال المبدعين"
                        value={campaignGoal}
                        onChange={(e) => setCampaignGoal(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-2.5 pr-9 pl-4 text-xs text-white focus:outline-none placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">الوصف والملخص الإرشادي للحلقة *</label>
                    <textarea 
                      placeholder="صف هنا محتوى الحلقة والتفاصيل السلوكية والتربوية وفوائدها للجمهور..."
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl p-3 text-xs text-white focus:outline-none placeholder:text-zinc-600 leading-relaxed"
                      required
                    />
                  </div>
                </div>

                {/* Form Action Submit */}
                <div className="md:col-span-2 pt-4 border-t border-zinc-800 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-purple-650 to-indigo-800 text-white hover:to-indigo-750 text-xs font-black rounded-xl transition-all shadow-md active:scale-95 duration-100 flex items-center gap-2 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>بث ونشر الحلقة بالمنصة الآن</span>
                  </button>
                </div>

              </form>
            </div>
          )}

          {adminTab === 'list-podcasts' && (
            <div className="animate-fadeIn">
              <div className="mb-6 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-extrabold text-white">قائمة البودكاست المتوفرة</h3>
                  <p className="text-xs text-zinc-400 mt-1">البث المباشر النشط للحلقات المتزامنة في حسابات المستمعين وتحليلات الرعاية.</p>
                </div>
                <span className="text-xs font-bold bg-[#00F5D4]/10 text-[#00F5D4] border border-[#00F5D4]/20 px-3 py-1.5 rounded-lg font-mono">
                  إجمالي المتاح: {episodes.length} حلقات
                </span>
              </div>

              {episodes.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 font-sans border-2 border-dashed border-zinc-805 rounded-xl">
                  لم يتم العثور على بودكاست. يرجى بث حلقة جديدة أولاً!
                </div>
              ) : (
                <div className="space-y-4">
                  {episodes.map((ep) => (
                    <div 
                      key={ep.id}
                      className="p-5 bg-slate-950/60 rounded-xl border border-zinc-800/80 hover:border-cyan-500/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                    >
                      <div className="text-right">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] bg-slate-900 border border-zinc-800 font-mono text-zinc-400 px-2 py-0.5 rounded-md">
                            ID: {ep.id}
                          </span>
                          <span className="text-[10px] bg-indigo-950 text-indigo-400 border border-indigo-900/40 px-2 py-0.5 rounded-md font-sans">
                            {ep.sponsorInfo || 'بدون راعي'}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {ep.duration}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-white group-hover:text-[#00F5D4] transition-colors mt-2">{ep.title}</h4>
                        <p className="text-xs text-zinc-500 mt-1 text-right max-w-2xl font-sans line-clamp-1">{ep.description}</p>
                      </div>

                      <div className="flex items-center gap-3 self-end md:self-auto font-sans">
                        <div className="text-left font-mono">
                          <p className="text-xs font-bold text-amber-400">{ep.kpis.totalListens} استماع</p>
                          <p className="text-[10px] text-zinc-500">معدل الاحتفاظ {ep.kpis.retentionRate}%</p>
                        </div>

                        {episodes.length > 1 && (
                          <button
                            onClick={() => {
                              if (confirm('هل أنت متأكد من حذف هذه الحلقة؟')) {
                                onDeleteEpisode(ep.id);
                              }
                            }}
                            className="p-2.5 bg-red-950/30 text-red-400 border border-red-500/10 rounded-lg hover:bg-red-900/45 hover:text-red-300 transition-all cursor-pointer"
                            title="حذف هذا البودكاست"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {adminTab === 'parents-feedback' && (
            <div className="animate-fadeIn space-y-8">
              
              {/* Parent custom psychological questions raised */}
              <div>
                <div className="mb-4">
                  <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                    <MessageSquare className="w-4.5 h-4.5 text-sky-400" />
                    <span>تساؤلات واستشارات الأولياء السلوكية المستلمة من التطبيق B2C</span>
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">الأسئلة والاضطرابات السلوكية المطروحة بواسطة الأمهات لمعالجتها واسترداد نقاط معززة.</p>
                </div>

                {b2cQuestions.length === 0 ? (
                  <div className="py-8 bg-slate-950/40 p-4 text-center text-zinc-500 font-sans rounded-xl border border-zinc-800">
                    لا تساؤلات جديدة مستلمة حالياً من واجهة المستمعين.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {b2cQuestions.map((q: any, i: number) => (
                      <div key={i} className="bg-slate-950/50 p-4 rounded-xl border border-zinc-800 text-right space-y-2">
                        <div className="flex justify-between items-center border-b border-zinc-850 pb-2 mb-1">
                          <span className="text-xs font-extrabold text-[#00F5D4]">{q.motherName || 'مستمع هادف'}</span>
                          <span className="text-[9px] font-mono text-zinc-500">{q.date || 'اليوم'}</span>
                        </div>
                        <p className="text-xs text-zinc-300 font-sans leading-relaxed">{q.text}</p>
                        {q.phone && (
                          <div className="text-[10px] text-zinc-400 font-mono flex items-center gap-1 bg-slate-900/80 px-2 py-1 rounded w-fit">
                            <span>📱 الهاتف:</span>
                            <span>{q.phone}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Consultation Bookings registered */}
              <div>
                <div className="mb-4">
                  <h3 className="text-base font-extrabold text-[#00F5D4] flex items-center gap-2">
                    <Users className="w-4.5 h-4.5 text-emerald-400" />
                    <span>حجوزات وتقييمات الاستشاريين النفسيين والأخصائيين بالمنصة</span>
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">طلبات حجز الاستشارات النفسية المجانية المقدمة من الأولياء لشحن الخصومات.</p>
                </div>

                {b2cConsultations.length === 0 ? (
                  <div className="py-8 bg-slate-950/40 p-4 text-center text-zinc-500 font-sans rounded-xl border border-zinc-800">
                    لا حجوزات أو مواعيد جديدة مسجلة حالياً.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {b2cConsultations.map((c: any, i: number) => (
                      <div key={i} className="bg-slate-950/50 p-4 rounded-xl border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-right">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-white">{c.motherName}</span>
                            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-900/35 px-1.5 py-0.5 rounded">عمر طفلها: {c.childAge || '4'} سنوات</span>
                          </div>
                          <p className="text-xs text-zinc-400 font-sans"><span className="font-extrabold text-zinc-300">ملاحظات:</span> {c.notes || 'ترغب في الاستفسار عن سلوك أرسلان وصدمة الخوف.'}</p>
                        </div>
                        
                        <div className="shrink-0 flex items-center gap-2">
                          <span className="text-xs font-mono bg-indigo-950 text-sky-400 px-3 py-1.5 rounded-lg border border-indigo-900">📱 {c.phoneNumber}</span>
                          <span className="text-[10px] font-mono text-zinc-500">{c.date || '2026-06-10'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

      </main>
    </div>
  );
}
