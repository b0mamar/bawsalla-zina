import React, { useState } from 'react';
// @ts-ignore
import bawsalaLogo from '../assets/images/bawsala_logo_v7.png';
import { motion } from 'motion/react';
import { 
  Compass, 
  User, 
  Lock, 
  Building, 
  Radio, 
  ShieldCheck, 
  Sparkles, 
  ArrowLeft,
  Tv,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (user: { username: string; role: 'listener' | 'company' | 'admin'; name: string }) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'listener' | 'company' | 'admin'>('listener');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Predefined demo accounts for easy testing
  const demoUsers = [
    { username: 'listener', password: '123', name: 'أم مروان الماجري (مستمع)', role: 'listener' as const, label: 'مستمع (B2C)', icon: Radio, desc: 'الوصول لتطبيق المستمعين والبودكاست والجوائز' },
    { username: 'company', password: '123', name: 'إدارة روضة رياحين الجنة (شركة)', role: 'company' as const, label: 'شركة راعية (B2B)', icon: Building, desc: 'التحليل السلوكي ومؤشرات الطمأنينة والاحصائيات' },
    { username: 'admin', password: '123', name: 'مدير المنصة (أدمن)', role: 'admin' as const, label: 'الأدمن الرئيسي (Admin)', icon: ShieldCheck, desc: 'إضافة الحلقات وإدارة البودكاست والنظام بالكامل' },
  ];

  // Load existing users from local storage or form initial ones
  const getUsersFromStorage = () => {
    const stored = localStorage.getItem('bawsala_users');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return demoUsers;
      }
    }
    // Set initial
    localStorage.setItem('bawsala_users', JSON.stringify(demoUsers));
    return demoUsers;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
      setError('يرجى ملء كافة حقول تسجيل الدخول.');
      return;
    }

    const allUsers = getUsersFromStorage();
    const matched = allUsers.find(
      (u: any) => u.username === username.toLowerCase().trim() && u.password === password
    );

    if (matched) {
      onLoginSuccess({ username: matched.username, role: matched.role, name: matched.name });
    } else {
      setError('خطأ في اسم المستخدم أو كلمة المرور. جرب استعمال حساب التجربة السريع.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!username || !password || !fullName) {
      setError('يرجى ملء جميع الحقول المطلوبة لإنشاء حساب.');
      return;
    }

    const allUsers = getUsersFromStorage();
    const exists = allUsers.some((u: any) => u.username === username.toLowerCase().trim());

    if (exists) {
      setError('اسم المستخدم هذا موجود مسبقاً. يرجى اختيار اسم مستخدم آخر.');
      return;
    }

    const newUser = {
      username: username.toLowerCase().trim(),
      password,
      name: fullName,
      role
    };

    const updated = [...allUsers, newUser];
    localStorage.setItem('bawsala_users', JSON.stringify(updated));

    setSuccessMsg('تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.');
    setTimeout(() => {
      setIsRegistering(false);
      setUsername(newUser.username);
      setPassword(newUser.password);
    }, 1500);
  };

  const handleDemoLogin = (demo: typeof demoUsers[0]) => {
    // Directly log in
    onLoginSuccess({ username: demo.username, role: demo.role, name: demo.name });
  };

  return (
    <div className="min-h-screen bg-[#070b19] flex flex-col items-center justify-center px-4 relative overflow-hidden" dir="rtl">
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      {/* Main Logo & Platform Branding */}
      <div className="text-center z-10 mb-4 max-w-xl animate-fadeIn">
        <div className="flex flex-col items-center mb-4">
          <div className="w-32 h-32 md:w-40 md:h-40 flex items-center justify-center mb-0 transition-all duration-300">
            <img 
              src={bawsalaLogo} 
              alt="BawsalaCast Logo" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(0,180,216,0.45)]"
            />
          </div>
          <span className="font-mono text-xs md:text-sm tracking-[0.3em] text-[#00B4D8] font-black uppercase select-none animate-pulse-slow">BAWSALA CAST</span>
        </div>
        
        <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight font-sans max-w-sm mx-auto px-2 flex flex-col gap-0.5 items-center">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#00B4D8] drop-shadow-sm">بوصلة كاست</span>
          <span className="text-xs sm:text-xs md:text-sm font-bold text-[#00F5D4] bg-slate-900/60 border border-[#00F5D4]/20 py-0.5 px-3 rounded-full mt-0.5 backdrop-blur-sm">للبودكاست المؤسساتي التفاعلي</span>
        </h1>
        <p className="text-[11px] text-[#94A3B8] mt-1.5 font-sans font-medium line-clamp-2 max-w-xs mx-auto">
          المنصة الصوتية والتفاعلية الأولى المصممة لبث المحتوى الهادف وتوليد التحليلات السلوكية
        </p>
      </div>

      {/* Grid container for Login Form and Sandbox Accounts info */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 z-10 relative">
        
        {/* Left column / prefilled options (Sandbox users) */}
        <div className="md:col-span-5 flex flex-col justify-center gap-4">
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-2xl p-6 border border-zinc-800/60 shadow-lg text-right">
            <h3 className="text-base font-extrabold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00F5D4]" />
              <span>تسجيل دخول سريع للتجربة (بدون إدخال)</span>
            </h3>
            <p className="text-xs text-zinc-400 mb-5 font-sans leading-relaxed">
              اختر أحد الحسابات التجريبية الجاهزة للانتقال تلقائياً للواجهة المخصصة لكل دور:
            </p>

            <div className="space-y-3.5">
              {demoUsers.map((demo) => {
                const DemoIcon = demo.icon;
                let colorClass = "text-sky-400 bg-sky-950/30 border border-sky-500/20";
                if (demo.role === 'company') {
                  colorClass = "text-emerald-400 bg-emerald-900/20 border border-emerald-500/20";
                } else if (demo.role === 'admin') {
                  colorClass = "text-purple-400 bg-purple-950/20 border border-purple-500/20";
                }

                return (
                  <button
                    key={demo.role}
                    onClick={() => handleDemoLogin(demo)}
                    className="w-full text-right p-4 rounded-xl bg-slate-950/50 hover:bg-slate-950 border border-zinc-800 hover:border-cyan-500/30 transition-all flex items-center justify-between group cursor-pointer active:scale-98"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`p-2.5 rounded-lg shrink-0 ${colorClass}`}>
                        <DemoIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 text-right">
                        <h4 className="text-sm font-extrabold text-white group-hover:text-[#00F5D4] transition-colors">{demo.label}</h4>
                        <p className="text-[10px] text-zinc-400 mt-1 truncate max-w-[200px] md:max-w-xs">{demo.desc}</p>
                      </div>
                    </div>
                    <span className="text-xs text-[#00F5D4] font-bold group-hover:translate-x-[-4px] transition-transform">دخول ←</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column / Auth forms */}
        <div className="md:col-span-7">
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 border border-zinc-700/50 shadow-2xl relative text-right flex flex-col justify-between h-full">
            
            <div>
              {/* Form header toggle tabs */}
              <div className="flex border-b border-zinc-800 pb-4 mb-6">
                <button
                  onClick={() => { setIsRegistering(false); setError(''); setSuccessMsg(''); }}
                  className={`flex-1 text-center pb-2 text-sm font-black transition-all ${
                    !isRegistering ? 'text-[#00F5D4] border-b-2 border-[#00F5D4]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  تسجيل الدخول
                </button>
                <button
                  onClick={() => { setIsRegistering(true); setError(''); setSuccessMsg(''); }}
                  className={`flex-1 text-center pb-2 text-sm font-black transition-all ${
                    isRegistering ? 'text-[#00F5D4] border-b-2 border-[#00F5D4]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  عضوية جديدة
                </button>
              </div>

              {/* Feedbacks Alerts */}
              {error && (
                <div className="mb-5 bg-red-950/40 border border-red-500/30 p-3.5 rounded-xl flex items-start gap-2.5 text-red-200 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="mb-5 bg-emerald-950/45 border border-emerald-500/30 p-3.5 rounded-xl flex items-start gap-2.5 text-emerald-300 text-xs">
                  <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* Form Content */}
              {!isRegistering ? (
                /* Login Tab */
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">اسم المستخدم (المعرف الفريد)</label>
                    <div className="relative">
                      <User className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text"
                        placeholder="مثال: listener أو company"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-3 pr-11 pl-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600 focus:ring-1 focus:ring-[#00f5d4]/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">كلمة المرور المشفرة</label>
                    <div className="relative">
                      <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-3 pr-11 pl-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600 focus:ring-1 focus:ring-[#00f5d4]/40"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#00B4D8] to-[#00F5D4] hover:shadow-[0_0_20px_rgba(0,245,212,0.4)] text-[#070b19] font-black py-3.5 rounded-xl text-sm transition-all mt-6 active:scale-98 cursor-pointer"
                  >
                    تسجيل الدخول للمنصة
                  </button>
                </form>
              ) : (
                /* Registration Tab */
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">الاسم واللقب بالكامل</label>
                    <div className="relative">
                      <User className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text"
                        placeholder="الأم / إدارة الروضة / اسمك"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-3 pr-11 pl-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">اسم المستخدم (للدخول)</label>
                    <div className="relative">
                      <User className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text"
                        placeholder="مثال: myname12"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-3 pr-11 pl-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">كلمة المرور السرية</label>
                    <div className="relative">
                      <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-950 border border-zinc-800 focus:border-[#00F5D4] rounded-xl py-3 pr-11 pl-4 text-sm text-white focus:outline-none transition-all placeholder:text-zinc-600"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">نوع الحساب / الصلاحية</label>
                    <div className="grid grid-cols-3 gap-2 mt-1">
                      {[
                        { id: 'listener' as const, label: 'مستمع هادف', desc: 'Listener' },
                        { id: 'company' as const, label: 'مؤسسة / راعي', desc: 'Sponsor' },
                        { id: 'admin' as const, label: 'إداري / نظام', desc: 'Admin' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setRole(t.id)}
                          className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                            role === t.id
                              ? 'bg-[#00B4D8]/15 border-[#00F5D4] text-[#00F5D4]'
                              : 'bg-slate-950 border-zinc-800 text-zinc-400 hover:text-white'
                          }`}
                        >
                          <p className="text-xs font-extrabold">{t.label}</p>
                          <p className="text-[9px] opacity-70 mt-0.5">{t.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#00B4D8] to-[#00F5D4] text-[#070b19] font-black py-3.5 rounded-xl text-sm transition-all mt-6 active:scale-98 cursor-pointer"
                  >
                    إنشاء حساب جديد والدخول
                  </button>
                </form>
              )}
            </div>

            {/* Hint message */}
            <div className="mt-6 pt-4 border-t border-[#00B4D8]/10 text-center text-xs text-zinc-500 font-sans leading-relaxed">
              إن جميع بيانات المنصة والبودكاست يتم حفظها في قاعدة البيانات المحلية (Local Mock DB) والخاصة بجهازك لضمان الفعالية الكاملة والمباشرة مع الأدمن والمستمعين.
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
