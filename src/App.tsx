import React, { useState, useEffect } from 'react';
// @ts-ignore
import bawsalaLogo from './assets/images/bawsala_logo_v7.png';
import { mockEpisodes } from './components/data/mockData';
import Sidebar from './components/Sidebar';
import KPICards from './components/KPICards';
import SentimentHeatmap from './components/SentimentHeatmap';
import TranquilityIndex from './components/TranquilityIndex';
import LeadGeneration from './components/LeadGeneration';
import AIAnalysis from './components/AIAnalysis';
import AIRecommendation from './components/AIRecommendation';
import EpisodeComparison from './components/EpisodeComparison';
import B2CListenerApp from './components/B2CListenerApp';
import LoginScreen from './components/LoginScreen';
import AdminDashboard from './components/AdminDashboard';
import B2BPortalModal from './components/B2BPortalModal';
import ProductShowcase from './components/ProductShowcase';
import { EpisodeData, Lead, AppNotification } from './types';
import { 
  Sparkles, 
  TrendingUp, 
  Calendar, 
  PlayCircle, 
  Download, 
  Printer, 
  Share2, 
  ChevronDown,
  Compass,
  Building,
  CheckCircle,
  Bell,
  Search,
  BarChart2,
  ArrowLeftRight,
  Users,
  MessageSquare,
  Award,
  Trash2,
  Zap,
  CheckCircle2,
  AlertCircle,
  LogOut,
  X
} from 'lucide-react';

export default function App() {
  // User Authentication State
  const [currentUser, setCurrentUser] = useState<{ username: string; role: 'listener' | 'company' | 'admin'; name: string } | null>(() => {
    try {
      const saved = localStorage.getItem('bawsala_currentUser');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Dynamic Episode Store
  const [episodes, setEpisodes] = useState<EpisodeData[]>(() => {
    try {
      const saved = localStorage.getItem('bawsala_episodes');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map((ep: any) => ep.id === 'arslan-story' ? { ...ep, description: '' } : ep);
      }
    } catch (e) {}
    localStorage.setItem('bawsala_episodes', JSON.stringify(mockEpisodes));
    return mockEpisodes;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedEpisodeId, setSelectedEpisodeId] = useState('arslan-story');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isB2CMode, setIsB2CMode] = useState(false);
  const [showB2BNotifications, setShowB2BNotifications] = useState(false);
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);
  
  // Progress bar state for episode analytical data loading
  const [loadingProgress, setLoadingProgress] = useState(100);
  const [isDataLoading, setIsDataLoading] = useState(false);
  
  // Find current active episode object
  const activeEpisode = episodes.find(ep => ep.id === selectedEpisodeId) || episodes[0] || mockEpisodes[0];
  
  // Keep localized state of leads so they remain interactive (updating statuses in simulation)
  const [episodeLeads, setEpisodeLeads] = useState<Lead[]>(activeEpisode.leads);

  // Simulate analytical data load progress bar when episode changes
  useEffect(() => {
    setIsDataLoading(true);
    setLoadingProgress(15);

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          const timer = setTimeout(() => {
            setIsDataLoading(false);
          }, 450); // delay before hiding to completely show 100%
          return 100;
        }
        // Realistic step speed
        const step = Math.floor(Math.random() * 20) + 15;
        return Math.min(prev + step, 100);
      });
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, [selectedEpisodeId]);

  // Instant notification system state
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'n1',
      title: 'مستوى قياسي جديد للبودكاست! 🎉',
      description: 'الحلقة الخامسة (قصة أرسلان) تخطت حاجز الـ 4250 استماع نشط بنجاح باهر لروضة رياحين الجنة.',
      time: 'قبل ١٠ دقائق',
      type: 'record',
      isNew: true
    },
    {
      id: 'n2',
      title: 'تجاوز هدف الاحتفاظ المخطط! 📈',
      description: 'معدل احتفاظ جمهور الأمهات بلغ 85%، وهو أعلى بـ 10% من المتوسط العام للمنصة.',
      time: 'قبل ساعة',
      type: 'record',
      isNew: true
    },
    {
      id: 'n3',
      title: 'طلب استشارة عاجل 🔔',
      description: 'تم تسجيل العميل رقم 12 "منيرة الخالدي" كجاهز للتسجيل بعد فحص مشكلات صدمات الانفصال.',
      time: 'قبل ساعتين',
      type: 'lead',
      isNew: false
    }
  ]);

  // Synchronize leads status when episode changes
  useEffect(() => {
    setEpisodeLeads(activeEpisode.leads);
  }, [selectedEpisodeId, activeEpisode]);

  // Handle lead change from simulation and dispatch a new instant notification React event!
  const handleLeadsChange = (updatedLeads: Lead[]) => {
    // Detect which lead had its status changed
    const changedLead = updatedLeads.find(lead => {
      const prevLead = episodeLeads.find(l => l.id === lead.id);
      return prevLead && prevLead.status !== lead.status;
    });

    if (changedLead) {
      const prevLead = episodeLeads.find(l => l.id === changedLead.id);
      const prevStatus = prevLead ? prevLead.status : 'غير محدد';
      
      const newNotif: AppNotification = {
        id: `lead-status-${Date.now()}`,
        title: 'تحديث حالة عميل محتمل 📞',
        description: `تم تغيير حالة الأم "${changedLead.motherName}" بنجاح من (${prevStatus}) إلى (${changedLead.status}).`,
        time: 'الآن',
        type: 'lead',
        isNew: true
      };
      setNotifications(prev => [newNotif, ...prev]);
    }

    setEpisodeLeads(updatedLeads);
  };

  // Handle adding lead from B2C interactive listening session
  const handleAddNewLeadFromB2C = (newLead: Lead) => {
    setEpisodeLeads(prev => [newLead, ...prev]);
    
    const newNotif: AppNotification = {
      id: `lead-b2c-${Date.now()}`,
      title: 'طلب حجز استشارة (B2C) 📞',
      description: `قامت الأم "${newLead.motherName}" بتقديم طلب حجز استشارة مجانية وخصم 20% فوراً عبر تطبيق المستمعين الراعي!`,
      time: 'الآن',
      type: 'lead',
      isNew: true
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Handle adding B2B partners requests from B2B Portal Modal
  const handleAddNewB2BLead = (leadPayload: any) => {
    const newNotif: AppNotification = {
      id: `lead-b2b-${Date.now()}`,
      title: 'طلب باقة شراكة جديد (B2B) 🏢',
      description: `قامت كينونة "${leadPayload.company}" بطلب شراكة جديد (${leadPayload.packageDuration} - ${leadPayload.packageFormat}) بقيمة ${leadPayload.price.toLocaleString()} دج. هاتف: ${leadPayload.phone}`,
      time: 'الآن',
      type: 'lead',
      isNew: true
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Notification action handlers
  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isNew: false } : n));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isNew: false })));
  };

  // Simulates a random real-time high-milestone KPI record alerts
  const handleSimulateRecord = () => {
    const kpiAlerts = [
      {
        title: 'مستوى قياسي في التفاعل! 🚀',
        description: `حققت حلقة "${activeEpisode.title.split(' ')[0]}" أعلى مستوى تفاعل لحظي بقيمة 78% عند الدقيقة السادسة.`,
      },
      {
        title: 'قفزة في طلبات التسجيل! 📈',
        description: 'ارتفع معدل حجز مواعيد الاستشاريين في روضة رياحين الجنة بنسبة 25%+ هذا الأسبوع.',
      },
      {
        title: 'اكتمال توصيات الذكاء الاصطناعي 🧠',
        description: 'تم تطبيق استراتيجية مواجهة "تشتت الانتباه من الشاشات" بنجاح لدى 85% من الجمهور المستهدف.',
      },
      {
        title: 'مؤشر طمأنينة تاريخي! 💗',
        description: 'سجل مؤشر الطمأنينة والأمان التربوي رقماً قياسياً جديداً مع نهاية البث بنسبة 60%.',
      }
    ];

    const randomAlert = kpiAlerts[Math.floor(Math.random() * kpiAlerts.length)];

    const newNotif: AppNotification = {
      id: `sim-record-${Date.now()}`,
      title: randomAlert.title,
      description: randomAlert.description,
      time: 'الآن',
      type: 'record',
      isNew: true
    };

    setNotifications(prev => [newNotif, ...prev]);
  };

  // Print simulation feedback
  const handlePrint = () => {
    window.print();
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('bawsala_currentUser');
  };

  const handleAddEpisode = (newEp: EpisodeData) => {
    const updated = [newEp, ...episodes];
    setEpisodes(updated);
    localStorage.setItem('bawsala_episodes', JSON.stringify(updated));
    setSelectedEpisodeId(newEp.id);
  };

  const handleDeleteEpisode = (id: string) => {
    const updated = episodes.filter(e => e.id !== id);
    setEpisodes(updated);
    localStorage.setItem('bawsala_episodes', JSON.stringify(updated));
    if (selectedEpisodeId === id && updated.length > 0) {
      setSelectedEpisodeId(updated[0].id);
    }
  };

  // Helper routine to scroll smoothly to sections when clicked
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    let targetId = '';
    if (tabId === 'dashboard') targetId = 'kpi-cards-wrapper';
    else if (tabId === 'leads') targetId = 'lead-generation-section';
    else if (tabId === 'analysis') targetId = 'ai-analysis-section';
    else if (tabId === 'insights') targetId = 'ai-recommendation-section';

    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  // 1. If not logged in -> always show login/register screen
  if (!currentUser) {
    return (
      <LoginScreen 
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          localStorage.setItem('bawsala_currentUser', JSON.stringify(user));
          if (user.role === 'listener') {
            setIsB2CMode(true);
          } else {
            setIsB2CMode(false);
          }
        }} 
      />
    );
  }

  // 2. If logged in as Admin -> render the admin panel dashboard
  if (currentUser.role === 'admin') {
    return (
      <AdminDashboard 
        episodes={episodes}
        onAddEpisode={handleAddEpisode}
        onDeleteEpisode={handleDeleteEpisode}
        onLogout={handleLogout}
        onSwitchView={(role) => {
          // Allow super admins to easily toggle views for instant visual testing
          if (role === 'listener') {
            setIsB2CMode(true);
            setCurrentUser({ username: 'admin', role: 'listener', name: 'أدمن (معاينة المستمع)' });
          } else if (role === 'company') {
            setIsB2CMode(false);
            setCurrentUser({ username: 'admin', role: 'company', name: 'أدمن (معاينة الشركة)' });
          }
        }}
      />
    );
  }

  // 3. If logged in as Listener or isB2CMode is active
  if (currentUser.role === 'listener' || isB2CMode) {
    return (
      <B2CListenerApp 
        onAddLead={handleAddNewLeadFromB2C} 
        onAddB2BLead={handleAddNewB2BLead}
        onBackToB2B={() => {
          if (currentUser.role === 'listener') {
            alert('عذراً، هذا الحساب بصفة مستمع لا يملك صلاحية تعديل لوحة قياس الشركات B2B.');
          } else {
            setIsB2CMode(false);
          }
        }} 
        episodes={episodes}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col lg:flex-row font-sans relative" dir="rtl">
      
      {/* Desktop Collapsible Responsive Sidebar */}
      <div className="hidden lg:block shrink-0">
        <Sidebar 
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          selectedEpisodeTitle={activeEpisode.title}
          notifications={notifications}
          onMarkAsRead={handleMarkAsRead}
          onClearAll={handleClearAll}
          onMarkAllAsRead={handleMarkAllAsRead}
          onSimulateRecord={handleSimulateRecord}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          onSwitchToB2C={() => setIsB2CMode(true)}
          onLogout={handleLogout}
          onOpenB2BPortal={() => setIsB2BModalOpen(true)}
        />
      </div>

      {/* Premium Obsidian Mobile Frame Container */}
      <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col min-h-screen pb-28 shadow-2xl bg-[#0b0f19] lg:border-x border-zinc-800/40 relative">
        
        {/* Real-time Analytical Data Pulse Load Progress Bar */}
        {isDataLoading && (
          <div className="absolute top-0 right-0 left-0 h-1 bg-slate-800 overflow-hidden z-50 animate-fadeIn transition-all duration-300">
            <div 
              className="h-full bg-gradient-to-l from-cyan-400 via-[#06B6D4] to-indigo-500 transition-all duration-150 ease-out shadow-[0_1px_8px_rgba(6,182,212,0.8)]"
              style={{ width: `${loadingProgress}%` }}
            />
            {/* Elegant tiny top badge */}
            <div className="absolute right-4 top-2 bg-slate-900/90 backdrop-blur border border-cyan-500/30 px-2.5 py-0.5 rounded-full shadow-md text-[9px] font-bold text-cyan-400 flex items-center gap-1 animate-pulse select-none z-50">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400"></span>
              </span>
              <span>مزامنة تفاعلات الحلقة...</span>
              <span className="font-mono text-cyan-200 bg-cyan-950 px-1 py-0.1 rounded font-extrabold">{loadingProgress}%</span>
            </div>
          </div>
        )}

        {/* Mobile-Style Appbar */}
        <header className="sticky top-0 z-30 bg-[#0B0F19]/90 backdrop-blur-md border-b border-zinc-850/70 px-4 py-3.5 flex items-center justify-between shadow-md" dir="rtl">
          {/* Right side: Partner logo & active mode */}
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-xl bg-slate-950 flex items-center justify-center border border-zinc-850 p-1 overflow-hidden">
              <img 
                src={bawsalaLogo} 
                alt="BawsalaCast" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain" 
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white font-sans">بوصلة كاست B2B</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <p className="text-[10px] font-bold text-slate-400 truncate max-w-[140px] sm:max-w-none">روضة رياحين الجنة</p>
            </div>
          </div>

          {/* Center/Left: Actions */}
          <div className="flex items-center gap-2">
            {/* Episode Campaign Selector Dropdown */}
            {activeTab !== 'compare' && (
              <div className="relative">
                <select
                  id="episode-selector-dropdown-mobile"
                  value={selectedEpisodeId}
                  onChange={(e) => setSelectedEpisodeId(e.target.value)}
                  className="pl-5 pr-8 py-1.5 bg-[#121829] border border-zinc-800 rounded-lg text-[10px] sm:text-xs font-bold text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500 appearance-none cursor-pointer max-w-[150px] sm:max-w-[240px] truncate"
                >
                  {episodes.map((ep) => (
                    <option key={ep.id} value={ep.id} className="bg-[#0b0f19] text-white">
                      {ep.title}
                    </option>
                  ))}
                </select>
                <div className="absolute right-2 px-1 top-1/2 -translate-y-1/2 text-cyan-400 pointer-events-none">
                  <PlayCircle className="w-3.5 h-3.5" />
                </div>
              </div>
            )}

            {/* Quick Switch to B2C Listener view */}
            <button
              onClick={() => setIsB2CMode(true)}
              className="p-1.5 bg-cyan-950/40 border border-cyan-500/20 hover:bg-cyan-900/30 text-[#00F4D4] rounded-lg text-[10px] sm:text-xs font-semibold flex items-center gap-1 transition-all"
              title="تطبيق المستمع B2C"
            >
              <span>🎧</span>
              <span className="hidden sm:inline">B2C</span>
            </button>

            {/* Notification bell trigger */}
            <button
              onClick={() => setShowB2BNotifications(true)}
              className="relative p-2 bg-slate-900/60 hover:bg-zinc-800/30 border border-zinc-800 rounded-xl transition-all text-slate-300 hover:text-white"
              title="التنبيهات الفورية"
            >
              <Bell className={`w-4 h-4 ${notifications.filter(n => n.isNew).length > 0 ? 'text-amber-400 animate-bounce' : 'text-slate-300'}`} />
              {notifications.filter(n => n.isNew).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-mono font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {notifications.filter(n => n.isNew).length}
                </span>
              )}
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="p-2 bg-red-950/20 border border-red-500/20 hover:bg-red-900/30 text-red-400 rounded-xl transition-all"
              title="تسجيل الخروج والعودة للرئيسية"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Content Feed Section filtered by activeTab */}
        <div className="flex-1 px-4 sm:px-6 py-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Info Banner showing active selection */}
              <div className="bg-gradient-to-r from-indigo-950 to-blue-950 text-white rounded-2xl p-5 border border-blue-900/30 shadow-lg relative overflow-hidden flex flex-col justify-between gap-4">
                <div className="absolute inset-0 bg-gradient-to-l from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-cyan-300 bg-cyan-400/10 px-2 py-0.5 rounded-md border border-cyan-400/20">حملة الشريك النشطة</span>
                  <h3 className="text-base font-extrabold text-white mt-1.5 font-sans">{activeEpisode.title}</h3>
                  {activeEpisode.description && (
                    <p className="text-xs text-slate-300 mt-2 max-w-3xl leading-relaxed font-sans font-light">
                      {activeEpisode.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[11px] text-slate-400 font-sans">
                    <p>تاريخ البث: <strong className="text-slate-200">{activeEpisode.airDate}</strong></p>
                    <p className="hidden xs:block">•</p>
                    <p>مدة الحلقة: <strong className="text-slate-200 font-mono">{activeEpisode.duration}</strong></p>
                    <p className="hidden xs:block">•</p>
                    <p>مستوى الثقة: <strong className="text-emerald-400 font-bold font-mono">99.8%</strong></p>
                  </div>
                </div>
                <div className="relative z-10 shrink-0 bg-slate-900/60 border border-slate-800 px-4 py-2.5 rounded-xl">
                  <span className="text-[10px] font-bold text-cyan-300 block">هدف الحملة والراعي</span>
                  <span className="text-xs font-bold text-slate-100 mt-0.5 block font-sans">
                    {activeEpisode.campaignGoal || 'ترسيخ "روضة رياحين الجنة" كبيئة أمن رعاية وحضانة'}
                  </span>
                </div>
              </div>

              {/* Campaign Control & Export Bar */}
              <div className="bg-[#111625] border border-zinc-800/40 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-sans">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>تحديث البيانات: السبت 6 يونيو 2026</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="p-2 bg-[#161c2e] hover:bg-[#1e263f] border border-slate-800 text-slate-300 rounded-lg transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                    title="طباعة التقرير الفوري"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-400" />
                    <span>طباعة</span>
                  </button>
                  <button
                    onClick={() => alert('تنزيل البيانات بصيغة Excel...')}
                    className="p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-all flex items-center gap-1.5 text-xs font-bold shadow-md shadow-cyan-500/10 cursor-pointer"
                    title="تصدير لملف Excel"
                  >
                    <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>تصدير Excel</span>
                  </button>
                </div>
              </div>

              {/* Core specified metrics */}
              <div id="kpi-cards-wrapper">
                <KPICards 
                  kpis={activeEpisode.kpis} 
                  onLeadsCardClick={() => handleTabChange('leads')} 
                />
              </div>

              {/* Heatmap Section */}
              <SentimentHeatmap heatmapData={activeEpisode.heatmap} />
            </div>
          )}

          {activeTab === 'compare' && (
            <div className="animate-fadeIn">
              <EpisodeComparison onBackToDashboard={() => handleTabChange('dashboard')} />
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-[#111625] border border-zinc-800/40 rounded-2xl p-4 shadow-sm">
                <h3 className="text-sm font-bold text-cyan-400 font-sans">إدارة طلبات استشارات التربية والسلوك</h3>
                <p className="text-xs text-slate-400 mt-1">تفاعل مع أولياء الأمور الذين تقدموا بطلبات للحصول على خصم واستشارة روضة رياحين الجنة.</p>
              </div>
              <LeadGeneration 
                leads={episodeLeads} 
                onLeadsChange={handleLeadsChange} 
              />
            </div>
          )}

          {activeTab === 'analysis' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-[#111625] border border-zinc-800/40 rounded-2xl p-4 shadow-sm">
                <h3 className="text-sm font-bold text-cyan-400 font-sans">تحليل المشاعر التلقائي والذكاء الاصطناعي</h3>
                <p className="text-xs text-slate-400 mt-1">يصنف الذكاء الاصطناعي الخاص ببوصلة كاست ردود فعل الأمهات المباشرة إلى طمأنينة وتأمل سلوكي.</p>
              </div>
              <div className="grid grid-cols-1 gap-6">
                <TranquilityIndex pollResults={activeEpisode.pollResults} />
                <AIAnalysis analysisResults={activeEpisode.analysis} />
              </div>
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-[#111625] border border-zinc-800/40 rounded-2xl p-4 shadow-sm">
                <h3 className="text-sm font-bold text-cyan-400 font-sans">توصيات المستشار التربوي الرقمي الذكي</h3>
                <p className="text-xs text-slate-400 mt-1">رؤية بوصلة كاست الفورية لزيادة أعداد المسجلين وعلاج الصدمات السلوكية لدى الأطفال.</p>
              </div>
              <AIRecommendation 
                advice={activeEpisode.advice} 
                onNavigateToLeads={() => handleTabChange('leads')} 
              />
            </div>
          )}

          {activeTab === 'showcase' && (
            <div className="space-y-4 animate-fadeIn">
              <ProductShowcase />
            </div>
          )}
        </div>

      </div>

      {/* Android-Style Bottom Tray / Notifications Drawer */}
      {showB2BNotifications && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end justify-center animate-fadeIn">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setShowB2BNotifications(false)} />
          <div className="relative w-full max-w-xl bg-[#0e1322] border-t border-zinc-800 rounded-t-3xl shadow-2xl p-5 z-10 max-h-[85vh] overflow-y-auto animate-slideUp">
            
            {/* Header of Drawer */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-cyan-400 animate-pulse" />
                <h3 className="font-bold text-base text-white">مركز الرصد والتنبيهات المستمرة</h3>
                <span className="bg-[#06B6D4]/10 text-cyan-300 font-semibold font-mono text-xs px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                  {notifications.filter(n => n.isNew).length} جديد
                </span>
              </div>
              <button 
                onClick={() => setShowB2BNotifications(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 text-slate-300 flex items-center justify-center hover:bg-zinc-700 active:scale-95 duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Actions Bar */}
            <div className="flex items-center justify-between mb-4 px-1 text-xs">
              <span className="text-slate-400">تابع تفاعلات الأمهات المباشرة:</span>
              <div className="flex items-center gap-3 font-semibold">
                {notifications.filter(n => n.isNew).length > 0 && (
                  <button 
                    onClick={() => {
                      handleMarkAllAsRead();
                    }} 
                    className="text-cyan-400 hover:underline cursor-pointer"
                  >
                    قراءة كافة التنبيهات
                  </button>
                )}
                {notifications.length > 0 && (
                  <button 
                    onClick={() => {
                      handleClearAll();
                    }} 
                    className="text-rose-400 hover:underline cursor-pointer"
                  >
                    مسح السجل
                  </button>
                )}
              </div>
            </div>

            {/* Notifications Feed */}
            <div className="space-y-3 overflow-y-auto max-h-[45vh] mb-4 pr-1">
              {notifications.length === 0 ? (
                <div className="py-8 text-center text-slate-500 text-xs text-sans">
                  لا توجد تنبيهات نشطة حالياً. يمكنك تجربة نظام محاكاة المؤشرات بالأسفل!
                </div>
              ) : (
                notifications.map((notif) => {
                  const isNew = notif.isNew;
                  return (
                    <div 
                      key={notif.id}
                      onClick={() => {
                        handleMarkAsRead(notif.id);
                        setShowB2BNotifications(false);
                        if (notif.type === 'lead') {
                          handleTabChange('leads');
                        } else {
                          handleTabChange('dashboard');
                        }
                      }}
                      className={`p-3 rounded-xl border text-right transition-all cursor-pointer hover:bg-zinc-800/40 ${
                        isNew 
                          ? 'bg-cyan-500/5 border-cyan-500/30 text-white font-semibold shadow-sm' 
                          : 'bg-[#121829] border-zinc-800/50 text-slate-300'
                      }`}
                    >
                      <div className="flex gap-2.5 items-start">
                        <span className="mt-0.5 text-sm shrink-0">
                          {notif.type === 'record' ? '🏆' : notif.type === 'lead' ? '📞' : '🔔'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="text-xs font-bold truncate leading-tight text-white mb-0.5">{notif.title}</h4>
                            {isNew && (
                              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full shrink-0 animate-pulse" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 leading-relaxed font-sans font-light">
                            {notif.description}
                          </p>
                          <span className="text-[9px] text-[#06B6D4] font-mono mt-1.5 block">{notif.time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Realtime KPI Simulation Panel */}
            <div className="bg-[#121829] p-3.5 rounded-2xl border border-zinc-850 flex flex-col gap-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">أداة المحاكاة التربوية:</span>
              <button
                onClick={() => {
                  handleSimulateRecord();
                }}
                className="w-full py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-xl duration-150 active:scale-95 text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/10 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
                <span>محاكاة وصول مؤشر تربوي قياسي (KPI Record)</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Android Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B0F19]/95 backdrop-blur-md border-t border-zinc-800 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.5)]" dir="rtl">
        <div className="w-full max-w-2xl mx-auto px-4 flex justify-between items-center">
          
          <button
            onClick={() => handleTabChange('dashboard')}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'dashboard' ? 'text-cyan-400 font-extrabold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart2 className={`w-5 h-5 mb-1 transition-transform ${activeTab === 'dashboard' ? 'scale-110 text-cyan-400' : 'text-slate-400'}`} />
            <span className="text-[10px] font-sans">الملخص ورصد</span>
          </button>

          <button
            onClick={() => handleTabChange('compare')}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'compare' ? 'text-cyan-400 font-extrabold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ArrowLeftRight className={`w-5 h-5 mb-1 transition-transform ${activeTab === 'compare' ? 'scale-110 text-cyan-400' : 'text-slate-400'}`} />
            <span className="text-[10px] font-sans">مقارنة الأداء</span>
          </button>

          <button
            onClick={() => handleTabChange('leads')}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'leads' ? 'text-cyan-400 font-extrabold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <div className="relative">
              <Users className={`w-5 h-5 mb-1 transition-transform ${activeTab === 'leads' ? 'scale-110 text-cyan-400' : 'text-slate-400'}`} />
              <span className="absolute -top-1.5 -right-2 bg-emerald-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.2 rounded-full">
                12
              </span>
            </div>
            <span className="text-[10px] font-sans">العملاء الجاهزون</span>
          </button>

          <button
            onClick={() => handleTabChange('analysis')}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'analysis' ? 'text-cyan-400 font-extrabold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <MessageSquare className={`w-5 h-5 mb-1 transition-transform ${activeTab === 'analysis' ? 'scale-110 text-cyan-400' : 'text-slate-400'}`} />
            <span className="text-[10px] font-sans">التحليل الذكي</span>
          </button>

          <button
            onClick={() => handleTabChange('insights')}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-2 text-center rounded-xl transition-all cursor-pointer ${
              activeTab === 'insights' ? 'text-cyan-400 font-extrabold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Award className={`w-5 h-5 mb-1 transition-transform ${activeTab === 'insights' ? 'scale-110 text-cyan-400' : 'text-slate-400'}`} />
            <span className="text-[9px] font-sans">توصياتنا</span>
          </button>

          <button
            onClick={() => handleTabChange('showcase')}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-2 text-center rounded-xl transition-all cursor-pointer ${
              activeTab === 'showcase' ? 'text-cyan-400 font-extrabold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Compass className={`w-5 h-5 mb-1 transition-transform ${activeTab === 'showcase' ? 'scale-110 text-cyan-400 animate-spin-slow' : 'text-slate-400'}`} />
            <span className="text-[9px] font-sans">معرض الشعار</span>
          </button>

        </div>
      </div>

      {/* Strategic corporate partnership gateway modal */}
      <B2BPortalModal 
        isOpen={isB2BModalOpen}
        onClose={() => setIsB2BModalOpen(false)}
        onSendB2BLead={handleAddNewB2BLead}
      />

    </div>
  );
}
