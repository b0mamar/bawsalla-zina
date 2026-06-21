import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Building, 
  PhoneCall, 
  Check, 
  Sparkles, 
  Radio, 
  Video, 
  ShieldCheck, 
  Layers, 
  Send,
  Zap,
  ArrowLeft,
  Mail,
  User,
  MessageSquare
} from 'lucide-react';

interface B2BPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendB2BLead?: (leadData: any) => void;
}

export default function B2BPortalModal({ isOpen, onClose, onSendB2BLead }: B2BPortalModalProps) {
  const [selectedDuration, setSelectedDuration] = useState<'q1' | 'q2'>('q1');
  const [selectedFormat, setSelectedFormat] = useState<Record<'q1' | 'q2', 'audio' | 'video'>>({
    q1: 'audio',
    q2: 'video'
  });
  
  // Lead Generation form state
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [extraNotes, setExtraNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const packages = {
    q1: {
      id: 'q1',
      title: 'الباقة ربع السنوية (Q1)',
      subtitle: 'حملة ترويجية متكاملة لـ 3 أشهر',
      episodesText: 'إنتاج ورعاية 12 حلقة كاملة من البودكاست واستهداف ذكي لفئات جمهور الشريك المعني.',
      features: [
        'إنتاج ورعاية 12 حلقة مخصصة',
        'صياغة احترافية لرسائل الرعاية الموجهة باسم المؤسسة وشعارها',
        'لوحة تحكم إحصائية متطورة لقياس تفاعلات المستمعين وسلوكهم لحظياً',
        'تحليل عاطفي ذكي لردود الأفعال (Sentiment & Behavior Analysis) المباشرة',
        'تثبيت اسم الشريك كخبير ميداني بالقطاع في ملخصات وتوصيات البث',
        'ضمان الوصول كعملاء محتملين جاهزين للتسجيل الفوري'
      ],
      audioPrice: 40000,
      videoPrice: 60000,
    },
    q2: {
      id: 'q2',
      title: 'الباقة نصف السنوية (Q2)',
      subtitle: 'الشراكة الاستراتيجية الأقوى لـ 6 أشهر',
      episodesText: 'إنتاج ورعاية 24 حلقة كاملة من البودكاست مع تفعيل الدعم التربوي المتقدم والتوصيات الحصرية.',
      features: [
        'إنتاج ورعاية 24 حلقة مخصصة لضمان ترسيخ الهوية وصناعة الأثر الطويل',
        'لوحة قياس متطورة ترصد بدقة تطور مؤشرات الاحتفاظ والانسجام لدى الأمهات والآباء',
        'لوحة تحكم ذكاء اصطناعي (Advanced Dashboard AI) حصرية لاستباق رغبات التسجيل والشكاوى',
        'تصدير فوري للتقارير التربوية والتسويقية بصيغ PDF و Excel بكبسة زر واحدة',
        'تحليلات مقارنة الأداء ومؤشر الطمأنينة النفسية المحدث تلقائياً',
        'مدير حساب مخصص لدعم صياغة الخطط وتلقي طلبات الرعاية وتنسيقها على مدار الساعة'
      ],
      audioPrice: 75000,
      videoPrice: 110000,
    }
  };

  const activePackage = packages[selectedDuration];
  const activeFormat = selectedFormat[selectedDuration];
  const activePrice = activeFormat === 'audio' ? activePackage.audioPrice : activePackage.videoPrice;

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !contactName || !phone) {
      alert('الرجاء تعبئة الحقول الأساسية: اسم الشركة، ممثل الشركة، ورقم الهاتف.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API request send
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      const leadPayload = {
        id: `B2B-LEAD-${Date.now()}`,
        company: companyName,
        contactName: contactName,
        phone: phone,
        email: email,
        packageDuration: selectedDuration === 'q1' ? 'ربع سنوية (12 حلقة)' : 'نصف سنوية (24 حلقة)',
        packageFormat: activeFormat === 'audio' ? 'سمعي فقط (Audio Only)' : 'سمعي بصري مصور (Audio-Visual/Video)',
        price: activePrice,
        notes: extraNotes,
        date: new Date().toISOString().split('T')[0]
      };

      if (onSendB2BLead) {
        onSendB2BLead(leadPayload);
      }

      // Reset form
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowRequestForm(false);
        setCompanyName('');
        setContactName('');
        setPhone('');
        setEmail('');
        setExtraNotes('');
        onClose();
      }, 3500);

    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto" dir="rtl">
        {/* Underlay dismiss click */}
        <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

        {/* Modal Window Wrapper */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl bg-[#0b101f] border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Top Decorative Header Accent */}
          <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-l from-cyan-400 via-[#06B6D4] to-indigo-600" />
          
          {/* Header */}
          <div className="p-6 border-b border-zinc-850 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-[#00F5D4] shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">بوابة قطاع الأعمال الرائدة • BWS Business</h2>
                <p className="text-[11px] text-zinc-400 font-sans mt-0.5">حلول الرعاية الاستراتيجية والإعلانية للمؤسسات والشركات المتميزة في الجزائر</p>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 text-slate-400 flex items-center justify-center hover:bg-zinc-800 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {!showRequestForm ? (
              <>
                {/* Intro pitch & dynamic switch */}
                <div className="bg-[#10172b] p-5 rounded-3xl border border-zinc-850 max-w-xl mx-auto w-full">
                  {/* Switch and interactive selection */}
                  <div className="flex flex-col gap-4 bg-slate-950/60 p-4 rounded-2xl border border-zinc-905">
                    <span className="text-[10px] font-bold text-zinc-400 block text-center">خطوتك الأولى: حدد مدة الشراكة المناسبة لأهدافكم</span>
                    
                    {/* Period selection tab */}
                    <div className="grid grid-cols-2 p-1 bg-slate-900 rounded-xl border border-zinc-900">
                      <button
                        onClick={() => setSelectedDuration('q1')}
                        className={`py-3.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                          selectedDuration === 'q1' 
                            ? 'bg-[#06B6D4] text-white shadow-md font-bold' 
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        باقة Q1 ربع السنوية
                      </button>
                      
                      <button
                        onClick={() => setSelectedDuration('q2')}
                        className={`py-3.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                          selectedDuration === 'q2' 
                            ? 'bg-[#06B6D4] text-white shadow-md font-bold' 
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        باقة Q2 نصف السنوية ⭐
                      </button>
                    </div>

                    {/* Mode (Format) specifier */}
                    <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-1 px-1">
                      <span className="text-[10px] text-zinc-400 font-sans">حدد صيغة البث الإعلاني:</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedFormat(prev => ({ ...prev, [selectedDuration]: 'audio' }))}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1 cursor-pointer transition-all ${
                            activeFormat === 'audio'
                              ? 'border-cyan-500 bg-cyan-950/40 text-cyan-300 font-extrabold'
                              : 'border-zinc-800 text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          <Radio className="w-3.5 h-3.5" />
                          <span>سمعي فقط</span>
                        </button>

                        <button
                          onClick={() => setSelectedFormat(prev => ({ ...prev, [selectedDuration]: 'video' }))}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1 cursor-pointer transition-all ${
                            activeFormat === 'video'
                              ? 'border-[#00F5D4] bg-[#00F5D4]/10 text-[#00F5D4] font-extrabold'
                              : 'border-zinc-800 text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>سمعي بصري مصور</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Package content & price visual display */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  {/* Left Column: What is inside - 3 cols */}
                  <div className="md:col-span-3 space-y-4 bg-slate-950/20 p-5 rounded-3xl border border-zinc-850">
                    <div className="flex items-center gap-2 pb-2 border-b border-zinc-855">
                      <Layers className="w-4.5 h-4.5 text-cyan-400" />
                      <h4 className="text-xs sm:text-sm font-extrabold text-white">عناصر الباقة ومستويات الامتياز النشطة:</h4>
                    </div>

                    <p className="text-xs text-zinc-400 font-semibold leading-relaxed font-sans">{activePackage.episodesText}</p>

                    <div className="space-y-2.5 pt-1">
                      {activePackage.features.map((feat, idx) => (
                        <div key={idx} className="flex gap-2 items-start text-xs text-zinc-300">
                          <span className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 border border-cyan-500/20">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span className="leading-relaxed font-sans font-medium">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Pricing & Quick Action card - 2 cols */}
                  <div className="md:col-span-2 bg-[#12192e] border border-zinc-800 hover:border-cyan-500/30 rounded-3xl p-6 flex flex-col justify-between items-center text-center shadow-lg relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="space-y-2 w-full">
                      <span className="text-[10px] bg-cyan-900/40 text-cyan-300 border border-cyan-800/20 px-3 py-1 rounded-full font-bold uppercase tracking-wider block mx-auto w-fit">باقة رعاية {selectedDuration === 'q1' ? 'ربع سنوية' : 'نصف سنوية'}</span>
                      <h4 className="text-sm font-extrabold text-white mt-1">{activePackage.title}</h4>
                      <p className="text-[11px] text-zinc-400 font-sans">{activePackage.subtitle}</p>
                    </div>

                    {/* Central Display Price - Highly Premium font */}
                    <div className="my-6 space-y-1 w-full bg-slate-950/40 py-5 rounded-2xl border border-zinc-900 shadow-inner">
                      <span className="text-[10px] text-zinc-500 block uppercase font-bold tracking-widest font-sans">تكلفة الخدمة (الدفع المكتبي المباشر)</span>
                      
                      <div className="flex justify-center items-baseline gap-1.5 mt-1.5">
                        <span className="text-3xl font-black text-[#00F5D4] tracking-tight">{activePrice.toLocaleString()}</span>
                        <span className="text-xs font-black text-[#00F5D4] font-sans">دج / DZD</span>
                      </div>
                      
                      <span className="text-[9px] text-zinc-400 font-semibold block mt-1.5 font-sans">
                        صيغة البث: {activeFormat === 'audio' ? '🎙️ باقة سمعية كلاسيكية' : '🎥 باقة فيديو مرئية عالية الدقة'}
                      </span>
                    </div>

                    {/* Benefits of Direct Payment (Month 0-18 phase spec) */}
                    <div className="text-[10px] text-zinc-400 space-y-1 bg-[#0f1422] p-3 rounded-xl border border-zinc-850/60 w-full text-right mb-4">
                      <p className="font-bold text-white mb-1 flex items-center gap-1 justify-end">
                        <span>🛡️ آلية ضمان الدفع المكتبي الفردي:</span>
                      </p>
                      <p className="font-sans leading-normal">
                         • الدفع يتم بموجب عقد قانوني رسمي وفواتير رسمية لكل مرحلة إنتاج.
                      </p>
                      <p className="font-sans leading-normal">
                         • تفعيل لوحة القياس مجاني بنسبة 100% فور توقيع العقد.
                      </p>
                    </div>

                    {/* main CTA button */}
                    <button
                      onClick={() => setShowRequestForm(true)}
                      className="w-full py-4 bg-gradient-to-r from-cyan-500 via-[#06B6D4] to-indigo-600 hover:scale-[1.02] active:scale-[0.98] text-white font-black rounded-2xl text-xs sm:text-sm shadow-xl shadow-cyan-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Zap className="w-4 h-4 text-amber-300 animate-pulse" />
                      <span>طلب الباقة / اتصل بنا فوراً</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* Request form */
              <motion.div 
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#10172b] p-6 rounded-3xl border border-zinc-850 max-w-2xl mx-auto space-y-5"
              >
                <div className="flex justify-between items-center pb-3 border-b border-zinc-855">
                  <button 
                    onClick={() => setShowRequestForm(false)} 
                    className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>تغيير باقة الاختيار</span>
                  </button>
                  <h4 className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-1.5">
                    <span>📝 استمارة شراكة وحجز باقة</span>
                  </h4>
                </div>

                {submitSuccess ? (
                  <motion.div 
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="p-8 text-center text-sans space-y-3"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 animate-bounce">
                      <ShieldCheck className="w-10 h-10" />
                    </div>
                    <h3 className="text-base font-extrabold text-[#00F5D4]">تم إرسال طلب الشراكة بنجاح! 🎉</h3>
                    <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                      شكرًا لثقتكم في <strong>بوصلة كاست</strong>. تم تسجيل طلبكم لشراء <strong>{activePackage.title} ({activeFormat === 'audio' ? 'سمعي فقط' : 'سمعي مرئي مصور'})</strong> بقيمة <strong>{activePrice.toLocaleString()} دج</strong>.
                    </p>
                    <p className="text-[10px] text-zinc-400 max-w-xs mx-auto pt-2 border-t border-zinc-800 font-sans">
                      قامت المنصة بإرسال تنبيه فوري لممثلي المبيعات بالجزائر، وسنتصل بك على الرقم <strong>{phone}</strong> أو البريد الإلكتروني خلال أقصاه 3 ساعات لتوقيع نموذج التعاقد.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmitLead} className="space-y-4 text-right">
                    {/* Chosen details reminder inside form */}
                    <div className="p-3 bg-slate-950/50 rounded-xl border border-zinc-900 flex justify-between items-center text-xs">
                      <div>
                        <span className="text-zinc-400 block font-sans">التكلفة المرتقبة</span>
                        <span className="font-sans font-black text-[#00F5D4] mt-0.5 block">{activePrice.toLocaleString()} دج</span>
                      </div>
                      <div className="text-right">
                        <span className="text-zinc-400 block">الباقة ومحددات الشروط</span>
                        <span className="font-extrabold text-white text-[11px] block mt-0.5">
                          {activePackage.title} • {activeFormat === 'audio' ? 'سمعي مباشر' : 'سمعي بصري مصور'}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-zinc-300 block mb-1.5 mr-1 flex items-center justify-end gap-1">
                          <span className="text-rose-500">*</span>
                          <span>اسم المؤسسة / الشركة الراعية:</span>
                          <Building className="w-3.5 h-3.5 text-zinc-400" />
                        </label>
                        <input
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="مثال: روضتي العزيزة / شركة تجارية"
                          className="w-full text-right px-4.5 py-3 bg-slate-950/70 border border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-zinc-300 block mb-1.5 mr-1 flex items-center justify-end gap-1">
                          <span className="text-rose-500">*</span>
                          <span>اسم ممثل الشركة / جهة الاتصال:</span>
                          <User className="w-3.5 h-3.5 text-zinc-400" />
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="الاسم واللقب بالكامل"
                          className="w-full text-right px-4.5 py-3 bg-slate-950/70 border border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-zinc-300 block mb-1.5 mr-1 flex items-center justify-end gap-1">
                          <span className="text-rose-500">*</span>
                          <span>رقم الهاتف المباشر (الجزائر):</span>
                          <PhoneCall className="w-3.5 h-3.5 text-zinc-400" />
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="مثال: 0555123456"
                          className="w-full text-right px-4.5 py-3 bg-slate-950/70 border border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white text-left"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-zinc-300 block mb-1.5 mr-1 flex items-center justify-end gap-1">
                          <span>البريد الإلكتروني للشركة (اختياري):</span>
                          <Mail className="w-3.5 h-3.5 text-zinc-400" />
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="partner@domain.dz"
                          className="w-full text-right px-4.5 py-3 bg-slate-950/70 border border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white text-left"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-zinc-300 block mb-1.5 mr-1 flex items-center justify-end gap-1">
                        <span>طلبات خاصة أو استفسار إضافي:</span>
                        <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
                      </label>
                      <textarea
                        value={extraNotes}
                        onChange={(e) => setExtraNotes(e.target.value)}
                        placeholder="اكتب هنا إذا كان لديك رغبة بجدول زمني مخصص أو منتجات معينة تود تسليط الضوء عليها..."
                        rows={3}
                        className="w-full text-right px-4.5 py-3 bg-slate-950/70 border border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white resize-none"
                      />
                    </div>

                    {/* Simulated Direct payment terms caution */}
                    <div className="bg-[#12192e] p-3 rounded-xl border border-zinc-800 text-[10px] text-zinc-400 font-sans leading-normal">
                      ⚠️ <strong>ملاحظة في شروط العقد:</strong> نظراً للبدء بالدفع المباشر الفردي لكل باقة، لن تقوم المنصة بخصم أي مبالغ إلكترونية من بطاقتكم البنكية. سيقوم المستشار الفني بالاتصال بكم فوراً لجدولة المقابلة المكتبية لتأكيد الشراكة وتنزيل لوحة القياس الفعالة لروضتكم أو شركتكم.
                    </div>

                    {/* submit bar */}
                    <div className="flex gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() => setShowRequestForm(false)}
                        className="px-5 py-3 bg-zinc-800 text-zinc-300 rounded-xl text-xs font-bold hover:bg-zinc-750 transition-all cursor-pointer flex-1"
                      >
                        السابق
                      </button>
                      
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-[1.01] active:scale-[0.99] duration-150 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer flex-[2] shadow-md shadow-cyan-500/10"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmitting ? 'جاري إرسال الطلب لخبراء المبيعات...' : 'تأكيد حجز الباقة وطلب الاتصال 🏁'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </div>
          
          {/* Footer Contact options list */}
          <div className="p-4 bg-slate-950/90 border-t border-zinc-900 flex flex-wrap gap-x-6 gap-y-2 items-center justify-center text-[10px] sm:text-xs text-zinc-400 select-none">
            <span className="font-bold text-white font-sans">📧 partner@bawsalacast.dz</span>
            <span>•</span>
            <span className="font-bold text-white font-sans">📞 +213 555 98 76 54</span>
            <span>•</span>
            <span className="font-sans">ساعات التواصل المباشر بالجزائر: السبت - الخميس (08:00 - 18:00)</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
