import React from 'react';
// @ts-ignore
import bawsalaLogo from '../assets/images/bawsala_logo_v7.png';
import { 
  BarChart2, 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Settings, 
  HelpCircle, 
  Radio, 
  Heart, 
  PhoneCall, 
  Compass, 
  Home, 
  Award, 
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  Bell,
  Trash2,
  Zap,
  CheckCircle2,
  AlertCircle,
  Building
} from 'lucide-react';
import { AppNotification } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedEpisodeTitle: string;
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
  onMarkAllAsRead: () => void;
  onSimulateRecord: () => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  onSwitchToB2C?: () => void;
  onLogout?: () => void;
  onOpenB2BPortal?: () => void;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  selectedEpisodeTitle,
  notifications,
  onMarkAsRead,
  onClearAll,
  onMarkAllAsRead,
  onSimulateRecord,
  isCollapsed,
  setIsCollapsed,
  onSwitchToB2C,
  onLogout,
  onOpenB2BPortal
}: SidebarProps) {
  // Premium Matte Charcoal theme color configuration
  const currentTheme = {
    bgHex: '#18181B',
    bgClass: 'bg-[#18181B]',
    borderClass: 'border-zinc-800/60',
    badgeBgClass: 'bg-zinc-900/30',
    textLightClass: 'text-zinc-300',
    textMutedClass: 'text-zinc-400',
    hoverBgClass: 'hover:bg-zinc-800/40',
    activeBgClass: 'bg-zinc-800/60',
    activeShadowColor: 'rgba(24,24,27,0.35)',
    footerBgClass: 'bg-zinc-950/90',
    indicatorRingClass: 'ring-[#18181B]'
  };

  const menuItems = [
    { id: 'dashboard', name: 'لوحة القياس العاطفي', icon: BarChart2 },
    { id: 'compare', name: 'مقارنة أداء الحلقات', icon: ArrowLeftRight },
    { id: 'leads', name: 'العملاء المحتملون الجاهزون', icon: Users, badge: '12' },
    { id: 'analysis', name: 'تحليل المشاعر والذكاء الاصطناعي', icon: MessageSquare },
    { id: 'insights', name: 'رؤية بوصلة كاست وتوصياتها', icon: Award },
    { id: 'showcase', name: 'معرض واجهات المنتجات', icon: Compass }
  ];

  const unreadCount = notifications.filter(n => n.isNew).length;
  const hasMultipleUnread = unreadCount > 0;

  return (
    <aside 
      id="dashboard-sidebar" 
      className={`${currentTheme.bgClass} text-white flex flex-col border-l ${currentTheme.borderClass} shrink-0 h-screen sticky top-0 transition-all duration-300 relative ${
        isCollapsed ? 'w-20' : 'w-80'
      }`}
    >
      {/* Absolute Border Overlapping Toggle Button (Chevron slider) */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-24 -left-4 z-50 w-8 h-8 rounded-full bg-[#06B6D4] text-white hover:bg-[#0891B2] flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 active:scale-95 transition-all outline-none border-2 group"
        style={{ borderColor: currentTheme.bgHex }}
        title={isCollapsed ? 'توسيع القائمة الجانبية' : 'طي القائمة الجانبية'}
        aria-label="Toggle Sidebar"
      >
        {isCollapsed ? (
          <ChevronLeft className="w-4.5 h-4.5 text-white font-bold group-hover:-translate-x-0.5 duration-150" />
        ) : (
          <ChevronRight className="w-4.5 h-4.5 text-white font-bold group-hover:translate-x-0.5 duration-150" />
        )}
      </button>

      {/* Title / Logo Header */}
      <div className={`p-6 border-b ${currentTheme.borderClass} flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center border border-zinc-800 shrink-0 cursor-pointer hover:scale-105 duration-200 p-1"
            title={isCollapsed ? 'انقر لتوسيع الشريط الجانبي' : 'انقر لطي الشريط الجانبي'}
          >
            <img 
              src={bawsalaLogo} 
              alt="BawsalaCast" 
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </div>
          {!isCollapsed && (
            <div className="animate-fadeIn">
              <h1 className="font-bold text-lg tracking-wider text-white">بوصلة كاست</h1>
              <p className="text-xs text-cyan-300 font-mono">Bawsala Cast • B2B</p>
            </div>
          )}
        </div>
      </div>

      {/* Kindergarten Profile Section */}
      <div className={`transition-all duration-300 ${isCollapsed ? 'p-2 mx-2 my-4 flex justify-center' : 'p-5 mx-4 my-4'} ${currentTheme.badgeBgClass} rounded-2xl border ${currentTheme.borderClass} flex items-center gap-4`}>
        <div 
          className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 cursor-pointer"
          title={isCollapsed ? 'روضة رياحين الجنة (حساب شريك نشط)' : undefined}
          onClick={isCollapsed ? () => setIsCollapsed(false) : undefined}
        >
          <Heart className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
        </div>
        {!isCollapsed && (
          <div className="min-w-0 animate-fadeIn">
            <p className={`text-xs ${currentTheme.textLightClass} font-medium`}>الجهة الشريكة</p>
            <h2 className="font-bold text-white truncate text-sm font-sans">روضة رياحين الجنة</h2>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[10px] text-emerald-400 font-mono">حساب نشط (المستوى القياسي)</span>
            </div>
          </div>
        )}
      </div>

      {/* Platform Switch Shortcut */}
      {onSwitchToB2C && (
        <div className="px-3 mb-4 animate-fadeIn">
          <button
            onClick={onSwitchToB2C}
            className={`w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00B4D8] to-[#1E3A8A] text-white rounded-xl font-bold hover:scale-105 active:scale-95 duration-150 shadow-[0_4px_12px_rgba(0,180,216,0.25)] text-xs cursor-pointer ${
              isCollapsed ? 'px-1' : ''
            }`}
            title="الانتقال إلى واجهة المستمع التفاعلية B2C"
          >
            <span className="text-sm">🎧</span>
            {!isCollapsed && <span className="animate-fadeIn">تطبيق المستمعين B2C</span>}
          </button>
        </div>
      )}

      {/* Navigation Links & Notifications list */}
      <div className="flex-1 px-4 space-y-1.5 overflow-y-auto mt-2">
        
        {/* Strategic B2B Portal Icon Card (أيقونة بوابة قطاع الأعمال) */}
        {onOpenB2BPortal && (
          isCollapsed ? (
            <div className="py-2 flex justify-center">
              <button
                onClick={onOpenB2BPortal}
                className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-950 via-slate-900 to-indigo-950 border border-cyan-500/30 text-[#00F5D4] flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 active:scale-95 duration-150 animate-pulse"
                title="بوابة قطاع الأعمال (شركاء بوصلة)"
              >
                <Building className="w-5 h-5 text-[#00F5D4]" />
              </button>
            </div>
          ) : (
            <div className="px-1 mb-4 animate-fadeIn">
              <button
                onClick={onOpenB2BPortal}
                className="w-full relative overflow-hidden rounded-2xl p-4 bg-gradient-to-r from-[#0d162d] via-[#091024] to-[#040817] border border-cyan-500/25 text-right cursor-pointer group hover:border-[#00F5D4] transition-all duration-300 shadow-[0_4px_20px_rgba(6,182,212,0.15)] flex flex-col gap-2"
                title="اضغط لاستكشاف باقات الرعاية لقطاع الأعمال والشركات"
              >
                {/* Decorative spotlight effect */}
                <span className="absolute top-0 right-0 w-16 h-16 bg-[#00F5D4]/10 rounded-full blur-xl pointer-events-none group-hover:bg-[#00F5D4]/20 transition-colors" />
                
                <div className="flex items-center justify-between w-full">
                  <span className="text-[9px] bg-[#00F5D4]/10 text-[#00F5D4] px-2 py-0.5 rounded border border-[#00F5D4]/20 font-bold uppercase tracking-wider">شركاء بوصلة</span>
                  <div className="w-6 h-6 rounded-lg bg-[#00F5D4]/10 flex items-center justify-center text-[#00F5D4] group-hover:scale-110 duration-200">
                    <Building className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="mt-1">
                  <h4 className="text-xs font-black text-white group-hover:text-cyan-300 transition-colors">مسار الأعمال وباقات المؤسسات</h4>
                  <p className="text-[10px] text-zinc-400 mt-0.5 leading-relaxed font-sans font-medium">برامج شراكة ربع ونصف سنوية استراتيجية، دعم كامل بـ الدفع المباشر.</p>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-850/60 pt-2 mt-1 select-none">
                  <span className="text-[9px] text-cyan-400 font-bold">استكشاف الباقات والاتصال</span>
                  <span className="text-xs text-cyan-400 group-hover:translate-x-1 duration-150">⬅️</span>
                </div>
              </button>
            </div>
          )
        )}

        {!isCollapsed && (
          <p className={`px-3 text-xs font-semibold ${currentTheme.textMutedClass} opacity-60 tracking-wider uppercase mb-2 animate-fadeIn`}>القوائم الرئيسية</p>
        )}
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              id={`sidebar-item-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0 py-4' : 'justify-between px-4 py-3.5'} rounded-xl transition-all duration-200 group text-right relative ${
                isActive 
                  ? `${currentTheme.activeBgClass} text-white font-bold border-r-4 border-cyan-400` 
                  : `${currentTheme.textLightClass}/80 ${currentTheme.hoverBgClass} hover:text-white`
              }`}
              style={isActive ? { boxShadow: `0 4px 12px ${currentTheme.activeShadowColor}` } : undefined}
              title={isCollapsed ? item.name : undefined}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 shrink-0 transition-colors ${
                  isActive ? 'text-cyan-400' : `${currentTheme.textMutedClass} group-hover:text-cyan-400`
                }`} />
                {!isCollapsed && <span className="text-sm font-sans animate-fadeIn">{item.name}</span>}
              </div>
              {item.badge && (
                isCollapsed ? (
                  <span className={`absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ${currentTheme.indicatorRingClass}`} />
                ) : (
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full animate-fadeIn ${
                    isActive 
                      ? 'bg-[#06B6D4] text-white font-mono' 
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )
              )}
            </button>
          );
        })}

        {/* Live Notification Center Panel */}
        {isCollapsed ? (
          <div className={`pt-6 my-4 border-t ${currentTheme.borderClass} flex flex-col items-center gap-4`}>
            <button
              onClick={() => setIsCollapsed(false)}
              className={`relative p-3 rounded-xl ${currentTheme.badgeBgClass} ${currentTheme.hoverBgClass} transition-all border ${currentTheme.borderClass} flex items-center justify-center group`}
              title={`التنبيهات الفورية الفعالة (${unreadCount} غير مقروء - انقر للتوسيع)`}
            >
              <Bell className={`w-5 h-5 ${hasMultipleUnread ? 'text-amber-400 animate-bounce' : `${currentTheme.textLightClass} group-hover:text-cyan-400`}`} />
              {unreadCount > 0 && (
                <span 
                  className="absolute -top-1 -right-1 bg-rose-500 text-white font-mono font-bold text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 shadow-md animate-pulse"
                  style={{ borderColor: currentTheme.bgHex }}
                >
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={onSimulateRecord}
              className={`p-3 rounded-xl ${currentTheme.badgeBgClass} ${currentTheme.hoverBgClass} transition-all border ${currentTheme.borderClass}`}
              title="محاكاة تنبيه قياسي (KPI Record)"
            >
              <Zap className="w-5 h-5 text-cyan-400 group-hover:scale-110 duration-200 animate-pulse" />
            </button>
          </div>
        ) : (
          <div className={`pt-6 my-4 border-t ${currentTheme.borderClass} animate-fadeIn`}>
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Bell className={`w-4 h-4 ${hasMultipleUnread ? 'text-amber-400 animate-bounce' : 'text-cyan-400'}`} />
                  {hasMultipleUnread && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500"></span>
                  )}
                </div>
                <h3 className="font-bold text-xs text-white">التنبيهات الفورية الفعالة</h3>
              </div>
              <div className="flex items-center gap-2">
                {hasMultipleUnread && (
                  <button 
                    onClick={onMarkAllAsRead} 
                    className="text-[10px] text-cyan-300 hover:underline hover:text-cyan-200 font-sans font-semibold"
                    title="تحديد الكل كمقروء"
                  >
                    قراءة الكل
                  </button>
                )}
                {notifications.length > 0 && (
                  <button 
                    onClick={onClearAll} 
                    className={`text-[10px] ${currentTheme.textMutedClass} hover:text-red-400 hover:underline font-sans font-semibold`}
                    title="مسح كافة التنبيهات"
                  >
                    حذف
                  </button>
                )}
              </div>
            </div>

            {/* List Wrapper */}
            <div className="space-y-2 max-h-56 overflow-y-auto mb-3 pr-1">
              {notifications.length === 0 ? (
                <div className={`py-5 text-center ${currentTheme.textMutedClass}/50 text-xs font-sans`}>
                  لا توجد تنبيهات نشطة حالياً.
                </div>
              ) : (
                notifications.map((notif) => {
                  const isNew = notif.isNew;
                  return (
                    <div 
                      id={`sidebar-notif-item-${notif.id}`}
                      key={notif.id}
                      onClick={() => {
                        onMarkAsRead(notif.id);
                        if (notif.type === 'lead') {
                          setActiveTab('leads');
                        } else {
                          setActiveTab('dashboard');
                        }
                      }}
                      className={`p-2.5 rounded-lg border text-right transition-all cursor-pointer relative hover:bg-black/20 ${
                        isNew 
                          ? `${currentTheme.badgeBgClass} border-cyan-500/40 text-white font-semibold` 
                          : `bg-black/10 ${currentTheme.borderClass} ${currentTheme.textLightClass}/85 hover:text-white`
                      }`}
                    >
                      <div className="flex gap-2 items-start">
                        <span className="mt-0.5 text-xs shrink-0">
                          {notif.type === 'record' ? '🏆' : notif.type === 'lead' ? '📞' : '🔔'}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-[11px] font-bold truncate leading-tight text-white">{notif.title}</h4>
                            {isNew && (
                              <span className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full shrink-0 animate-pulse mt-1" />
                            )}
                          </div>
                          <p className="text-[10px] text-blue-100 mt-0.5 leading-normal max-h-12 overflow-hidden overflow-ellipsis break-words font-sans">
                            {notif.description}
                          </p>
                          <span className={`text-[8px] ${currentTheme.textMutedClass} font-mono mt-1 block`}>{notif.time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* KPI and Status simulation test trigger */}
            <div className={`${currentTheme.footerBgClass} p-2.5 rounded-lg border ${currentTheme.borderClass} flex flex-col gap-1.5 animate-fadeIn`}>
              <span className={`text-[9px] ${currentTheme.textMutedClass} font-medium font-sans`}>تجربة محاكاة وصول المؤشرات التربوية لمستوى قياسي:</span>
              <button
                onClick={onSimulateRecord}
                className="w-full py-1.5 bg-[#06B6D4]/10 hover:bg-[#06B6D4]/20 text-cyan-300 border border-cyan-400/20 px-2 rounded duration-200 text-[10px] flex items-center justify-center gap-1 font-sans font-semibold cursor-pointer"
              >
                <Zap className="w-3 h-3 text-cyan-300" />
                <span>محاكاة تنبيه قياسي (KPI Record)</span>
              </button>
            </div>
          </div>
        )}

        {!isCollapsed && (
          <div className={`pt-6 my-4 border-t ${currentTheme.borderClass} animate-fadeIn`}>
            <p className={`px-3 text-xs font-semibold ${currentTheme.textMutedClass} opacity-60 tracking-wider uppercase mb-2`}>الحملة الإعلانية النشطة</p>
            <div className={`px-3 py-2 ${currentTheme.badgeBgClass} rounded-xl border ${currentTheme.borderClass}`}>
              <span className="text-[10px] bg-cyan-400/10 text-cyan-400 px-2 py-0.5 rounded font-mono font-medium">B2B INSIGHTS</span>
              <p className={`text-xs ${currentTheme.textLightClass} font-medium mt-1 truncate font-sans`}>{selectedEpisodeTitle}</p>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar Footer */}
      <div className={`p-4 border-t ${currentTheme.borderClass} mt-auto ${currentTheme.footerBgClass}`}>
        {onLogout && (
          <div className="mb-4">
            {isCollapsed ? (
              <button
                onClick={onLogout}
                className="w-10 h-10 mx-auto rounded-xl bg-red-950/20 hover:bg-red-900/40 border border-red-500/25 text-red-400 flex items-center justify-center transition-all cursor-pointer text-sm"
                title="تسجيل الخروج"
              >
                🚪
              </button>
            ) : (
              <button
                onClick={onLogout}
                className="w-full py-2 bg-red-950/30 hover:bg-red-900/40 border border-red-500/25 hover:border-red-400 text-red-400 text-xs font-bold font-sans rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                title="تسجيل الخروج للعودة لشاشة الدخول"
              >
                <span>🚪 تسجيل الخروج</span>
              </button>
            )}
          </div>
        )}

        {isCollapsed ? (
          <div className="flex flex-col items-center">
            <button
              onClick={() => setIsCollapsed(false)}
              className={`p-2 ${currentTheme.textMutedClass} hover:text-white transition-colors`}
              title="مركز الدعم والمساعدة"
            >
              <HelpCircle className={`w-5 h-5 ${currentTheme.textMutedClass} hover:text-cyan-400 transition-colors`} />
            </button>
          </div>
        ) : (
          <>
            <div className={`flex items-center justify-between ${currentTheme.textMutedClass} hover:text-white transition-colors px-2 text-xs cursor-pointer`}>
              <div className="flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <span className="font-sans">مركز الدعم والمساعدة</span>
              </div>
              <ChevronLeft className="w-4 h-4" />
            </div>
            <div className={`mt-3 pt-2 text-center text-[10px] ${currentTheme.textMutedClass} border-t ${currentTheme.borderClass} flex items-center justify-center gap-1 font-sans`}>
              <span>شريك بوصلة كاست © 2026</span>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
