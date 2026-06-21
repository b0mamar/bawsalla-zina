import React, { useState } from 'react';
// @ts-ignore
import bawsalaLogo from '../assets/images/bawsala_logo_v7.png';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Tablet,
  Laptop,
  CheckCircle,
  CreditCard,
  Send,
  ArrowUpRight,
  ArrowDownLeft,
  DollarSign,
  TrendingUp,
  Activity,
  UserCheck,
  Headphones,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
  Shield,
  Zap,
  Star,
  Compass,
  CircleDot,
  ArrowLeft,
  Maximize2,
  ChevronRight,
  Calendar,
  Layers,
  ShoppingBag
} from 'lucide-react';

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<'banking' | 'dashboard' | 'product'>('banking');
  
  // Banking Mockup Interactive States
  const [bankingBalance, setBankingBalance] = useState(48250.70);
  const [bankingCardType, setBankingCardType] = useState<'platinum' | 'obsidian'>('platinum');
  const [transferSuccess, setTransferSuccess] = useState(false);
  const [transferAmount, setTransferAmount] = useState('450');
  
  // Dashboard Mockup Interactive States
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);
  
  // Product Mockup Interactive States
  const [activeColor, setActiveColor] = useState<'titanium' | 'obsidian' | 'emerald'>('titanium');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Helper colors for Headphone customization
  const colorConfigs = {
    titanium: {
      name: 'تيتانيوم فضي (Silver Titanium)',
      bg: 'bg-zinc-200',
      accent: 'text-zinc-300',
      circle: 'bg-zinc-300 border-zinc-400',
      previewBg: 'from-zinc-900 to-zinc-950',
      glow: 'shadow-zinc-500/20'
    },
    obsidian: {
      name: 'أسود بركان (Obsidian Black)',
      bg: 'bg-zinc-800',
      accent: 'text-zinc-600',
      circle: 'bg-zinc-805 border-zinc-700',
      previewBg: 'from-[#0a0f1d] to-[#04060e]',
      glow: 'shadow-cyan-500/10'
    },
    emerald: {
      name: 'أخضر ملكي (Royal Emerald)',
      bg: 'bg-[#00f5d4]',
      accent: 'text-emerald-500',
      circle: 'bg-emerald-900 border-emerald-500',
      previewBg: 'from-emerald-950 to-emerald-990',
      glow: 'shadow-[#00f5d4]/20'
    }
  };

  const notifyTransfer = () => {
    setTransferSuccess(true);
    setBankingBalance(prev => prev - parseFloat(transferAmount || '0'));
    setTimeout(() => {
      setTransferSuccess(false);
    }, 3500);
  };

  return (
    <div className="space-y-8 animate-fadeIn" dir="rtl">
      {/* Intro Header & Tabs */}
      <div className="bg-[#111625] border border-zinc-800/40 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-cyan-300 bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
              معرض الواجهات والمنتجات الرقمية
            </span>
            <h2 className="text-xl md:text-2xl font-black text-white font-sans">
              تكامل الشعار مع النماذج الرقمية المتقدمة
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              استعراض احترافي لشعار <strong className="text-cyan-400 font-extrabold">بوصلة</strong> الجديد (الميكروفون والبوصلة) المدمج كعنصر شفاف عالي الدقة بدون أي خلفيات بيضاء في الواجهات الرقمية المختلفة.
            </p>
          </div>

          <div className="flex bg-[#0a0f1d] p-1 rounded-2xl border border-zinc-800 shrink-0 w-full md:w-auto">
            <button
              onClick={() => setActiveTab('banking')}
              className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'banking'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>تطبيق الخدمات البنكية</span>
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              <Tablet className="w-4 h-4" />
              <span>لوحة تحكم التابلت</span>
            </button>
            <button
              onClick={() => setActiveTab('product')}
              className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'product'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              <Headphones className="w-4 h-4" />
              <span>صفحة هبوط المنتج</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Showcase Area */}
      <div className="relative">
        <AnimatePresence mode="wait">
          
          {/* MOCKUP 1: Smartphone Banking App Home Screen */}
          {activeTab === 'banking' && (
            <motion.div
              key="banking"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:col-span-12 gap-8 items-center"
            >
              <div className="lg:col-span-12 flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-12 bg-slate-950/40 p-6 sm:p-10 rounded-3xl border border-zinc-800/40 relative overflow-hidden shadow-2xl">
                {/* Ambience glow elements */}
                <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full filter blur-[100px] pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full filter blur-[100px] pointer-events-none" />

                {/* Left Side: smartphone hardware container */}
                <div className="relative w-full max-w-[340px] aspect-[9/19] bg-[#090f1e] rounded-[48px] border-[6px] border-zinc-800 shadow-[0_30px_60px_rgba(0,0,0,0.8)] p-3 flex flex-col overflow-hidden shrink-0 select-none">
                  
                  {/* Speaker Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[22px] w-[130px] bg-zinc-800 rounded-b-2xl z-40 flex items-center justify-center">
                    <div className="h-1 w-10 bg-zinc-900 rounded-full mb-1" />
                    <div className="h-2 w-2 rounded-full bg-zinc-90 w-2.5 h-2.5 absolute right-4 mb-1" />
                  </div>

                  {/* Android Status Bar */}
                  <div className="flex justify-between items-center px-5 pt-3.5 pb-2 text-[10px] font-bold text-slate-400 font-sans z-30">
                    <div>12:45 م</div>
                    <div className="flex items-center gap-1.5">
                      <span>5G</span>
                      <div className="w-5 h-2.5 border border-slate-500 p-0.5 rounded flex items-center">
                        <div className="h-full w-4 bg-emerald-400" />
                      </div>
                    </div>
                  </div>

                  {/* Banking App Container */}
                  <div className="flex-1 flex flex-col rounded-[38px] bg-slate-950 text-white overflow-y-auto px-4 pb-4 font-sans text-right relative" style={{ direction: 'rtl' }}>
                    
                    {/* Header with bawsala logo in top-left position (upper-left) */}
                    {/* Note: In RTL view, right side is right and left side is left. The header will present the logo in the left section */}
                    <div className="flex items-center justify-between py-4 border-b border-zinc-900 z-10">
                      {/* Logo and Name on the left (upper-left in mockup layout) */}
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center p-1 relative shadow-inner">
                          <img 
                            src={bawsalaLogo} 
                            alt="Bawsala Logo" 
                            className="w-full h-full object-contain filter drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="text-right">
                          <h4 className="text-[10px] font-black tracking-wider leading-none text-white">بوصلة للخدمات</h4>
                          <span className="text-[7px] text-cyan-400 font-bold tracking-widest leading-none block">Bawsala Financial</span>
                        </div>
                      </div>

                      {/* Right side: Welcome and user avatar snippet */}
                      <div className="flex items-center gap-2">
                        <div className="text-left">
                          <span className="text-[8px] text-zinc-400 block font-light">أهلاً بك،</span>
                          <span className="text-[10px] font-extrabold text-white block">زين الخالدي</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 border border-cyan-500/20 flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-cyan-500/10">
                          ز
                        </div>
                      </div>
                    </div>

                    {/* Quick overview of live Balance with glass effect card */}
                    <div className="mt-4 relative">
                      {bankingCardType === 'platinum' ? (
                        <div className="bg-gradient-to-br from-[#1E3A8A] via-[#0F172A] to-[#1E3A8A] rounded-2xl p-4 border border-blue-500/20 shadow-xl relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-cyan-400/10 via-transparent to-transparent pointer-events-none" />
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <span className="text-[8px] uppercase tracking-widest text-[#00F5D4] font-black">البطاقة البلاتينية</span>
                              <h5 className="text-[10px] font-bold text-white/80 mt-1">بطاقة كاست الذكية</h5>
                            </div>
                            <CreditCard className="w-5 h-5 text-cyan-300" />
                          </div>
                          <div className="mb-4">
                            <span className="text-[9px] text-[#00B4D8] block">الرصيد المتاح الكلي</span>
                            <span className="text-lg font-black text-white font-mono">{bankingBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} دج</span>
                          </div>
                          <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono">
                            <span>4219 •••• •••• 5032</span>
                            <span>EXP: 12/29</span>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-[#12131C] via-[#050508] to-[#12131C] rounded-2xl p-4 border border-zinc-800 shadow-xl relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <span className="text-[8px] uppercase tracking-widest text-amber-400 font-black">أوبسيديان النخبة</span>
                              <h5 className="text-[10px] font-bold text-white/80 mt-1">البطاقة الحصرية</h5>
                            </div>
                            <Shield className="w-5 h-5 text-amber-400" />
                          </div>
                          <div className="mb-4">
                            <span className="text-[9px] text-amber-500/80 block">الرصيد المتاح الكلي</span>
                            <span className="text-lg font-black text-amber-100 font-mono">{(bankingBalance + 250000).toLocaleString('en-US', { minimumFractionDigits: 2 })} دج</span>
                          </div>
                          <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono">
                            <span>9012 •••• •••• 7748</span>
                            <span>EXP: 06/31</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card style selection buttons */}
                    <div className="flex gap-2 mt-3">
                      <button 
                        onClick={() => setBankingCardType('platinum')}
                        className={`flex-1 py-1.5 rounded-lg text-[9px] font-black border transition-all cursor-pointer ${
                          bankingCardType === 'platinum' 
                            ? 'bg-blue-950/50 border-cyan-500/50 text-[#00f5d4]' 
                            : 'bg-zinc-900/40 border-zinc-800 text-slate-400'
                        }`}
                      >
                        بلاتينية زرقاء
                      </button>
                      <button 
                        onClick={() => setBankingCardType('obsidian')}
                        className={`flex-1 py-1.5 rounded-lg text-[9px] font-black border transition-all cursor-pointer ${
                          bankingCardType === 'obsidian' 
                            ? 'bg-amber-950/20 border-amber-500/50 text-amber-400' 
                            : 'bg-zinc-900/40 border-zinc-800 text-slate-400'
                        }`}
                      >
                        أوبسيديان فاخرة
                      </button>
                    </div>

                    {/* Quick Transfer panel */}
                    <div className="bg-[#121625]/80 p-3 rounded-2xl border border-zinc-900 mt-4 text-right">
                      <h6 className="text-[10px] font-extrabold text-[#00F5D4] mb-2 flex items-center gap-1">
                        <Send className="w-3 h-3" />
                        <span>تحويل فوري سريع للأمهات والشركاء</span>
                      </h6>
                      <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-zinc-900">
                        <span className="text-[10px] font-bold text-slate-400 shrink-0 font-sans mr-1">المبلغ (دج):</span>
                        <input 
                          type="number" 
                          value={transferAmount}
                          onChange={(e) => setTransferAmount(e.target.value)}
                          className="bg-transparent text-white font-mono font-bold text-xs flex-1 text-left w-full focus:outline-none focus:ring-1 focus:ring-cyan-500/30 px-1"
                        />
                      </div>
                      
                      <button 
                        onClick={notifyTransfer}
                        className="w-full mt-2.5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[10px] rounded-xl flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-md"
                      >
                        <span>إرسال تحويل الآن</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Simulated Transfer Toast */}
                    <AnimatePresence>
                      {transferSuccess && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          className="bg-emerald-950/90 border border-emerald-500/40 p-2.5 rounded-xl mt-3 flex items-center gap-2 text-right relative overflow-hidden"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <span className="text-[9px] text-[#00f5d4] font-extrabold block">تم إرسال الحوالة البنكية بنجاح!</span>
                            <span className="text-[8px] text-slate-300 block leading-tight">تم خصم {transferAmount} دج للروضة التربوية.</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Recent Transactions List inside app */}
                    <div className="mt-4 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-bold text-[#00B4D8]">تاريخ العمليات</span>
                        <span className="text-[8px] text-slate-500 hover:underline cursor-pointer">عرض الكل</span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-zinc-900/40 hover:bg-zinc-900/60 transition-colors">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-emerald-950/40 rounded-lg flex items-center justify-center text-emerald-400 border border-emerald-900/30">
                              <ArrowDownLeft className="w-3.5 h-3.5" />
                            </div>
                            <div className="text-right">
                              <span className="text-[9px] font-bold text-white block">تحويل وارد من روضة الرياحين</span>
                              <span className="text-[7px] text-slate-500 block">منذ ساعتين</span>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold font-mono text-emerald-400">+12,500.00 دج</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-zinc-900/40 hover:bg-zinc-900/60 transition-colors">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-rose-950/40 rounded-lg flex items-center justify-center text-rose-400 border border-rose-900/30">
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </div>
                            <div className="text-right">
                              <span className="text-[9px] font-bold text-white block">دفع باقة بوصلة كاست B2B</span>
                              <span className="text-[7px] text-slate-500 block">أمس، 02:30 م</span>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold font-mono text-rose-400">-5,000.00 دج</span>
                        </div>
                      </div>
                    </div>

                  </div>
                  
                </div>

                {/* Right Side: Showcase Metadata and descriptions */}
                <div className="flex-1 w-full space-y-6 text-right">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-500/20 flex items-center justify-center shadow-lg text-cyan-400">
                      <Smartphone className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <div>
                      <span className="text-[10px] text-cyan-300 font-extrabold uppercase">النموذج الأول: شاشة الموبايل</span>
                      <h3 className="text-lg font-black text-white font-sans mt-0.5">تطبيق الهاتف الذكي المالي (الوضع الداكن)</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    تم تكامل الشعار الفني البسيط لـ <strong className="text-white font-extrabold">بوصلة كاست</strong> في الركن الأيسر العلوي من رأس الصفحة (Header) لتطبيق الخدمات البنكية والاستشاري المالي الذكي.
                  </p>

                  <div className="bg-[#0a0f1d] rounded-2xl p-5 border border-zinc-800/60 space-y-3.5">
                    <h4 className="text-xs font-bold text-white mb-2 pb-2 border-b border-zinc-900">مميزات التكامل في الواجهة:</h4>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#00f5d4] shrink-0 mt-0.5" />
                        <span><strong className="text-white font-bold">بدون خلفية بيضاء</strong>: يندمج ميكروفون البوصلة الشفاف بنسبة 100% مع شبكة ألوان الواجهة البنكية الداكنة المريحة للعين.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#00f5d4] shrink-0 mt-0.5" />
                        <span><strong className="text-white font-bold">حواف متناسقة وحادة</strong>: يعطي الشعار مظهراً رفيعاً ولامعاً بجانب الاسم المالي الملحق لبوصلة للتأمين والتربية.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#00f5d4] shrink-0 mt-0.5" />
                        <span><strong className="text-white font-bold">قابلية مريحة للتفاعل</strong>: تدعم الشاشة النموذجية إمكانية النقر وتغيير أنواع البطاقات المالية واستعراض الإيصال التربوي وتحويل المبالغ.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1.5 bg-[#121625] text-cyan-400 font-mono text-[10px] font-bold rounded-lg border border-cyan-500/10">Ultra HD</span>
                    <span className="px-3 py-1.5 bg-[#121625] text-cyan-400 font-mono text-[10px] font-bold rounded-lg border border-cyan-500/10">Glassmorphism</span>
                    <span className="px-3 py-1.5 bg-[#121625] text-cyan-400 font-mono text-[10px] font-bold rounded-lg border border-cyan-500/10">RTL Native</span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* MOCKUP 2: Tablet Dashboard Interface in Light Mode */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:col-span-12 gap-8 items-center"
            >
              <div className="lg:col-span-12 flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-12 bg-slate-100 p-6 sm:p-10 rounded-3xl border border-zinc-200 shadow-2xl relative overflow-hidden">
                {/* Decorative background shadow for premium tablet look */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/5 rounded-full filter blur-[80px]" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/5 rounded-full filter blur-[80px]" />

                {/* Left Side: Tablet device frame designed in premium high resolution */}
                <div className="relative w-full max-w-[540px] aspect-[16/10] bg-zinc-900 rounded-[32px] border-[5px] border-zinc-850 shadow-[0_25px_50px_rgba(0,0,0,0.3)] p-2.5 flex flex-col overflow-hidden shrink-0 select-none">
                  
                  {/* Tablet Screen Container */}
                  <div className="flex-1 flex flex-col rounded-[22px] bg-slate-50 text-slate-800 overflow-hidden text-right relative font-sans" style={{ direction: 'rtl' }}>
                    
                    {/* Header in Deep Premium Navy/Black Slate (contrast for white logo) */}
                    <div className="bg-[#0e1628] text-white px-4 py-3 flex items-center justify-between z-10 border-b border-blue-900/30">
                      
                      {/* Compass Mic Logo positioned in the left header (upper-left header) */}
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center p-1 shadow-inner relative group-hover:scale-105 transition-transform">
                          <img 
                            src={bawsalaLogo} 
                            alt="Bawsala Logo" 
                            className="w-full h-full object-contain filter drop-shadow-[0_0_2.5px_rgba(255,255,255,0.95)]"
                          />
                        </div>
                        <div className="text-right">
                          <h4 className="text-[10px] font-black tracking-wider leading-none text-white">بوصلة كاست لوحة القياس</h4>
                          <span className="text-[7px] text-cyan-400 font-extrabold tracking-widest leading-none mt-1 block">LIGHT TABLET PROTO</span>
                        </div>
                      </div>

                      {/* Right side status & filters */}
                      <div className="flex items-center gap-2.5 text-[9px] font-bold">
                        <div className="flex items-center gap-1.5 bg-slate-900/40 px-2 py-1 rounded-md border border-zinc-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          <span>متصل بالخادم التربوي</span>
                        </div>
                        <span className="text-slate-400">تحديث: الآن</span>
                      </div>
                    </div>

                    {/* Dashboard body in clean elegant light theme styling */}
                    <div className="flex-1 p-3.5 space-y-3 bg-slate-50 overflow-y-auto">
                      
                      {/* Grid for top metrics with hover simulation */}
                      <div className="grid grid-cols-3 gap-2.5">
                        
                        <div 
                          onMouseEnter={() => setHoveredMetric('m1')}
                          onMouseLeave={() => setHoveredMetric(null)}
                          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                            hoveredMetric === 'm1' 
                              ? 'bg-slate-100 border-indigo-600 shadow-md scale-102' 
                              : 'bg-white border-slate-205/80 shadow-sm'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[8px] font-extrabold text-slate-500">مجموع المستمعين</span>
                            <UserCheck className="w-3.5 h-3.5 text-indigo-600" />
                          </div>
                          <span className="text-xs font-black text-slate-900 font-mono">15,480 أُم</span>
                          <span className="text-[7px] font-bold text-emerald-600 block mt-1">+18.5% هذا الأسبوع</span>
                        </div>

                        <div 
                          onMouseEnter={() => setHoveredMetric('m2')}
                          onMouseLeave={() => setHoveredMetric(null)}
                          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                            hoveredMetric === 'm2' 
                              ? 'bg-slate-100 border-[#06B6D4] shadow-md scale-102' 
                              : 'bg-white border-slate-205/80 shadow-sm'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[8px] font-extrabold text-slate-500">مؤشر الطمأنينة العام</span>
                            <Activity className="w-3.5 h-3.5 text-[#06B6D4]" />
                          </div>
                          <span className="text-xs font-black text-slate-900 font-mono">82% (مستقر)</span>
                          <span className="text-[7px] font-bold text-emerald-600 block mt-1">+9.8% تفاعل ناضج</span>
                        </div>

                        <div 
                          onMouseEnter={() => setHoveredMetric('m3')}
                          onMouseLeave={() => setHoveredMetric(null)}
                          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                            hoveredMetric === 'm3' 
                              ? 'bg-slate-100 border-[#00F5D4] shadow-md scale-102' 
                              : 'bg-white border-slate-205/80 shadow-sm'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[8px] font-extrabold text-slate-500">العملاء المهتمون (Leads)</span>
                            <CircleDot className="w-3.5 h-3.5 text-[#00F5D4]" />
                          </div>
                          <span className="text-xs font-black text-slate-900 font-mono">145 عائلة مهتمة</span>
                          <span className="text-[7px] font-bold text-slate-400 block mt-1">تفريغ مباشر من الحملة</span>
                        </div>

                      </div>

                      {/* Line graph simulated dynamically with clean SVG rendering */}
                      <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-sm relative overflow-hidden">
                        <div className="flex justify-between items-center mb-2">
                          <div>
                            <span className="text-[9px] font-bold text-indigo-950">رصد وتحليل تفاعلات الأمهات اللحظي</span>
                            <span className="text-[7px] text-slate-400 block font-light">مقارنة بمؤشر الاحتفاظ والتلقي</span>
                          </div>
                          
                          <div className="flex bg-slate-100 p-0.5 rounded-md border border-slate-200">
                            <button 
                              onClick={() => setTimeRange('daily')}
                              className={`px-2 py-0.5 text-[8px] font-extrabold rounded-md cursor-pointer ${timeRange === 'daily' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                            >
                              يومي
                            </button>
                            <button 
                              onClick={() => setTimeRange('weekly')}
                              className={`px-2 py-0.5 text-[8px] font-extrabold rounded-md cursor-pointer ${timeRange === 'weekly' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                            >
                              أسبوعي
                            </button>
                            <button 
                              onClick={() => setTimeRange('monthly')}
                              className={`px-2 py-0.5 text-[8px] font-extrabold rounded-md cursor-pointer ${timeRange === 'monthly' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                            >
                              شهري
                            </button>
                          </div>
                        </div>

                        {/* Interactive dynamic graph graphic using SVG */}
                        <div className="relative h-20 w-full mt-2 flex items-end">
                          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                            {/* Path 1: Sentiment level */}
                            <path 
                              d={
                                timeRange === 'daily' 
                                  ? "M 0 25 Q 20 8, 40 18 T 80 5 T 100 22" 
                                  : timeRange === 'weekly'
                                    ? "M 0 20 Q 25 5, 50 15 T 75 8 T 100 12"
                                    : "M 0 16 Q 30 10, 60 18 T 100 4"
                              }
                              fill="none" 
                              stroke="url(#sentimentGrad)" 
                              strokeWidth="1.2"
                              strokeLinecap="round"
                            />
                            {/* Path 2: Retention level */}
                            <path 
                              d={
                                timeRange === 'daily' 
                                  ? "M 0 28 Q 20 15, 50 22 T 80 18 T 100 8" 
                                  : timeRange === 'weekly'
                                    ? "M 0 24 Q 30 12, 60 25 T 100 16"
                                    : "M 0 20 Q 20 18, 50 14 T 100 10"
                              }
                              fill="none" 
                              stroke="url(#retentionGrad)" 
                              strokeWidth="0.8"
                              strokeDasharray="1.5,1"
                              strokeLinecap="round"
                            />
                            <defs>
                              <linearGradient id="sentimentGrad" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#4F46E5" />
                                <stop offset="50%" stopColor="#06B6D4" />
                                <stop offset="100%" stopColor="#10B981" />
                              </linearGradient>
                              <linearGradient id="retentionGrad" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#9333EA" />
                                <stop offset="100%" stopColor="#3B82F6" />
                              </linearGradient>
                            </defs>
                          </svg>
                          
                          {/* Y-axis micro-grids */}
                          <div className="w-full h-full flex flex-col justify-between border-b border-r border-slate-200 pointer-events-none select-none">
                            <div className="w-full border-t border-dashed border-slate-100" />
                            <div className="w-full border-t border-dashed border-slate-100" />
                            <div className="w-full border-t border-dashed border-slate-100" />
                          </div>
                        </div>

                        {/* Graph Legend */}
                        <div className="flex gap-4 mt-2 justify-end text-[7px] text-slate-500 font-sans font-bold">
                          <span className="flex items-center gap-1">
                            <span className="w-2.5 h-0.5 bg-indigo-600 rounded"></span>
                            <span>الطمأنينة العامة (Sentiment)</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="w-2.5 h-0.5 bg-cyan-500 border-dashed rounded"></span>
                            <span>معدل احتفاظ البث (Retention)</span>
                          </span>
                        </div>

                      </div>

                      {/* Campaign feedback table preview */}
                      <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-sm">
                        <span className="text-[9px] font-black text-slate-900 block mb-2">رصد طلبات شراكة B2B التربوية المعلقة</span>
                        <div className="overflow-x-auto text-[8px] font-bold">
                          <table className="w-full text-right">
                            <thead>
                              <tr className="border-b border-slate-200 text-slate-400">
                                <th className="p-1 pb-1.5">الشركة الراعية</th>
                                <th className="p-1 pb-1.5">الباقة</th>
                                <th className="p-1 pb-1.5">الحالة</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-105">
                              <tr>
                                <td className="p-1 py-1.5">مدرسة أجيال دج</td>
                                <td className="p-1 py-1.5 font-mono">B2B Premium (6 Mo)</td>
                                <td className="p-1 py-1.5"><span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-extrabold text-[7px]">نشط</span></td>
                              </tr>
                              <tr>
                                <td className="p-1 py-1.5">حضانة بسمات الغد</td>
                                <td className="p-1 py-1.5 font-mono">B2B Deluxe (12 Mo)</td>
                                <td className="p-1 py-1.5"><span className="bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-extrabold text-[7px]">مراجعة</span></td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Right Side: Mockup Metadata and light theme specs */}
                <div className="flex-1 w-full space-y-6 text-right text-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 border border-indigo-200 flex items-center justify-center shadow-md text-indigo-700">
                      <Tablet className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <div>
                      <span className="text-[10px] text-indigo-600 font-extrabold uppercase">النموذج الثاني: شاشة التابلت</span>
                      <h3 className="text-lg font-black text-indigo-950 font-sans mt-0.5">لوحة تحكم إدارية للشركاء (الوضع الفاتح)</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    يتطلب تصميم النماذج في الوضع الفاتح (Light Mode) أقصى درجات الذكاء لتأمين شعار غامق أو توفير بار علوي داكن فخم متباين لتثبيت الشعار الأبيض الشفاف لـ <strong className="text-indigo-950 font-bold">بوصلة</strong> بأناقة وبدون تشويش.
                  </p>

                  <div className="bg-white rounded-2xl p-5 border border-zinc-200 space-y-3.5 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-900 mb-2 pb-2 border-b border-slate-100">تفاصيل تكامل الشعار التبايني:</h4>
                    <ul className="space-y-2.5 text-xs text-slate-600">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                        <span><strong className="text-slate-900 font-bold">شريط تحكم داكن (Obsidian Header)</strong>: يحل مشكلة تباين الخلفية الفاتحة عبر تصميم بار علوي عميق باللون الكحلي الداكن لإعطاء لمسة فنية منبثقة وواضحة.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                        <span><strong className="text-slate-900 font-bold">بساطة خطوط الفن (Pure Outlines)</strong>: تضمن تماسك الخطوط الطولية في الميكروفون والدائرة الموجهة للاتجاهات الأربعة على مختلف الأبعاد بدقة كاملة.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                        <span><strong className="text-slate-900 font-bold">عناصر تفاعلية رائعة</strong>: نموذج تفاعلي حي يستجيب لتمرير مؤشر الماوس لتحديث التحليلات المبيانية لروضات رعاية الطفولة مجاناً.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1.5 bg-slate-200 text-slate-700 font-mono text-[10px] font-bold rounded-lg border border-slate-300">Widescreen 16:10</span>
                    <span className="px-3 py-1.5 bg-slate-200 text-slate-700 font-mono text-[10px] font-bold rounded-lg border border-slate-300">Light Dashboard</span>
                    <span className="px-3 py-1.5 bg-slate-200 text-slate-700 font-mono text-[10px] font-bold rounded-lg border border-slate-300">SVG Graphics</span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* MOCKUP 3: Premium Wireless Headphone Product Landing Page Banner */}
          {activeTab === 'product' && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:col-span-12 gap-8 items-center"
            >
              <div className="lg:col-span-12 flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-12 bg-zinc-950 p-6 sm:p-10 rounded-3xl border border-zinc-850 shadow-2xl relative overflow-hidden">
                
                {/* Visual Audio Waveform Simulation BG behind landing page */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/20 via-slate-950 to-purple-950/20 pointer-events-none" />
                
                {/* Left Side: Product landing page responsive web desktop banner mockup */}
                <div className="relative w-full max-w-[540px] aspect-[16/10] bg-zinc-900 rounded-[28px] border-[5px] border-zinc-800 shadow-[0_30px_60px_rgba(0,0,0,0.7)] p-2.5 flex flex-col overflow-hidden shrink-0 select-none">
                  
                  {/* Web Page Frame */}
                  <div className={`flex-1 flex flex-col rounded-[18px] text-white overflow-hidden relative font-sans transition-all duration-500 bg-gradient-to-b ${colorConfigs[activeColor].previewBg}`} style={{ direction: 'rtl' }}>
                    
                    {/* Top Header of Website Banner */}
                    <div className="px-4 py-3 flex items-center justify-between border-b border-white/5 z-20 backdrop-blur-md bg-black/25">
                      {/* Logo positioned in the upper-left section of mock header */}
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-zinc-950/60 border border-white/10 flex items-center justify-center p-1.5">
                          <img 
                            src={bawsalaLogo} 
                            alt="Bawsala Logo" 
                            className="w-full h-full object-contain filter drop-shadow-[0_0_2.5px_rgba(255,255,255,1)]"
                          />
                        </div>
                        <span className="text-[10px] font-black tracking-widest text-[#00F5D4] font-sans">BAWSALA SOUND</span>
                      </div>

                      {/* Web navigation links */}
                      <div className="hidden xs:flex items-center gap-4 text-[7.5px] font-black text-slate-300">
                        <span className="hover:text-[#00F5D4] cursor-pointer">المميزات</span>
                        <span className="hover:text-[#00F5D4] cursor-pointer text-white">الراحة التامة</span>
                        <span className="hover:text-[#00F5D4] cursor-pointer">طلب شراء</span>
                      </div>

                      {/* CTA in header */}
                      <div className="flex items-center gap-1.5 text-[8px] bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-2.5 py-1 rounded-full font-black cursor-pointer shadow-md">
                        <ShoppingBag className="w-2.5 h-2.5" />
                        <span>تسوق الآن</span>
                      </div>
                    </div>

                    {/* Banner main content flow */}
                    <div className="flex-1 p-4 flex flex-col justify-between relative z-10 text-right">
                      
                      {/* Interactive audio pulse waves behind headphones */}
                      {isAudioPlaying && (
                        <div className="absolute inset-x-0 bottom-4 flex justify-center items-center gap-1.5 pointer-events-none opacity-40">
                          <span className="w-1 h-8 bg-[#00F5D4] rounded-full animate-bounce [animation-delay:0.1s]"></span>
                          <span className="w-1 h-12 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.3s]"></span>
                          <span className="w-1 h-16 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.5s]"></span>
                          <span className="w-1 h-20 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                          <span className="w-1 h-16 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.6s]"></span>
                          <span className="w-1 h-12 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                          <span className="w-1 h-8 bg-[#00F5D4] rounded-full animate-bounce [animation-delay:0.25s]"></span>
                        </div>
                      )}

                      <div className="space-y-1.5 mt-1 max-w-[240px]">
                        <span className="text-[7.5px] text-cyan-300 font-extrabold uppercase tracking-widest block bg-white/5 py-0.5 px-2 rounded-full w-fit">المجموعة الاحترافية الفاخرة</span>
                        <h2 className="text-sm font-black text-white leading-snug font-sans">بوصلة برو ساوند Compass Pro 🎧</h2>
                        <p className="text-[9px] text-slate-300 leading-relaxed font-sans font-light">
                          سماعات ذكية مجهزة مسبقاً لاستشعار الحالة المزاجية، وعزل الضوضاء التفاعلي المحتسب بالذكاء الاصطناعي بنقاء فائق 100%.
                        </p>
                      </div>

                      {/* Simulated interactive premium headphone device graphic display */}
                      <div className="absolute right-4 bottom-4 w-[200px] h-full flex items-center justify-center pointer-events-none">
                        <div className="relative">
                          {/* Pulsing glow under headphone circle */}
                          <div className={`absolute -inset-4 rounded-full filter blur-xl opacity-30 animate-pulse transition-all duration-500 ${colorConfigs[activeColor].glow}`} />
                          
                          {/* Premium aesthetic Headphones outline container rendered beautifully with responsive CSS */}
                          <div className="relative w-28 h-28 flex items-center justify-center">
                            <Headphones className={`w-24 h-24 stroke-[1.1] transition-colors duration-500 ${colorConfigs[activeColor].accent}`} />
                            <div className="absolute w-2 h-2 rounded-full bg-white/40 left-6 top-1/2 animate-ping" />
                            <div className="absolute w-2 h-2 rounded-full bg-white/40 right-6 top-1/2 animate-ping" />
                          </div>
                        </div>
                      </div>

                      <div className="mt-auto space-y-2">
                        {/* Audio play test click action */}
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => setIsAudioPlaying(!isAudioPlaying)}
                            className="bg-[#121625]/90 border border-white/10 hover:border-[#00F5D4]/20 text-white p-1.5 rounded-full flex items-center justify-center shrink-0 cursor-pointer shadow-md"
                          >
                            {isAudioPlaying ? (
                              <VolumeX className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5 text-[#00F5D4] animate-pulse" />
                            )}
                          </button>
                          <span className="text-[8px] text-slate-400 font-bold block max-w-[150px]">
                            {isAudioPlaying ? 'تنبيه: يتم تشغيل البث الصوتي المحاكي... ' : 'انقر لسماع عينة جودة الصوت المحاكي 🔈'}
                          </span>
                        </div>

                        {/* Interactive Color selector buttons */}
                        <div className="flex items-center gap-2 pt-1 border-t border-white/5">
                          <span className="text-[8px] text-slate-400 font-bold">الألوان المتوفرة:</span>
                          <div className="flex gap-1.5">
                            <span 
                              onClick={() => setActiveColor('titanium')}
                              className={`w-3 h-3 rounded-full bg-zinc-300 border cursor-pointer hover:scale-110 active:scale-90 transition-all ${activeColor === 'titanium' ? 'ring-1 ring-[#00F5D4] ring-offset-1 ring-offset-black' : 'border-black'}`}
                              title="Titanium"
                            />
                            <span 
                              onClick={() => setActiveColor('obsidian')}
                              className={`w-3 h-3 rounded-full bg-zinc-805 border cursor-pointer hover:scale-110 active:scale-90 transition-all ${activeColor === 'obsidian' ? 'ring-1 ring-[#00F5D4] ring-offset-1 ring-offset-black' : 'border-black'}`}
                              title="Obsidian"
                            />
                            <span 
                              onClick={() => setActiveColor('emerald')}
                              className={`w-3 h-3 rounded-full bg-[#00f5d4] border cursor-pointer hover:scale-110 active:scale-90 transition-all ${activeColor === 'emerald' ? 'ring-1 ring-[#00F5D4] ring-offset-1 ring-offset-black' : 'border-black'}`}
                              title="Emerald"
                            />
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Right Side: Mockup Metadata and light theme specs */}
                <div className="flex-1 w-full space-y-6 text-right text-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-950/80 border border-cyan-500/20 flex items-center justify-center shadow-lg text-cyan-400">
                      <Headphones className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <div>
                      <span className="text-[10px] text-cyan-300 font-extrabold uppercase">النموذج الثالث: لاندينج بيج ببانر</span>
                      <h3 className="text-lg font-black text-white font-sans mt-0.5">سماعات بوصلة الإستوديو (صفحة الهبوط الفاخرة)</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    سماعات الأذن المخصصة لخطوط الماستر والاستماع عالي الجودة لبوصلة كاست تمثل الفخر الفني للمشروع. يبرز الشعار الشفاف في الهيدر بنعومة وبدن تدرج لوني أبيض خلفي.
                  </p>

                  <div className="bg-[#0a0f1d] rounded-2xl p-5 border border-zinc-800/60 space-y-3.5">
                    <h4 className="text-xs font-bold text-white mb-2 pb-2 border-b border-zinc-900">أسرار التكامل الجمالية للمنتج:</h4>
                    <ul className="space-y-2.5 text-xs text-slate-305">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#00f5d4] shrink-0 mt-0.5" />
                        <span><strong className="text-white font-bold">تكافؤ شفاف بلا عيوب</strong>: يطفو الشعار الأبيض بدون أي تشويه طولي، محافظاً على دقة تفاصيل الزوايا والميكروفون بالكامل.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#00f5d4] shrink-0 mt-0.5" />
                        <span><strong className="text-white font-bold">بناء صفحات الهبوط الراقية</strong>: يمكنك تجربة النقر على خيارات الألوان وسماع الموجات الصوتية بشكل تفاعلي بالكامل لتجربة محاكاة مثالية.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#00f5d4] shrink-0 mt-0.5" />
                        <span><strong className="text-white font-bold">متوافق بالكامل</strong>: لا توجد أي خلفيات مخفية أو تشوهات بكسلية؛ مما يجعله جاهز النشر على نيتليفاي (Netlify) بأي مقاس.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1.5 bg-[#121625] text-cyan-400 font-mono text-[10px] font-bold rounded-lg border border-cyan-500/10">Studio Landings</span>
                    <span className="px-3 py-1.5 bg-[#121625] text-cyan-400 font-mono text-[10px] font-bold rounded-lg border border-cyan-500/10">Audio Dynamic Pulse</span>
                    <span className="px-3 py-1.5 bg-[#121625] text-cyan-400 font-mono text-[10px] font-bold rounded-lg border border-cyan-500/10">Perfect Contrast</span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
