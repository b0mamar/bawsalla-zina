import React, { useState, useEffect, useRef } from 'react';
// @ts-ignore
import bawsalaLogo from '../assets/images/bawsala_logo_v7.png';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Gift, 
  Compass, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Heart, 
  Lightbulb, 
  HelpCircle, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Facebook, 
  Award, 
  User, 
  Star,
  Info,
  Download,
  Bookmark,
  Search,
  Bell,
  Settings,
  Library,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Share2,
  Plus,
  PlayCircle,
  Minimize2,
  Maximize2,
  Clock,
  Menu,
  ShieldCheck,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Lead } from '../types';
import B2BPortalModal from './B2BPortalModal';
import { Building } from 'lucide-react';

interface B2CListenerAppProps {
  onAddLead: (lead: Lead) => void;
  onBackToB2B: () => void;
  episodes?: any[];
  currentUser?: { username: string; role: string; name: string } | null;
  onLogout?: () => void;
  onAddB2BLead?: (lead: any) => void;
}

export default function B2CListenerApp({ 
  onAddLead, 
  onBackToB2B,
  episodes = [],
  currentUser = null,
  onLogout,
  onAddB2BLead
}: B2CListenerAppProps) {
  // B2B Portal visibility state
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);

  // Local dynamic active episode selection
  const [activeEpId, setActiveEpId] = useState(() => {
    return episodes && episodes.length > 0 ? episodes[0].id : 'arslan-story';
  });

  // Onboarding System
  const [onboardingStep, setOnboardingStep] = useState<'welcome' | 'interests' | 'auth' | 'completed'>(() => {
    // Check if onboarding completed in localStorage for seamless reload, but allow preview
    return (localStorage.getItem('bawsalacast_onboarding_completed') === 'true') ? 'completed' : 'welcome';
  });
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [userEmail, setUserEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  // Points Wallet State
  const [points, setPoints] = useState(130);
  const [purchasedRewards, setPurchasedRewards] = useState<string[]>([]);
  
  // Audio Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [googleAutoplayOn, setGoogleAutoplayOn] = useState(false);
  const [progress, setProgress] = useState(0); // seconds out of 920s (15:20)

  const handleTogglePlay = () => {
    const nextVal = !isPlaying;
    if (nextVal && !googleAutoplayOn) {
      setProgress(0);
    }
    setIsPlaying(nextVal);
    if (nextVal) {
      setGoogleAutoplayOn(true);
    } else {
      setGoogleAutoplayOn(false);
    }
  };
  const duration = activeEpId === 'arslan-story' ? 109 : 920; // 1:49 (109s) for Arslan Story, 15:20 (920s) for others
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'audio' | 'video' | 'none'>('none');
  const [customDuration, setCustomDuration] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRef = useRef<HTMLAudioElement | HTMLVideoElement | null>(null);

  const arslanDefaultUrl = "https://drive.google.com/file/d/1cmdGMH4kYox6GcB989XBgVcFxH-1kCon/preview";
  const effectiveMediaUrl = uploadedFileUrl || (activeEpId === 'arslan-story' ? arslanDefaultUrl : null);
  const effectiveMediaType: 'audio' | 'video' | 'none' = uploadedFileUrl ? mediaType : (activeEpId === 'arslan-story' ? 'video' : 'none');

  const activeDuration = customDuration || duration;

  const [waveHeight, setWaveHeight] = useState<number[]>(
    Array.from({ length: 42 }, () => Math.floor(Math.random() * 35) + 15)
  );

  // Floating reactions animations state
  const [floatingReactions, setFloatingReactions] = useState<{ id: number; type: 'love' | 'bulb' | 'question'; x: number; y: number }[]>([]);

  // Sponsor Expandable Info state
  const [isSponsorExpanded, setIsSponsorExpanded] = useState(true);

  // Poll Pop-ups state
  const [currentPoll, setCurrentPoll] = useState<'p1' | 'p2' | 'p3' | null>(null);
  const [isPollMinimized, setIsPollMinimized] = useState(false);
  const [answeredPolls, setAnsweredPolls] = useState<Record<string, string>>({});
  const [autoTriggered, setAutoTriggered] = useState<Record<string, boolean>>({ p1: false, p2: false, p3: false });
  const pollsFired = useRef({ p1: false, p2: false, p3: false });
  const [showPointsToast, setShowPointsToast] = useState(false);
  const [earnedAmount, setEarnedAmount] = useState(0);
  const [comboClicks, setComboClicks] = useState(0);
  const [selectedScreenMode, setSelectedScreenMode] = useState<'31013' | '31015'>('31013');

  // Reservation / consultation modal form State inside Sponsor action
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingAge, setBookingAge] = useState('4');
  const [bookingNotes, setBookingNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // User custom educational question modal state
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [questionText, setQuestionText] = useState('');
  const [questionMotherName, setQuestionMotherName] = useState('');
  const [questionPhone, setQuestionPhone] = useState('');
  const [questionSuccess, setQuestionSuccess] = useState(false);
  const [submittedQuestions, setSubmittedQuestions] = useState<{ id: string; text: string; date: string }[]>([]);

  // Bookmark and Download state
  const [isSaved, setIsSaved] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [showRewards, setShowRewards] = useState(false);

  // 5-Icon Navigation Menu States (Based on 30243.jpg guidelines)
  const [activeB2CTab, setActiveB2CTab] = useState<'home' | 'search' | 'community' | 'library' | 'settings'>('home');
  const [showDetailedPlayer, setShowDetailedPlayer] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [interestsList, setInterestsList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bawsalacast_selected_interests');
      return saved ? JSON.parse(saved) : ['startup', 'edu'];
    } catch (e) {
      return ['startup', 'edu'];
    }
  });

  // Simulated audio loop timer
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeEpisode = episodes.find(e => e.id === activeEpId) || episodes[0] || {
    id: 'arslan-story',
    title: 'قصة أرسلان ’ تصويب السلوك و تحويل الخوف الى انتماء الحلقة الخامسة',
    airDate: '1 يونيو 2026',
    duration: '1:49 دقيقة',
    description: '',
    sponsorInfo: 'روضة رياحين الجنة'
  };

  // High-fidelity Mock Episodes local databases for RTL Main Feed (Component D - Section 1 & 2)
  const latestReleases = [
    {
      id: "arslan-story", // Keep ID so player hooks still function seamlessly
      title: selectedScreenMode === '31013' 
        ? "تيكستيل... صناع الأناقة"
        : "رحلة ياسير.. تحديات البداية وعقبة الثقة",
      airDate: selectedScreenMode === '31013' ? "قبل يومين" : "قبل ٤ أيام",
      duration: selectedScreenMode === '31013' ? "12:15 دقيقة" : "21:30 دقيقة",
      desc: selectedScreenMode === '31013' 
        ? "تأخذك في رحلة متسلسلة داخل مصنع وورشات شركة تيكستيل الجزائرية للملابس والنسيج."
        : "كواليس... كيف حولت ياسير الخسائر إلى أرباح.",
      sponsor: selectedScreenMode === '31013' ? "Textile" : "Yassir",
      tag: selectedScreenMode === '31013' ? "Textile" : "Yassir",
      thumbnail: selectedScreenMode === '31013' 
        ? "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=150&auto=format&fit=crop&q=60" 
        : "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=150&auto=format&fit=crop&q=60",
      icon: selectedScreenMode === '31013' ? "🧵" : "🚗"
    },
    {
      id: "dr-refugees",
      title: "رحلة ياسير.. تحديات البداية وعقبة الثقة",
      airDate: "منذ ساعتين",
      duration: "21:30 دقيقة",
      desc: "كواليس... كيف حولت ياسير الخسائر إلى أرباح.",
      sponsor: "Yassir",
      tag: "Yassir",
      thumbnail: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=150&auto=format&fit=crop&q=60",
      icon: "🚗"
    },
    {
      id: "startup-future",
      title: "زبائن ياليدين... شركاء النجاح",
      airDate: "الأحد (أمس)",
      duration: "15:20 دقيقة",
      desc: "استضافة تجار إلكترونيين جزائريين نجحوا في تنمية مشاريعهم من الصفر.",
      sponsor: "Yalidine Express",
      tag: "Yalidine Express",
      thumbnail: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?w=150&auto=format&fit=crop&q=60",
      icon: "📦"
    },
    {
      id: "media-narration",
      title: "Why we eat what we eat",
      airDate: "قبل ٤ أيام",
      duration: "19:50 دقيقة",
      desc: "تعرّف على الأنثروبولوجيا الثقافية للطعام برعاية صومام. كيف تشكل العادات والبيئة والمجتمع اختياراتنا الغذائية اليومية.",
      sponsor: "Soummam",
      tag: "Soummam",
      thumbnail: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&auto=format&fit=crop&q=60",
      icon: "🥛"
    }
  ];

  // Dynamically generated personalized Section 2 recommendations based on selected onboarding interests
  const getPersonalizedRecommendations = () => {
    const list: any[] = [];
    
    // Insert the high fidelity bottom card first matching the screenshots
    list.push({
      id: "recommended-bottom-card",
      title: selectedScreenMode === '31013' 
        ? "رادارات سيبرانية... بريدي موب الحصن الرقمي"
        : "Why we eat what we eat",
      duration: selectedScreenMode === '31013' ? "24:10 دقيقة" : "19:50 دقيقة",
      airDate: selectedScreenMode === '31013' ? "موصى به للأمان الرقمي" : "علم وثقافة الأغذية",
      desc: selectedScreenMode === '31013' 
        ? "كيف يقود بريد الجزائر منظومة الأمان السيبراني في العقد القادم."
        : "تعرّف على الأنثروبولوجيا الثقافية للطعام برعاية صومام. كيف تشكل العادات والبيئة والمجتمع اختياراتنا الغذائية اليومية.",
      sponsor: selectedScreenMode === '31013' ? "Algérie Poste" : "Soummam",
      tag: selectedScreenMode === '31013' ? "Algérie Poste" : "Soummam",
      thumbnail: selectedScreenMode === '31013' 
        ? "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=150&auto=format&fit=crop&q=60" 
        : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&auto=format&fit=crop&q=60",
      icon: selectedScreenMode === '31013' ? "🛡️" : "🥛"
    });

    const activeInterests = (interestsList && interestsList.length > 0) ? interestsList : selectedInterests;
    const hasInterest = (id: string) => activeInterests.includes(id);

    if (hasInterest('startup') || hasInterest('corp')) {
      list.push({
        id: "rec-startup-1",
        title: "ريادة وابتكار: مسرعات الأعمال الجامعية ومفهوم المقاول الذاتي وقوانين الاستثمار",
        duration: "21:30 دقيقة",
        airDate: "موصى به لاهتمامك بالشركات",
        desc: "لقاء تفصيلي حاسم لتبسيط الحصول على وسم مؤسسة ناشئة والاستفادة من المزايا الجبائية.",
        sponsor: "الوكالة الوطنية لترقية الابتكار ABRU",
        tag: "ريادة أعمال وشركات",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=150&auto=format&fit=crop&q=60",
        icon: "🚀"
      });
    } else {
      list.push({
        id: "rec-self-1",
        title: "لأنكِ الأصل وسرّ القوة",
        duration: "15:20 دقيقة",
        airDate: "موصى به لجمالك وصحتكِ",
        desc: "مخابر فينوس تحتفل بالمرأة الجزائرية في عيدها بإطلاق Gamme habba saouda. بودكاست يعرض قصص نساء جزائريات متميزات.",
        sponsor: "مخابر فينوس",
        tag: "مخابر فينوس",
        thumbnail: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=150&auto=format&fit=crop&q=60",
        icon: "🌸"
      });
    }

    return list;
  };

  // Pulse Polls precise timeline configuration array
  const pollTimeline = [
    { pollIndex: 1, triggerSecond: 43, timestamp: "00:43" },
    { pollIndex: 2, triggerSecond: 87, timestamp: "01:27" },
    { pollIndex: 3, triggerSecond: 105, timestamp: "01:45" }
  ];

  const recommendedEpisodes = getPersonalizedRecommendations();

  // Trigger polls based on time
  const checkPollTriggers = (timeVal: number) => {
    // Reset automatic triggers/fired flags if user seeks back before the trigger times
    if (timeVal < 43) {
      if (pollsFired.current.p1) {
        pollsFired.current.p1 = false;
        setAutoTriggered(prev => ({ ...prev, p1: false }));
        setAnsweredPolls(prev => {
          const next = { ...prev };
          delete next.p1;
          return next;
        });
      }
    }
    if (timeVal < 87) {
      if (pollsFired.current.p2) {
        pollsFired.current.p2 = false;
        setAutoTriggered(prev => ({ ...prev, p2: false }));
        setAnsweredPolls(prev => {
          const next = { ...prev };
          delete next.p2;
          return next;
        });
      }
    }
    if (timeVal < 105) {
      if (pollsFired.current.p3) {
        pollsFired.current.p3 = false;
        setAutoTriggered(prev => ({ ...prev, p3: false }));
        setAnsweredPolls(prev => {
          const next = { ...prev };
          delete next.p3;
          return next;
        });
      }
    }

    // Precise Triggers logic for the three interactive polls:
    if (timeVal >= 105 && !pollsFired.current.p3 && !answeredPolls.p3) {
      pollsFired.current.p3 = true;
      setAutoTriggered(prev => ({ ...prev, p3: true }));
      setCurrentPoll('p3');
      setIsPollMinimized(false);
    } else if (timeVal >= 87 && timeVal < 105 && !pollsFired.current.p2 && !answeredPolls.p2) {
      pollsFired.current.p2 = true;
      setAutoTriggered(prev => ({ ...prev, p2: true }));
      setCurrentPoll('p2');
      setIsPollMinimized(false);
    } else if (timeVal >= 43 && timeVal < 87 && !pollsFired.current.p1 && !answeredPolls.p1) {
      pollsFired.current.p1 = true;
      setAutoTriggered(prev => ({ ...prev, p1: true }));
      setCurrentPoll('p1');
      setIsPollMinimized(false);
    }
  };

  // Sync real HTML5 audio/video playback and progress
  useEffect(() => {
    if (mediaRef.current) {
      if (isPlaying) {
        mediaRef.current.play().catch(err => {
          console.warn("Autoplay failed: ", err);
        });
      } else {
        mediaRef.current.pause();
      }
    }
  }, [isPlaying, effectiveMediaUrl]);

  // Handle file uploading
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadMediaFile(file);
    }
  };

  const loadMediaFile = (file: File) => {
    if (uploadedFileUrl) {
      URL.revokeObjectURL(uploadedFileUrl);
    }
    const url = URL.createObjectURL(file);
    setUploadedFileUrl(url);
    setMediaType(file.type.startsWith('video') ? 'video' : 'audio');
    setProgress(0);
    setIsPlaying(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      loadMediaFile(file);
    }
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLMediaElement>) => {
    const currentTime = e.currentTarget.currentTime;
    const currentProgress = Math.floor(currentTime);
    setProgress(currentProgress);
    checkPollTriggers(currentProgress);
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLMediaElement>) => {
    setCustomDuration(Math.floor(e.currentTarget.duration));
  };

  // Revoke object URL on unmount to prevent leaks
  useEffect(() => {
    return () => {
      if (uploadedFileUrl) {
        URL.revokeObjectURL(uploadedFileUrl);
      }
    };
  }, [uploadedFileUrl]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        // If real media is loaded, we let its native 'onTimeUpdate' take responsibility of updating progress
        if (effectiveMediaUrl && !effectiveMediaUrl.includes("drive.google.com")) {
          // Just animate visual waves
          setWaveHeight(prev => prev.map(h => {
            const delta = Math.floor(Math.random() * 11) - 5;
            return Math.max(10, Math.min(65, h + delta));
          }));
          return;
        }

        setProgress((prev) => {
          const nextVal = prev + 1;
          
          checkPollTriggers(nextVal);

          if (nextVal >= activeDuration) {
            setIsPlaying(false);
            return 0;
          }
          return nextVal;
        });

        // Mutate wave heights slightly to simulate real time play waves
        setWaveHeight(prev => prev.map(h => {
          const delta = Math.floor(Math.random() * 11) - 5;
          return Math.max(10, Math.min(65, h + delta));
        }));
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, answeredPolls, autoTriggered, currentPoll, effectiveMediaUrl, activeDuration]);

  // Handle visual reaction button trigger clicks
  const triggerReaction = (type: 'love' | 'bulb' | 'question') => {
    const newReaction = {
      id: Date.now() + Math.random(),
      type,
      x: Math.floor(Math.random() * 120) + 20, // offset positions
      y: 100
    };
    
    setFloatingReactions(prev => [...prev, newReaction]);
    
    // Auto remove floating reaction item after transition completes
    setTimeout(() => {
      setFloatingReactions(prev => prev.filter(r => r.id !== newReaction.id));
    }, 2200);

    // Track combination of "تأثرت" (love) and "أمان تربوي" (bulb)
    if (type === 'love' || type === 'bulb') {
      setComboClicks(prev => {
        const next = prev + 1;
        if (next >= 10) {
          addPoints(5);
          return 0; // Reset after awarding
        }
        return next;
      });
    }

    // Give a minor aesthetic point or reaction tracker
    if (Math.random() > 0.85) {
      addPoints(1);
    }
  };

  // Give points helper with nice visual toast feedback
  const addPoints = (amount: number) => {
    setEarnedAmount(amount);
    setPoints(prev => prev + amount);
    setShowPointsToast(true);
    setTimeout(() => {
      setShowPointsToast(false);
    }, 2800);
  };

  const handleDownload = () => {
    if (isDownloading || downloadSuccess) return;
    setIsDownloading(true);
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          setDownloadSuccess(true);
          return 100;
        }
        return prev + 20;
      });
    }, 300 // simulated speed
    );
  };

  const handleSave = () => {
    const nextSavedState = !isSaved;
    setIsSaved(nextSavedState);
    setShowSaveToast(true);
    setTimeout(() => {
      setShowSaveToast(false);
    }, 2800);
  };

  // Convert progress seconds into formatted MM:SS string
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Poll answer submissions
  const handleAnswerPoll = (pollId: 'p1' | 'p2' | 'p3', answer: string) => {
    setAnsweredPolls(prev => ({ ...prev, [pollId]: answer }));
    setCurrentPoll(null);
    setIsPollMinimized(false);
    
    // Add 10 points reward
    addPoints(10);
  };

  // Purchase/Redeem Voucher coupons using rewards points
  const handleRedeemReward = (rewardId: string, cost: number, title: string) => {
    if (points >= cost) {
      setPoints(prev => prev - cost);
      setPurchasedRewards(prev => [...prev, rewardId]);
      alert(`🎉 تم استبدال الكوبون بنجاح! تم حسم ${cost} نقطة لشحن "${title}". كود التفعيل النشط الخاص بك: BC-${Math.floor(Math.random()*900000 + 100000)}`);
    } else {
      alert('❌ رصيد نقاطك غير كافٍ للحصول على هذه المكافأة. يرجى الاستمرار في استماع الحلقات والإجابة على الأسئلة التفاعلية للحصول على نقاط إضافية!');
    }
  };

  // Handling client reservation action B2C -> B2B live flow!
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) {
      alert('الرجاء إدخال الاسم ورقم الهاتف لإكمال الحجز');
      return;
    }

    const newLead: Lead = {
      id: `L-B2C-${Date.now()}`,
      motherName: bookingName,
      phoneNumber: bookingPhone,
      date: new Date().toISOString().split('T')[0],
      status: 'جاهز للتسجيل',
      childAge: parseInt(bookingAge) || 4,
      notes: bookingNotes ? `${bookingNotes} (تم التسجيل ذاتياً عبر تطبيق المستمعين الراعي)` : 'حجز جلسة استشارة مجانية وخصم 20% دائم عبر واجهة المستمع التفاعلية'
    };

    onAddLead(newLead);
    setBookingSuccess(true);
    addPoints(15); // Bonus rewards for registering!

    setTimeout(() => {
      setShowBookingModal(false);
      setBookingSuccess(false);
      setBookingName('');
      setBookingPhone('');
      setBookingNotes('');
    }, 2500);
  };

  // Handling client question submission B2C -> B2B flow
  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) {
      alert('الرجاء كتابة التساؤل أولاً');
      return;
    }

    const mName = questionMotherName.trim() || 'أم مستمعة (تساؤل تفاعلي)';
    const mPhone = questionPhone.trim() || '05XXXXXXXX';

    const newLead: Lead = {
      id: `L-Q-${Date.now()}`,
      motherName: mName,
      phoneNumber: mPhone,
      date: new Date().toISOString().split('T')[0],
      status: 'جاهز للتسجيل',
      notes: `[تساؤل سلوكي من البث]: ${questionText}`
    };

    onAddLead(newLead);
    
    // Save to local list of submitted questions for the listener to see during session
    const newQ = {
      id: String(Date.now()),
      text: questionText,
      date: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };
    setSubmittedQuestions(prev => [newQ, ...prev]);

    setQuestionSuccess(true);
    
    // Spawn floating reactions
    triggerReaction('question');
    setTimeout(() => triggerReaction('question'), 300);
    setTimeout(() => triggerReaction('question'), 600);

    setTimeout(() => {
      setShowQuestionModal(false);
      setQuestionSuccess(false);
      setQuestionText('');
      setQuestionMotherName('');
      setQuestionPhone('');
    }, 2800);
  };

  if (onboardingStep !== 'completed') {
    return (
      <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#132349] via-[#090F21] to-[#04060E] text-white flex flex-col justify-center items-center py-10 px-4 md:px-8 font-sans relative overflow-hidden" dir="rtl">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
        
        <AnimatePresence mode="wait">
          {onboardingStep === 'welcome' && (
            <motion.div
              key="welcome-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-2xl bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 md:p-10 border border-[#00B4D8]/20 shadow-[0_20px_50px_rgba(4,6,14,0.6)] text-center relative z-10 flex flex-col items-center animate-fadeIn"
            >
              {/* Logo element above subtitle */}
              <div className="w-20 h-20 md:w-24 md:h-24 mb-4 select-none flex items-center justify-center transition-all duration-300 hover:scale-105">
                <img 
                  src={bawsalaLogo} 
                  alt="Bawsala Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(0,180,216,0.35)] animate-fadeIn"
                />
              </div>

              {/* BAWSALA CAST subtitle */}
              <span className="font-mono text-xs tracking-[0.25em] text-[#00B4D8] font-bold uppercase select-none mb-1.5 animate-pulse-slow">
                BAWSALA CAST
              </span>

              {/* Platform Name */}
              <h1 className="text-xl md:text-2xl font-black text-white text-center tracking-tight font-sans mt-1">
                بوصلة كاست
              </h1>

              {/* Slogan */}
              <p className="text-xs md:text-sm text-zinc-300 font-semibold text-center max-w-lg px-4 leading-relaxed border-t border-b border-[#00B4D8]/15 py-3.5 my-5 bg-[#090F21]/30 rounded-xl w-full">
                نمنح المحتوى قيمة ونقود المؤسسات نحو الريادة <br/>
                <span className="text-[10px] md:text-xs text-cyan-400 font-mono font-medium block mt-1">
                  Empowering content value and leading institutions to innovation
                </span>
              </p>

              {/* Welcome Description */}
              <p className="text-[#C0C0C0] text-xs md:text-sm text-center leading-relaxed font-semibold mb-8 max-w-xl">
                 مرحبا بك في بوصلة كاست المنصة الصوتية و التفاعلية الاولى المصممة لبث المحتوى الهادف
              </p>

              {/* Bottom interactions */}
              <div className="w-full flex flex-col gap-3">
                <button
                  onClick={() => setOnboardingStep('interests')}
                  className="w-full max-w-md mx-auto py-3.5 bg-gradient-to-r from-[#00B4D8] via-[#00F5D4] to-[#00B4D8] hover:scale-[1.02] active:scale-[0.98] text-slate-950 font-black rounded-2xl shadow-[0_8px_30px_rgba(0,245,212,0.3)] transition-all cursor-pointer text-sm md:text-base flex items-center justify-center gap-2"
                >
                  <span>ابدأ رحلتك الآن 🚀</span>
                </button>
                <button 
                  onClick={onBackToB2B}
                  className="text-xs text-zinc-400 hover:text-white transition-colors py-1 cursor-pointer"
                >
                  العودة للوحة قياس المؤسسة 🏠
                </button>
              </div>
            </motion.div>
          )}

          {onboardingStep === 'interests' && (
            <motion.div
              key="interests-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-4xl bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 md:p-8 border border-[#00B4D8]/20 shadow-[0_20px_50px_rgba(4,6,14,0.6)] relative z-10"
            >
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#00B4D8]/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-950/40 border border-[#00F5D4]/20 flex items-center justify-center">
                    <Compass className="w-4 h-4 text-[#00F5D4]" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase text-[#00F5D4] tracking-widest">تخصيص اهتمامات البوصلة</span>
                </div>
                <span className="text-xs text-zinc-400 font-bold bg-zinc-800 px-3 py-1 rounded-full border border-zinc-700/30">خطوة ٢ من ٣</span>
              </div>

              {/* Title Header */}
              <h2 className="text-lg md:text-xl font-black text-white text-right leading-snug mb-2 font-sans">
                ما هي المجالات والاهتمامات التي تبحث عنها؟
              </h2>
              <p className="text-xs text-zinc-400 text-right mb-6 font-medium">
                (اختر ما يناسب شغفك الشخصي أو طبيعة نشاط مؤسستك لتوجيه البث)
              </p>

              {/* Grid of Interests / Tags */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[
                  { id: 'startup', label: '💼 ريادة الأعمال والشركات الناشئة', desc: 'صناع القرار، المبتكرين، المستثمرين.' },
                  { id: 'corp', label: '🏢 التطوير المؤسساتي والشركات', desc: 'حلول الهيئات والمنظمات، الثقافة العمالية.' },
                  { id: 'media', label: '🎨 صناعة المحتوى والإعلام الرقمي', desc: 'البودكاست، الإنتاج السمعي البصري، الهوية البصرية.' },
                  { id: 'tech', label: '💻 التكنولوجيا والذكاء الاصطناعي', desc: 'الرقمنة، العلوم الحديثة، التقنية.' },
                  { id: 'edu', label: '📚 التعليم والبحث العلمي', desc: 'مذكرات تخرج، معارف أكاديمية، مهارات المستقبل.' },
                  { id: 'self', label: '🌟 تطوير الذات والتحفيز', desc: 'تجارب ملهمة، قصص نجاح الشباب الجزائري.' },
                ].map((item) => {
                  const isSelected = selectedInterests.includes(item.id);
                  return (
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      key={item.id}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedInterests(prev => prev.filter(x => x !== item.id));
                        } else {
                          setSelectedInterests(prev => [...prev, item.id]);
                        }
                      }}
                      className={`p-4 rounded-2xl border text-right cursor-pointer transition-all flex flex-col justify-center ${
                        isSelected 
                          ? 'bg-gradient-to-l from-[#132349] to-[#090F21] border-[#00F5D4] shadow-[0_4px_15px_rgba(0,245,212,0.15)]' 
                          : 'bg-slate-950/45 border-zinc-800 hover:border-cyan-500/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-black ${isSelected ? 'text-[#00F5D4]' : 'text-zinc-200'}`}>
                          {item.label}
                        </span>
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected ? 'border-[#00F5D4] bg-[#00F5D4]' : 'border-zinc-500 bg-transparent'
                        }`}>
                          {isSelected && <span className="text-[9px] text-slate-950 font-black">✓</span>}
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 mr-6 leading-relaxed font-semibold">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Navigation Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#00B4D8]/10">
                <div className="text-xs text-zinc-400 font-medium text-right order-2 sm:order-1">
                  {selectedInterests.length === 0 ? (
                    <span className="text-amber-400/80 animate-pulse font-bold">⚠️ يرجى اختيار مجال واحد على الأقل للمتابعة</span>
                  ) : (
                    <span className="text-[#00F5D4] font-bold">✓ تم اختيار {selectedInterests.length} مجالات اهتمام</span>
                  )}
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto order-1 sm:order-2 justify-end">
                  <button
                    onClick={() => setOnboardingStep('welcome')}
                    className="px-5 py-2.5 bg-zinc-800 text-zinc-300 rounded-xl text-xs font-bold hover:bg-zinc-750 transition-all cursor-pointer"
                  >
                    السابق ⬅️
                  </button>
                  <button
                    disabled={selectedInterests.length === 0}
                    onClick={() => setOnboardingStep('auth')}
                    className={`px-8 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                      selectedInterests.length > 0
                        ? 'bg-gradient-to-r from-[#00B4D8] to-[#00F5D4] text-slate-950 shadow-[0_4px_15px_rgba(0,245,212,0.2)] hover:scale-105'
                        : 'bg-zinc-850 text-zinc-650 cursor-not-allowed opacity-50'
                    }`}
                  >
                    <span>التالي ➡️</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {onboardingStep === 'auth' && (
            <motion.div
              key="auth-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-md bg-slate-900/60 backdrop-blur-2xl rounded-3xl p-6 md:p-8 border border-[#00B4D8]/20 shadow-[0_20px_50px_rgba(4,6,14,0.6)] text-center relative z-10"
            >
              <div className="flex justify-center mb-5">
                <div className="p-2 bg-slate-950/50 border border-zinc-850 rounded-2xl relative">
                  <img 
                    src={bawsalaLogo} 
                    alt="BawsalaCast Logo Mini" 
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 object-contain"
                  />
                  <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full animate-ping" />
                  <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full" />
                </div>
              </div>

              <span className="text-[10px] font-extrabold uppercase text-[#00F5D4] bg-cyan-950/40 border border-[#00F5D4]/20 px-3 py-1 rounded-full tracking-widest block w-fit mx-auto mb-2 font-mono">خطوتك الأخيرة للانطلاق</span>
              <h2 className="text-xl font-extrabold text-white mb-6">توثيق الحساب والربط الإلكتروني</h2>

              <div className="space-y-4 text-right mb-6">
                <div>
                  <label className="text-xs font-bold text-zinc-300 block mb-2 mr-1">البريد الإلكتروني للبيانات المخصصة:</label>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => {
                      setUserEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="example@domain.com"
                    className={`w-full text-right px-4 py-3 bg-slate-950/70 border rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#00F5D4] transition-all text-white ${
                      emailError ? 'border-rose-500 focus:ring-rose-500' : 'border-zinc-700 focus:border-[#00F5D4]'
                    }`}
                  />
                  {emailError && (
                    <span className="text-[11px] text-rose-400 font-bold block mt-1.5 mr-1 animate-pulse">⚠️ {emailError}</span>
                  )}
                </div>

                <div className="relative flex py-3 items-center">
                  <div className="flex-grow border-t border-zinc-800"></div>
                  <span className="flex-shrink mx-3 text-zinc-500 text-[10px] font-semibold">أو الربط السريع للتطبيقات</span>
                  <div className="flex-grow border-t border-zinc-800"></div>
                </div>

                {/* Google Sign In action */}
                <button
                  type="button"
                  onClick={() => {
                    setUserEmail('zinaa4208@gmail.com');
                    setEmailError('');
                  }}
                  className="w-full py-3 px-4 bg-white hover:bg-zinc-50 text-slate-900 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer border border-zinc-200"
                >
                  <span className="text-[#4285F4] text-sm">🌐</span>
                  <span>التسجيل بنقرة واحدة عبر حساب Google</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setOnboardingStep('interests')}
                  className="px-4 py-3 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 rounded-xl text-xs font-bold transition-all cursor-pointer flex-1"
                >
                  السابق ⬅️
                </button>
                <button
                  onClick={() => {
                    // Check email
                    if (!userEmail) {
                      setEmailError('الرجاء إدخال البريد الإلكتروني أو اختيار حساب Google للمستمع');
                      return;
                    }
                    if (!userEmail.includes('@') || userEmail.length < 5) {
                      setEmailError('يرجى إدخل بريد إلكتروني صحيح وصالح');
                      return;
                    }
                    // Complete registration!
                    localStorage.setItem('bawsalacast_onboarding_completed', 'true');
                    localStorage.setItem('bawsalacast_user_email', userEmail);
                    localStorage.setItem('bawsalacast_selected_interests', JSON.stringify(selectedInterests));
                    setOnboardingStep('completed');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-[#00B4D8] to-[#00F5D4] hover:scale-102 active:scale-98 text-slate-950 font-black rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer flex-[2] shadow-md shadow-[#00F5D4]/13"
                >
                  <span>تأكيد الدخول والانطلاق 🏁</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#132349] via-[#090F21] to-[#04060E] text-white py-4 px-3 sm:px-6 md:px-8 font-sans transition-all duration-300 relative overflow-x-hidden" dir="rtl">
      
      {/* Dynamic Points Earning Notification Pop-up Toast */}
      {showPointsToast && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-gradient-to-r from-emerald-500 to-[#00F5D4] text-slate-950 font-bold px-6 py-3.5 rounded-full shadow-[0_10px_25px_rgba(0,245,212,0.4)] flex items-center gap-3 animate-bounce border-2 border-white/40">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md animate-spin">
            <span className="text-sm">🪙</span>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-90 leading-none">تهانينا! لقد كسبت</p>
            <p className="text-sm font-extrabold leading-tight">+{earnedAmount} نقطة بوصلة تفاعلية! ✨</p>
          </div>
        </div>
      )}

      {/* Save Notification Toast */}
      {showSaveToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 text-white border border-[#00F5D4]/30 font-bold px-6 py-3.5 rounded-2xl shadow-[0_10px_30px_rgba(4,6,14,0.7)] flex items-center gap-3 animate-fadeIn">
          <div className="w-8 h-8 rounded-full bg-[#00F5D4]/20 text-[#00F5D4] flex items-center justify-center shadow-md">
            <Bookmark className="w-4 h-4 fill-current" />
          </div>
          <div className="text-right">
            <p className="text-xs md:text-sm font-extrabold leading-tight">
              {isSaved ? 'تم حفظ الحلقة في قائمتك المفضلة! ⭐' : 'تمت إزالة الحلقة من قائمة المفضلة.'}
            </p>
            {isSaved && <p className="text-[10px] text-emerald-400 font-bold mt-0.5">حصلت على +5 نقاط تفاعلية! 🪙</p>}
          </div>
        </div>
      )}

      {/* Component A: Premium Top Navigation Bar */}
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 p-4 md:py-3.5 md:px-6 rounded-2xl bg-[#090F21]/45 backdrop-blur-[20px] border border-white/5 border-b-[#00B4D8]/35 shadow-[0_10px_30px_rgba(0,180,216,0.04),_0_1px_15px_rgba(0,180,216,0.12)]" id="bawsalacast-top-nav">
        {/* Right side: User Profile Icon & Active Avatar */}
        <div className="flex items-center gap-4 justify-between md:justify-start w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div 
              onClick={() => setShowProfileCard(!showProfileCard)}
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00B4D8] to-[#00F5D4] p-0.5 shadow-md shadow-[#00F5D4]/10 cursor-pointer hover:scale-105 active:scale-95 transition-all relative"
              title="ملف المستمع الشخصي"
            >
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center font-black text-xs text-[#00F5D4]">
                {currentUser?.name ? currentUser.name.substring(0, 2).toUpperCase() : 'ZK'}
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full" />
            </div>
            
            <div className="text-right">
              <p className="text-[10px] text-zinc-400 font-sans">أهلاً بك مستمعنا الكريم 👋</p>
              <h4 className="text-xs font-black text-white leading-tight mt-0.5">{currentUser?.name || "زائر بوصلة"}</h4>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Branding Compass Logo */}
            <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center border border-zinc-850 shadow-md relative p-1 overflow-hidden transition-all hover:scale-105">
              <img 
                src={bawsalaLogo} 
                alt="Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain absolute inset-0 z-10 p-1"
              />
            </div>
             <div className="hidden sm:block">
              <h1 className="text-sm font-black text-white leading-none">بوصلة كاست</h1>
            </div>
          </div>
        </div>

        {/* Center-Left & Left side controls */}
        <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto">
          


          {/* System Notification Bell with Badge */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 rounded-xl bg-slate-900 border border-zinc-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-zinc-700 transition-all cursor-pointer relative"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Notification drop-down content card overlay */}
            <AnimatePresence>
              {showNotifications && (
                <>
                  {/* Backdrop for mobile */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowNotifications(false)}
                    className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-45 md:hidden"
                  />
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0, 
                      scale: 1,
                      transition: { type: "spring", damping: 25, stiffness: 350 }
                    }}
                    exit={{ opacity: 0, y: 50, scale: 0.95 }}
                    className="fixed bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl border-t border-zinc-800 bg-slate-950/98 backdrop-blur-xl shadow-2xl p-5 z-50 text-right font-sans md:absolute md:top-full md:bottom-auto md:left-0 md:right-auto md:w-80 md:mt-2 md:rounded-2xl md:border md:border-zinc-850 md:max-h-none md:p-4 md:z-40"
                  >
                    {/* Handle bar for bottom sheet dragging feel on mobile */}
                    <div className="w-12 h-1 bg-zinc-800 rounded-full mx-auto mb-4 md:hidden" />

                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-zinc-850">
                      <button 
                        onClick={() => setShowNotifications(false)} 
                        className="text-xs font-bold text-zinc-400 hover:text-white bg-zinc-900 px-3 py-1 rounded-full md:bg-transparent md:p-0 md:text-[10px] md:text-zinc-500"
                      >
                        إغلاق
                      </button>
                      <h5 className="text-sm md:text-xs font-black text-white flex items-center gap-1.5 flex-row-reverse">
                        <Bell className="w-3.5 h-3.5 text-[#00F5D4]" />
                        <span>إشعارات المنصة التفاعلية</span>
                      </h5>
                    </div>
                    
                    <div className="space-y-3 max-h-[55vh] md:max-h-56 overflow-y-auto pr-1">
                      <div className="p-3 md:p-2 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/60 border-r-2 border-cyan-500 transition-all text-right">
                        <p className="text-xs md:text-[10px] text-zinc-200 font-extrabold font-sans">🎉 حلقة جديدة برعاية روضة رياحين الجنة</p>
                        <p className="text-[11px] md:text-[9px] text-zinc-400 mt-1">تم إطلاق الملحق التربوي لقصة أرسلان السلوكية ومستويات نقاط مضاعفة!</p>
                        <div className="flex justify-between items-center mt-2 flex-row-reverse">
                          <span className="text-[9px] md:text-[8px] text-[#00F5D4] bg-[#00F5D4]/10 px-1.5 py-0.5 rounded">نقاط 2x</span>
                          <span className="text-[8px] md:text-[7px] text-zinc-500">الآن</span>
                        </div>
                      </div>
                      
                      <div className="p-3 md:p-2 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/60 border-r-2 border-amber-500 transition-all text-right">
                        <p className="text-xs md:text-[10px] text-zinc-200 font-extrabold font-sans">🪙 رصيد مستواك الحالي: {points} نقطة</p>
                        <p className="text-[11px] md:text-[9px] text-zinc-400 mt-1">يمكنك الآن استبدال نقاطك التراكمية بخصم 20% فوراً في حاضنة رياض الأطفال بسطيف.</p>
                        <div className="flex justify-between items-center mt-2 flex-row-reverse">
                          <span className="text-[9px] md:text-[8px] text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded">تخفيض متوفر</span>
                          <span className="text-[8px] md:text-[7px] text-zinc-500">منذ ساعتين</span>
                        </div>
                      </div>
                      
                      <div className="p-3 md:p-2 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/60 border-r-2 border-emerald-500 transition-all text-right">
                        <p className="text-xs md:text-[10px] text-zinc-200 font-extrabold font-sans">🩺 الهلال الأحمر الجزائري ينضم لشركائنا</p>
                        <p className="text-[11px] md:text-[9px] text-zinc-400 mt-1">مساهمات الرعاية وسلسلة اللقاءات الميدانية بقرى الهضاب متاحة للبث الآن.</p>
                        <div className="flex justify-between items-center mt-2 flex-row-reverse">
                          <span className="text-[9px] md:text-[8px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">شريك جديد</span>
                          <span className="text-[8px] md:text-[7px] text-zinc-500">مساء الأمس</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Quick exit and portals button triggers */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsB2BModalOpen(true)}
              className="px-3 py-1.5 rounded-full bg-slate-900/90 border border-zinc-800 hover:border-[#00B4D8] text-zinc-300 hover:text-[#00F5D4] transition-all font-bold text-[10px] flex items-center gap-1 cursor-pointer shadow"
              title="بوابة حزم الشراكة B2B للمؤسسات"
            >
              <span>بوابة B2B 💻</span>
            </button>

            {currentUser.role !== 'listener' && (
              <button
                onClick={onBackToB2B}
                className="px-3 py-1.5 rounded-full bg-cyan-950/40 border border-[#00B4D8]/30 hover:border-[#00F5D4] text-cyan-400 hover:text-[#00F5D4] transition-all font-bold text-[10px] flex items-center gap-1 cursor-pointer shadow"
                title="الرجوع للوحة قياس المؤسسة"
              >
                <span>العودة للوحة B2B 🏠</span>
              </button>
            )}
            
            {onLogout && (
              <button
                onClick={onLogout}
                className="w-8 h-8 rounded-full bg-red-950/20 border border-red-500/15 hover:border-red-400 text-red-400 flex items-center justify-center transition-all cursor-pointer"
                title="تسجيل الخروج"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Immersive Interactive Audio Player (Maximized View) */}
      <div className={showDetailedPlayer ? "block" : "hidden"}>
        <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 animate-fadeIn">
          {/* Component: Back navigation bar for the maximized detailed player */}
          <div className="lg:col-span-12 flex justify-between items-center mb-1 bg-slate-900/40 p-4 rounded-xl border border-zinc-800/80">
            <span className="text-xs font-bold text-zinc-350 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
              <span>البث الإيحائي المنسق نشط حالياً</span>
            </span>
            <span className="text-xs text-zinc-400 font-sans hidden sm:inline">أنت تستمع الآن لبث غامر: <strong className="text-[#00F5D4]">{activeEpisode.title}</strong></span>
            
            <button
              onClick={() => setShowDetailedPlayer(false)}
              className="px-3.5 py-1.5 bg-cyan-950/40 hover:bg-cyan-950/80 text-cyan-300 hover:text-[#00F5D4] border border-cyan-500/20 hover:border-[#00F5D4]/40 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow"
              title="تصغير المشغل وتصفح المنصة"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>
                <span className="hidden xs:inline">تصغير المشغل</span>
                <span className="xs:hidden">تصغير</span> ↙️
              </span>
            </button>
          </div>
        
        {/* Left Side Column: Immersive Interactive Audio Player (7 cols) */}
        <section className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/65 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-3 sm:p-6 border border-[#00B4D8]/15 relative overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
            
            {/* Top Indicator */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-semibold text-cyan-400/90 leading-none flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                <span>الحلقة قيد البث التفاعلي والمشاهدة</span>
              </span>
            </div>

            {/* Podcast Cover Visual Art & floating reaction space */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative aspect-[16/10] xs:aspect-video rounded-xl sm:rounded-2xl border overflow-hidden flex flex-col justify-center items-center shadow-inner group transition-all duration-300 min-h-[195px] xs:min-h-[240px] sm:min-h-[320px] md:min-h-[400px] lg:min-h-[450px] w-full ${
                isDragging 
                  ? 'border-dashed border-[#00F5D4] bg-[#00F5D4]/12 shadow-[0_0_15px_rgba(0,245,212,0.25)]' 
                  : 'border-cyan-500/20 bg-gradient-to-tr from-[#1E3A8A] to-[#040812]'
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
              
              {effectiveMediaUrl ? (
                effectiveMediaUrl.includes("drive.google.com") ? (
                  !googleAutoplayOn ? (
                    <div 
                      onClick={handleTogglePlay}
                      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-cover bg-center cursor-pointer transition-all duration-500 hover:scale-[1.01] hover:brightness-110 active:scale-95 group/cover rounded-2xl"
                      style={{ 
                        backgroundImage: `linear-gradient(to top, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.5)), url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=80')` 
                      }}
                    >
                      {/* Play Action Badge */}
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-[#00F5D4] flex items-center justify-center text-slate-950 font-black mb-4 shadow-[0_0_30px_rgba(0,245,212,0.6)] group-hover/cover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 fill-current ml-1" />
                      </div>

                      {/* Cover Texts */}
                      <div className="text-center px-6">
                        <h4 className="text-lg md:text-xl font-black text-white leading-tight font-sans">
                          {activeEpisode.title}
                        </h4>
                        <span className="text-[11px] font-bold text-[#00F5D4] mt-2 block tracking-wide">
                          (فيديو بث غامر تفاعلي - برعاية روضة رياحين الجنة)
                        </span>
                        
                        {/* Notice */}
                        <div className="mt-4 max-w-sm mx-auto bg-slate-950/80 px-4 py-2.5 rounded-xl border border-cyan-500/10 backdrop-blur-md">
                          <p className="text-[10px] text-zinc-300 leading-relaxed font-sans">
                            👇 اضغط هنا لبدء البث لتنشيط خط النبض واستطلاعات الرأي التفاعلي والبيانات المباشرة!
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-full z-20">
                      <iframe
                        src={`${effectiveMediaUrl}?autoplay=1`}
                        className="w-full h-full border-0 relative rounded-2xl animate-fadeIn"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                      />
                      {/* Floating overlay to close / pause the video and sound */}
                      <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-30">
                        <button
                          onClick={() => {
                            setGoogleAutoplayOn(false);
                            setIsPlaying(false);
                          }}
                          className="bg-red-600/95 hover:bg-red-700 active:bg-red-800 text-white font-black text-[11px] sm:text-xs px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl border border-white/20 shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5 cursor-pointer font-sans"
                          title="إيقاف الفيديو وإيقاف الصوت بالكامل"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0" />
                          <span>إيقاف <span className="hidden xs:inline">التشغيل </span>✖️</span>
                        </button>
                      </div>
                    </div>
                  )
                ) : (
                  <video
                    ref={(el) => {
                      if (el) {
                        mediaRef.current = el;
                      }
                    }}
                    src={effectiveMediaUrl}
                    className="w-full h-full object-cover z-20 relative"
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setIsPlaying(false)}
                    onClick={handleTogglePlay}
                    playsInline
                    controls
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center text-zinc-400 z-10 max-w-sm">
                  <Compass className="w-10 h-10 text-cyan-400/80 mb-3 animate-pulse" />
                  <h4 className="text-sm font-black text-white mb-1.5">اكتشف الحلقة التفاعلية للفيديو</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    يرجى تحديد حلقة <strong className="text-[#00F5D4]">"قصة أرسلان"</strong> من الأسفل لتشغيل الفيديو التفاعلي ومزامنة الإحصائيات مباشرةً، أو قم بتحميل ملف فيديو مخصص هنا.
                  </p>
                </div>
              )}

              {/* OVERLAY FOR DRAG AND DROP */}
              {isDragging && (
                <div className="absolute inset-0 bg-slate-950/85 flex flex-col items-center justify-center gap-3 z-30 animate-pulse border border-cyan-400">
                  <div className="w-12 h-12 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4]/30 flex items-center justify-center text-[#00F5D4]">
                    <Sparkles className="w-6 h-6 animate-spin text-[#00F5D4]" />
                  </div>
                  <span className="text-xs font-black text-white font-sans">ألقِ ملف قصة أرسلان لتشغيلها والتحكم بها فوراً ✨</span>
                </div>
              )}

              {/* FLOATING REACTIONS RENDERING PLACE */}
              {floatingReactions.map((react) => (
                <div
                  key={react.id}
                  className="absolute bottom-1/4 animate-float-up text-3xl pointer-events-none select-none z-30"
                  style={{ left: `${react.x}%` }}
                >
                  {react.type === 'love' && <span className="drop-shadow-[0_4px_12px_rgba(236,72,153,0.6)]">💖</span>}
                  {react.type === 'bulb' && <span className="drop-shadow-[0_4px_12px_rgba(251,191,36,0.6)]">💡</span>}
                  {react.type === 'question' && <span className="drop-shadow-[0_4px_12px_rgba(14,165,233,0.6)]">🤔</span>}
                </div>
              ))}
            </div>

            {/* File Drag and Drop / custom uploads area removed since the episode media is fully fused automatically */}

            {/* Beautiful, comfortable, and spacious description block */}
            <div className="mt-6 p-5 bg-gradient-to-l from-slate-950/70 to-[#090F21]/40 border border-cyan-500/10 rounded-2xl text-center shadow-md">
              
              {/* Dynamic Episode Switcher Selector inside Player Card */}
              {episodes && episodes.length > 0 && (
                <div className="mb-4 text-right animate-fadeIn">
                  <label className="block text-[10px] uppercase font-bold text-cyan-400 mb-1 font-sans">اختر الحلقة للاستماع والتفاعل:</label>
                  <select
                    value={activeEpId}
                    onChange={(e) => {
                      setActiveEpId(e.target.value);
                      setProgress(0); 
                      setIsPlaying(false);
                      setGoogleAutoplayOn(false);
                      setCurrentPoll(null);
                      setAutoTriggered({ p1: false, p2: false, p3: false });
                      setAnsweredPolls({});
                    }}
                    className="w-full bg-slate-950 border border-cyan-500/10 focus:border-[#00F5D4] rounded-lg py-2 px-3 text-xs text-white focus:outline-none cursor-pointer font-sans"
                  >
                    {episodes.map((ep) => (
                      <option key={ep.id} value={ep.id} className="bg-slate-950 text-white text-xs">
                        {ep.title} ({ep.duration})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <p className="text-zinc-200 text-[13px] md:text-sm font-semibold max-w-xl mx-auto leading-relaxed">
                {activeEpisode.description}
              </p>
              <div className="mt-3.5 pt-3.5 border-t border-cyan-500/10 flex flex-col items-center justify-center gap-1">
                <span className="text-[11px] font-extrabold bg-cyan-950/50 border border-cyan-500/20 px-2.5 py-1 rounded-md text-[#00F5D4] tracking-wide inline-flex items-center gap-1">
                  <span>🎙️</span> {activeEpisode.sponsorInfo || 'منصة بوصلة كاست التفاعلية'}
                </span>
                <div className="w-full overflow-hidden mt-3 max-w-sm mx-auto py-1.5 bg-slate-900/40 rounded-lg border border-cyan-500/5 flex items-center">
                  <motion.div 
                    key={activeEpId}
                    animate={{ x: ["100%", "-120%"] }}
                    transition={{ 
                      duration: 15, 
                      repeat: Infinity, 
                      ease: "linear" 
                    }}
                    className="whitespace-nowrap text-xs md:text-sm text-white font-black select-none px-4"
                  >
                    {activeEpisode.title}
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Quick Actions (Download & Save) - Only Icons */}
            <div className="flex items-center justify-center gap-4 mt-6 mb-6 py-3 border-t border-b border-zinc-800/40">
              {/* Save / BookMark Button */}
              <button
                onClick={handleSave}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isSaved
                    ? 'bg-[#00F5D4]/13 border border-[#00F5D4]/40 text-[#00F5D4] shadow-[0_0_12px_rgba(0,245,212,0.15)]'
                    : 'bg-zinc-900/60 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800'
                }`}
                title="حفظ الحلقة للمفضلة"
              >
                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-[#00F5D4]' : ''}`} />
              </button>

              {/* Download Button */}
              <button
                onClick={handleDownload}
                disabled={isDownloading || downloadSuccess}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer relative ${
                  downloadSuccess
                    ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)]'
                    : isDownloading
                    ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 cursor-wait'
                    : 'bg-zinc-900/60 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800'
                }`}
                title="تنزيل الحلقة للاستماع دون اتصال"
              >
                <Download className={`w-5 h-5 ${isDownloading ? 'animate-bounce text-cyan-400' : ''}`} />
                {isDownloading && (
                  <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-950 text-[8px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                    {downloadProgress}%
                  </span>
                )}
                {downloadSuccess && (
                  <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[8px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                    ✓
                  </span>
                )}
              </button>
            </div>

            {/* floating interaction buttons (الأمان💡, تأثرت 💖, تساؤل 🤔) with colored glows matching their emojis */}
            <div className="border-t border-zinc-850/60 pt-5 mt-6">
              <p className="text-[11px] font-bold text-center text-zinc-400 mb-4 animate-pulse">
                اضغط على أزرار الاستجابة الفورية عند تفاعلك مع مقاطع الحلقة لدعم تحليلات البودكاست! 🚀
              </p>
              
              <div className="grid grid-cols-3 gap-3.5">
                {/* 🩵 أمان / طمأنينة */}
                <button
                  onClick={() => triggerReaction('love')}
                  className="py-3 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-500/30 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 active:scale-95 shadow-[0_2px_10px_rgba(236,72,153,0.07)] hover:shadow-[0_4px_15px_rgba(236,72,153,0.25)] group cursor-pointer"
                >
                  <Heart className="w-5 h-5 text-rose-400 fill-rose-500/20 group-hover:scale-135 duration-150" />
                  <span className="text-xs font-bold text-rose-200">تأثرت 💖</span>
                  <span className="text-[9px] text-zinc-500">مشاعر دافئة</span>
                </button>

                {/* 💡 طمأنينة / أمان علمي */}
                <button
                  onClick={() => triggerReaction('bulb')}
                  className="py-3 bg-amber-950/20 hover:bg-amber-950/40 border border-amber-500/30 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 active:scale-95 shadow-[0_2px_10px_rgba(245,158,11,0.07)] hover:shadow-[0_4px_15px_rgba(245,158,11,0.25)] group cursor-pointer"
                >
                  <Lightbulb className="w-5 h-5 text-amber-400 group-hover:scale-135 duration-150" />
                  <span className="text-xs font-bold text-amber-200">أمان تربوي 💡</span>
                  <span className="text-[9px] text-zinc-500">تحليل قيم وعلمي</span>
                </button>

                {/* 🤔 تساؤل / تفكير */}
                <button
                  onClick={() => setShowQuestionModal(true)}
                  className="py-3 bg-sky-950/20 hover:bg-sky-950/40 border border-sky-500/30 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 active:scale-95 shadow-[0_2px_10px_rgba(14,165,233,0.07)] hover:shadow-[0_4px_15px_rgba(14,165,233,0.25)] group cursor-pointer"
                >
                  <HelpCircle className="w-5 h-5 text-sky-400 group-hover:scale-135 duration-150" />
                  <span className="text-xs font-bold text-sky-200">تساؤل 🤔</span>
                  <span className="text-[9px] text-zinc-500">سلوك طفلي غريب</span>
                </button>
              </div>
            </div>

            {/* Synchronized Pulse Polls Timeline (Bawsala Live Connect) */}
            <div className="mt-5 pt-4 border-t border-zinc-800/60">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse"></span>
                    <span>خط زمن استطلاعات النبض المبرمجة 📡</span>
                  </span>
                  <span className="text-[9px] text-[#00F5D4] bg-cyan-950/40 border border-cyan-800/30 px-2 py-0.5 rounded-md font-mono">
                    بث النبض متزامن ونشط
                  </span>
                </div>
                
                <p className="text-[11px] text-zinc-400 leading-relaxed text-right font-sans">
                  تظهر الاستطلاعات تلقائياً بالتتابع أثناء تشغيل الحلقة. يمكنك أيضاً النقر على أي توقيت أدناه للانتقال الفوري إليه ومزامنة استبيان النبض وحصد نقاط التفاعل:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-1">
                  {/* Poll 1 Box */}
                  <button
                    onClick={() => {
                      setProgress(43);
                      setCurrentPoll('p1');
                      setIsPollMinimized(false);
                      setIsPlaying(true);
                      if (mediaRef.current) mediaRef.current.currentTime = 43;
                    }}
                    className={`relative overflow-hidden p-3 rounded-xl border text-right transition-all duration-300 group/p cursor-pointer ${
                      progress >= 43 
                        ? 'bg-rose-950/20 border-rose-500/40 hover:bg-rose-950/30' 
                        : 'bg-zinc-900/40 border-zinc-800 hover:border-rose-500/25'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-mono font-bold text-rose-400">⏱️ دقيقة 00:43</span>
                      {answeredPolls.p1 ? (
                        <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded-md font-black">جاهز ✓</span>
                      ) : (
                        <span className="text-[9px] bg-rose-950 text-rose-300 px-1.5 py-0.5 rounded-md font-bold group-hover/p:animate-pulse">نشط 🟢</span>
                      )}
                    </div>
                    <h5 className="text-[11px] font-black text-white truncate">السؤال ١: استبيان المعلمة</h5>
                    <p className="text-[9px] text-zinc-500 truncate">تطور السلوك وتحول الخوف لانتماء</p>
                  </button>

                  {/* Poll 2 Box */}
                  <button
                    onClick={() => {
                      setProgress(87);
                      setCurrentPoll('p2');
                      setIsPollMinimized(false);
                      setIsPlaying(true);
                      if (mediaRef.current) mediaRef.current.currentTime = 87;
                    }}
                    className={`relative overflow-hidden p-3 rounded-xl border text-right transition-all duration-300 group/p cursor-pointer ${
                      progress >= 87 
                        ? 'bg-cyan-950/20 border-cyan-500/40 hover:bg-cyan-950/30' 
                        : 'bg-zinc-900/40 border-zinc-800 hover:border-cyan-500/25'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-mono font-bold text-cyan-400">⏱️ دقيقة 01:27</span>
                      {answeredPolls.p2 ? (
                        <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded-md font-black">جاهز ✓</span>
                      ) : (
                        <span className="text-[9px] bg-cyan-950 text-cyan-300 px-1.5 py-0.5 rounded-md font-bold group-hover/p:animate-pulse">نشط 🟢</span>
                      )}
                    </div>
                    <h5 className="text-[11px] font-black text-white truncate">السؤال ٢: استبيان الأخصائية</h5>
                    <p className="text-[9px] text-zinc-500 truncate">فهم وتوجيه السلوكيات المفاجئة</p>
                  </button>

                  {/* Poll 3 Box */}
                  <button
                    onClick={() => {
                      setProgress(105);
                      setCurrentPoll('p3');
                      setIsPollMinimized(false);
                      setIsPlaying(true);
                      if (mediaRef.current) mediaRef.current.currentTime = 105;
                    }}
                    className={`relative overflow-hidden p-3 rounded-xl border text-right transition-all duration-300 group/p cursor-pointer ${
                      progress >= 105 
                        ? 'bg-emerald-950/20 border-emerald-500/40 hover:bg-emerald-950/30' 
                        : 'bg-zinc-900/40 border-zinc-800 hover:border-emerald-500/25'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-mono font-bold text-emerald-400">⏱️ دقيقة 01:45</span>
                      {answeredPolls.p3 ? (
                        <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded-md font-black">جاهز ✓</span>
                      ) : (
                        <span className="text-[9px] bg-emerald-950/40 text-emerald-300 px-1.5 py-0.5 rounded-md font-bold group-hover/p:animate-pulse">نشط 🟢</span>
                      )}
                    </div>
                    <h5 className="text-[11px] font-black text-white truncate">السؤال ٣: استبيان الحجز والتقييم</h5>
                    <p className="text-[9px] text-emerald-400 font-extrabold truncate">جلسة استشارية مجانية غامرة 🎁</p>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SPONSOR SECTION: Expandable / Collapsible sponsor card (B2C specific styling) */}
          <div className="bg-slate-900/65 backdrop-blur-xl rounded-3xl border border-[#00B4D8]/30 overflow-hidden shadow-lg transition-all duration-300">
            <button 
              onClick={() => setIsSponsorExpanded(!isSponsorExpanded)}
              className="w-full p-5 flex items-center justify-between text-right cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                  <Award className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-sm font-extrabold text-white">الراعي الرسمي لحملة هذا البودكاست</span>
              </div>
              {isSponsorExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#00B4D8]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#00B4D8]" />
              )}
            </button>

            {isSponsorExpanded && (
              <div className="px-6 pb-6 animate-fadeIn">
                <div className="p-4 bg-blue-950/20 rounded-2xl border border-cyan-500/10 flex flex-col md:flex-row items-start md:items-center gap-4">
                  {/* Circular Kindergarten Avatar Logo placeholder */}
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border-2 border-[#00B4D8]/50 flex items-center justify-center shrink-0 shadow-lg">
                    <span className="text-xl">🌸</span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-base font-extrabold text-white leading-tight">روضة رياحين الجنة</h3>
                    <p className="text-xs text-emerald-400 font-bold mt-1">"حيث يزهر كل طفل"</p>
                    <p className="text-xs text-zinc-300 leading-relaxed mt-2.5">
                      روضة تربوية خاصة تعتني بتنمية المهارات المتكاملة للطفل وتوفير الدعم النفسي.
                    </p>
                  </div>
                </div>

                {/* Quick actions for calling, visiting FB page or Maps */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-5">
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="py-2.5 bg-gradient-to-r from-cyan-500 to-[#1E3A8A] text-white hover:scale-105 active:scale-95 duration-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-cyan-900/40 border border-cyan-400/40 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>📞 احجز جلسة استشارة</span>
                  </button>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 bg-zinc-800/50 hover:bg-zinc-800/95 text-[#E2E8F0] hover:scale-105 duration-200 rounded-xl text-xs font-bold border border-zinc-700/60 flex items-center justify-center gap-1.5"
                  >
                    <Facebook className="w-3.5 h-3.5 text-blue-400 fill-current" />
                    <span>صفحتنا على الفيسبوك</span>
                  </a>

                  <button
                    onClick={() => alert('موقع الروضة بمدينة سطيف - حي الهضاب.')}
                    className="py-2.5 bg-zinc-800/50 hover:bg-zinc-800/95 text-[#E2E8F0] hover:scale-105 duration-200 rounded-xl text-xs font-bold border border-zinc-700/60 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>📍 موقع الروضة في سطيف</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right Side Column: Wallet Balance & Points Reward Vouchers (5 cols) */}
        <section className="lg:col-span-5 space-y-6">
          
          {/* User Points Account Balance Card */}
          <div className="bg-slate-900/65 backdrop-blur-xl rounded-3xl p-6 border border-[#00B4D8]/20 relative overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#00B4D8]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] text-zinc-400 block tracking-wider font-semibold uppercase leading-tight">حساب نقاط المحفظة التفاعلية</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center">
                <Gift className="w-5 h-5 text-amber-400" />
              </div>
            </div>

            {/* Balance numeric display styling - highly energetic glowing text */}
            <div className="p-5 bg-gradient-to-br from-indigo-950/40 to-slate-950/60 rounded-2xl border border-[#00F5D4]/13 flex items-center justify-between mb-4">
              <div className="text-right">
                <span className="text-[11px] text-zinc-400 font-bold block leading-tight">رصيدك الكلي المتوفر</span>
                <p className="text-3xl font-black mt-2 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00F5D4] to-emerald-400 animate-pulse drop-shadow-[0_2px_10px_rgba(0,245,212,0.35)]">
                  {points} <span className="text-sm font-bold text-[#00F5D4]">نقطة تفاعلية</span>
                </p>
              </div>

              {/* Little golden stars or bulbs indicator */}
              <div className="flex flex-col items-center gap-1 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1.5 rounded-xl">
                <Star className="w-5 h-5 text-[#FFC300] fill-[#FFC300]" />
                <span className="text-[9px] font-bold text-amber-300">ميزة نشطة</span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-normal font-sans">
              * استمر بالاستماع وتفاعل مع أسئلة الحلقة المنبثقة لجمع النقاط. يمكنك صرف النقاط فورياً للحصول على قسائم خصم الروضة أو كتب الدعم النفسي المعتمدة!
            </p>
          </div>

          {/* Coupons & items available for redemption */}
          <div className="bg-slate-900/65 backdrop-blur-xl rounded-3xl p-6 border border-zinc-800/60 shadow-lg">
            <button
              onClick={() => setShowRewards(!showRewards)}
              className="w-full text-right flex items-center justify-between pb-2 border-b border-zinc-800/80 mb-2 focus:outline-none group select-none cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#00F5D4] group-hover:animate-pulse" />
                <span className="text-sm font-extrabold text-white group-hover:text-[#00F5D4] transition-colors">المكافآت المتاحة للتفعيل</span>
                <span className="bg-[#00F5D4]/15 border border-[#00F5D4]/25 text-[#00F5D4] text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">3 مكافآت</span>
              </div>
              <div className="flex items-center gap-1.5 font-sans">
                <span className="text-[10px] text-zinc-400 font-bold group-hover:text-zinc-300">
                  {showRewards ? 'إخفاء المكافآت' : 'عرض وتحصيل المكافآت'}
                </span>
                <motion.div
                  animate={{ rotate: showRewards ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-[#00F5D4]" />
                </motion.div>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {showRewards && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 pt-3">
                    {/* Reward 1: Annual reservation discounts coupon code */}
                    <div className="bg-slate-950/50 p-4 rounded-2xl border border-zinc-800 hover:border-cyan-500/20 transition-all flex flex-col gap-3 relative overflow-hidden group">
                      <div className="absolute -top-6 -left-6 w-16 h-16 bg-[#00B4D8]/5 rounded-full group-hover:scale-150 duration-500" />
                      
                      <div className="flex justify-between items-center gap-2 relative z-10 font-sans">
                        <h4 className="text-sm font-extrabold text-white">خصم 20% من السعر الإجمالي لتسجيل طفلك بالعام الجديد</h4>
                        <div className="bg-[#FFC300]/10 border border-[#FFC300]/20 p-2 rounded-lg shrink-0">
                          <Award className="w-5 h-5 text-[#FFC300]" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[#FFC300] fill-[#FFC300]" />
                          <span className="text-xs text-amber-300 font-mono font-bold">150 نقطة مخصصة</span>
                        </div>
                        
                        <button
                          onClick={() => handleRedeemReward('coupon-20', 150, 'خصم 20% لتسجيل طفل بالعام الجديد')}
                          disabled={purchasedRewards.includes('coupon-20')}
                          className={`px-4 py-2 rounded-lg text-xs font-bold transition-all transform active:scale-95 cursor-pointer ${
                            purchasedRewards.includes('coupon-20')
                              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/30'
                              : 'bg-gradient-to-r from-[#00B4D8] to-[#00F5D4] text-slate-950 hover:scale-105 hover:shadow-[0_0_12px_rgba(0,180,216,0.35)]'
                          }`}
                        >
                          {purchasedRewards.includes('coupon-20') ? '✓ تم الاسترداد' : 'صرف المكافأة'}
                        </button>
                      </div>
                    </div>

                    {/* Reward 2: Free psychological consultation session */}
                    <div className="bg-slate-950/50 p-4 rounded-2xl border border-zinc-800 hover:border-cyan-500/20 transition-all flex flex-col gap-3 relative overflow-hidden group">
                      <div className="absolute -top-6 -left-6 w-16 h-16 bg-emerald-500/5 rounded-full group-hover:scale-150 duration-500" />
                      
                      <div className="flex justify-between items-center gap-2 relative z-10 font-sans">
                        <h4 className="text-sm font-extrabold text-white">جلسة استشارية نفسية مجانية للأولياء</h4>
                        <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-lg shrink-0">
                          <Phone className="w-5 h-5 text-emerald-400" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[#FFC300] fill-[#FFC300]" />
                          <span className="text-xs text-amber-300 font-mono font-bold">100 نقطة مخصصة</span>
                        </div>
                        
                        <button
                          onClick={() => handleRedeemReward('free-session', 100, 'جلسة استشارية نفسية مجانية للأولياء')}
                          disabled={purchasedRewards.includes('free-session')}
                          className={`px-4 py-2 rounded-lg text-xs font-bold transition-all transform active:scale-95 cursor-pointer ${
                            purchasedRewards.includes('free-session')
                              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/30'
                              : 'bg-gradient-to-r from-[#00B4D8] to-[#00F5D4] text-slate-950 hover:scale-105 hover:shadow-[0_0_12px_rgba(0,180,216,0.35)]'
                          }`}
                        >
                          {purchasedRewards.includes('free-session') ? '✓ تم الاسترداد' : 'صرف المكافأة'}
                        </button>
                      </div>
                    </div>

                    {/* Reward 3: Digital Autism treatment Psychology digital book */}
                    <div className="bg-slate-950/50 p-4 rounded-2xl border border-zinc-800 hover:border-cyan-500/20 transition-all flex flex-col gap-3 relative overflow-hidden group">
                      <div className="absolute -top-6 -left-6 w-16 h-16 bg-amber-500/5 rounded-full group-hover:scale-150 duration-500" />
                      
                      <div className="flex justify-between items-center gap-2 relative z-10 font-sans">
                        <h4 className="text-sm font-extrabold text-white">كتاب رقمي: أساليب التعامل مع حالات اضطراب طيف التوحد</h4>
                        <div className="bg-cyan-500/10 border border-cyan-500/20 p-2 rounded-lg shrink-0">
                          <Lightbulb className="w-5 h-5 text-cyan-400" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[#FFC305] fill-[#FFC305]" />
                          <span className="text-xs text-amber-300 font-mono font-bold">40 نقطة مخصصة</span>
                        </div>
                        
                        <button
                          onClick={() => handleRedeemReward('book-autism', 40, 'كتاب رقمي: أساليب التعامل مع حالات اضطراب طيف التوحد')}
                          disabled={purchasedRewards.includes('book-autism')}
                          className={`px-4 py-2 rounded-lg text-xs font-bold transition-all transform active:scale-95 cursor-pointer ${
                            purchasedRewards.includes('book-autism')
                              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/30'
                              : 'bg-gradient-to-r from-[#00B4D8] to-[#00F5D4] text-slate-950 hover:scale-105 hover:shadow-[0_0_12px_rgba(0,180,216,0.35)]'
                          }`}
                        >
                          {purchasedRewards.includes('book-autism') ? '✓ تم الاسترداد' : 'صرف المكافأة'}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      </div>

      {/* Portal Views mapping the five tabs (Home, Search, Community, Library, Settings) */}
      <div className={!showDetailedPlayer ? "block" : "hidden"}>
        {/* Component D: Portal Views mapping the five tabs (Home, Search, Community, Library, Settings) */}
        <div className="max-w-6xl mx-auto pb-52 px-4 animate-fadeIn text-right" dir="rtl" id="bawsalacast-client-portal-feed">
          
          {/* Active Tab: HOME */}
          {activeB2CTab === 'home' && (
            <div className="space-y-10">
              
              {/* Premium Welcome Banner */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0d1c3a] via-[#081226] to-[#04060E] border border-[#00B4D8]/20 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-44 h-44 bg-cyan-700/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center gap-1.5 justify-end md:justify-start">
                    <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span className="text-[10px] text-amber-300 font-extrabold tracking-widest uppercase">توصيات ذكية مخصصة لمستوى اهتمامك</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-white">اكتشف آخر إصدارات البث المؤسساتي بالجزائر</h2>
                </div>
                <div className="bg-slate-900/80 border border-zinc-805 p-5 rounded-2xl flex items-center gap-4 shrink-0 relative z-10 self-center">
                  <div className="text-right">
                    <span className="text-[9px] text-zinc-500 font-bold block">رصيد النقاط الكلي</span>
                    <span className="text-2xl font-black text-[#00F5D4] block mt-1">{points} 🪙</span>
                  </div>
                  <div className="w-1.5 h-10 bg-[#00F5D4]/40 rounded-full" />
                  <div className="text-right">
                    <span className="text-[9px] text-zinc-500 font-bold block">المكافآت المستحقة</span>
                    <span className="text-sm font-extrabold text-white block mt-1">{purchasedRewards.length} كود نشط</span>
                  </div>
                </div>
              </div>

              {/* Strategic B2B Portal Accent Banner (أيقونة بوابة قطاع الأعمال - الصفحة الرئيسية) */}
              <div className="bg-gradient-to-l from-[#0e1630] via-[#091024] to-[#04081c] border border-cyan-500/20 p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden group shadow-md animate-fadeIn">
                <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-400/10 transition-colors" />
                <div className="flex items-center gap-3.5 text-right w-full sm:w-auto">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-950/45 border border-cyan-500/30 flex items-center justify-center text-[#00F5D4] shrink-0 animate-pulse">
                    <Building className="w-5 h-5 text-[#00F5D4]" />
                  </div>
                  <div>
                    <span className="text-[9px] bg-[#00F5D4]/10 text-[#00F5D4] border border-[#00F5D4]/20 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">شركاء بوصلة كاست • BWS Business</span>
                    <h3 className="text-xs sm:text-sm font-black text-white mt-1">وجه مؤسستك نحو أهدافها</h3>
                    <p className="text-[10px] text-zinc-400 mt-0.5 font-sans leading-normal">اكتشف باقات الرعاية الحصرية لـ "بوصلة كاست" وامتيازات التميز الإعلاني والتفاعلي عن بعد بالدفع המباشر.</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsB2BModalOpen(true)}
                  className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white rounded-xl text-xs font-black shadow-lg shadow-cyan-500/15 hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  id="b2c-home-b2b-portal-button"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                  <span>استكشاف باقات قطاع الأعمال</span>
                </button>
              </div>


              {/* SECTION 1: "جديدنا في بوصلة" (Latest Releases with program marquee for >25 chars text) */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-zinc-900/25 p-3 rounded-xl border border-zinc-900/60">
                  <span className="text-xs text-zinc-400 hover:text-white cursor-pointer select-none">عرض الكل ﮴</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
                    <h3 className="text-base font-extrabold text-white tracking-tight">جديدنا في بوصلة</h3>
                  </div>
                </div>

                {/* Horizontal slider container */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {latestReleases.map(ep => {
                    const isLongTitle = ep.title.length > 25;
                    return (
                      <div 
                        key={ep.id} 
                        className="bg-white hover:bg-zinc-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 relative group shadow-[0_4px_15px_rgba(0,0,0,0.15)] hover:scale-[1.02]"
                      >
                        <div className="space-y-3">
                          {/* Metadata on top */}
                          <div className="flex items-center justify-between text-[10px] text-zinc-500 font-black font-sans">
                            <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-md font-black shadow-sm">{ep.duration}</span>
                            <span>{ep.airDate}</span>
                          </div>

                          {/* Episode Title with Program Marquee constraint if >25 characters */}
                          <div className="relative h-12 overflow-hidden flex items-center mt-1">
                            {isLongTitle ? (
                              <div className="w-full relative overflow-hidden group-hover:overflow-visible group-hover:whitespace-normal">
                                <motion.div 
                                  animate={{ x: ["5%", "-50%"] }}
                                  transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                                  className="text-xs sm:text-sm font-black text-slate-950 whitespace-nowrap block font-sans"
                                >
                                  {ep.title}
                                </motion.div>
                              </div>
                            ) : (
                              <h4 className="text-xs sm:text-sm font-black text-slate-950 leading-snug line-clamp-2 font-sans">{ep.title}</h4>
                            )}
                          </div>

                          {/* Decp & sponsor detail */}
                          <p className="text-[11px] text-zinc-800 font-semibold leading-relaxed font-sans line-clamp-2 mt-1">{ep.desc}</p>
                        </div>

                        {/* Interactive operational area at footer */}
                        <div className="flex items-center justify-between border-t border-zinc-100 pt-3 mt-4">
                          <button 
                            onClick={() => {
                              setActiveEpId(ep.id);
                              setShowDetailedPlayer(true);
                              setIsPlaying(false);
                              setProgress(0);
                              setGoogleAutoplayOn(false);
                            }}
                            className="bg-slate-950 text-white font-black text-[10px] px-3.5 py-1.5 rounded-xl flex items-center gap-1 shadow hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-current text-white" />
                            <span>بث تفاعلي</span>
                          </button>
                          
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] bg-cyan-100/90 text-cyan-800 px-2 py-0.5 rounded font-black border border-cyan-200">{ep.sponsor}</span>
                            <span className="text-sm font-sans block">{ep.icon}</span>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 2: "قد تعجبك أيضًا" (Personalized AI recommendations driven by onboarding selected categories) */}
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-zinc-900/25 p-3 rounded-xl border border-zinc-900/60">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-400/10 text-amber-300 text-[10px] px-2.5 py-0.5 rounded border border-amber-400/20 font-sans">تطابق مع اهتماماتك</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                    <h3 className="text-base font-extrabold text-white tracking-tight">قد تعجبك أيضًا (توصيات اهتماماتك)</h3>
                  </div>
                </div>

                {/* 🌟 INTEGRATED HIGH-FIDELITY AUDIO PLAYER FOR ARSLAN STORY EPISODE */}
                <div className="bg-gradient-to-br from-[#09152b] via-[#050B16] to-[#02050b] border border-cyan-500/30 p-5 rounded-3xl shadow-[0_8px_32px_rgba(0,180,216,0.15)] space-y-4 text-right" dir="rtl">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    {/* Cover Art and Metadata */}
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-400 to-[#00F5D4] p-0.5 shadow-lg flex-shrink-0 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-x-0 h-full bg-slate-950 flex items-center justify-center text-2xl">
                          🦁
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 justify-start">
                          <span className="text-[9px] bg-red-500/10 text-red-400 border border-red-500/25 px-2 py-0.5 rounded-lg font-black animate-pulse font-sans">بث تفاعلي نشط 🎙️</span>
                          <span className="text-[10px] text-zinc-400 font-sans">الحلقة الخامسة</span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-black text-white mt-1 font-sans">قصة أرسلان ’ تصويب السلوك و تحويل الخوف الى انتماء</h4>
                        <p className="text-[11px] text-[#00F5D4] font-black mt-0.5">برعاية روضة رياحين الجنة 🌸</p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2 self-end md:self-auto">
                      <button 
                        onClick={() => {
                          setActiveEpId('arslan-story');
                          setShowDetailedPlayer(true);
                        }}
                        className="px-3.5 py-1.5 bg-cyan-950/45 hover:bg-cyan-900 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 hover:text-white rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1"
                        id="arslan-inline-maximize-btn"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>منظر التفاعل التكاملي ↗️</span>
                      </button>
                    </div>
                  </div>

                  {/* Play & Slider Controls */}
                  <div className="bg-slate-950/65 border border-zinc-900/60 p-4 rounded-2xl space-y-3.5">
                    <div className="flex items-center justify-between gap-4">
                      {/* Control Button */}
                      <button
                        onClick={() => {
                          if (activeEpId !== 'arslan-story') {
                            setActiveEpId('arslan-story');
                            setProgress(0);
                            setGoogleAutoplayOn(false);
                          }
                          handleTogglePlay();
                        }}
                        className="w-11 h-11 rounded-full bg-cyan-500 hover:bg-[#00F5D4] text-slate-950 flex items-center justify-center transition-all active:scale-90 hover:scale-105 shadow-md shadow-cyan-500/15 cursor-pointer flex-shrink-0"
                      >
                        {activeEpId === 'arslan-story' && isPlaying ? (
                          <Pause className="w-5 h-5 fill-current text-slate-950" />
                        ) : (
                          <Play className="w-5 h-5 fill-current text-slate-950 ml-0.5" />
                        )}
                      </button>

                      {/* Tracker Progress Bar */}
                      <div className="flex-1 space-y-1 text-right">
                        <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 font-sans select-none">
                          <span>{formatTime(activeEpId === 'arslan-story' ? progress : 0)}</span>
                          <span className="text-[#00F5D4]">المدة: {formatTime(activeEpId === 'arslan-story' ? activeDuration : 109)}</span>
                        </div>
                        <div 
                          className="w-full h-2 bg-zinc-805 rounded-full relative overflow-hidden cursor-pointer group"
                          onClick={(e) => {
                            if (activeEpId !== 'arslan-story') {
                              setActiveEpId('arslan-story');
                            }
                            const rect = e.currentTarget.getBoundingClientRect();
                            const clickX = e.clientX - rect.left;
                            const fullW = rect.width;
                            const ratio = Math.max(0, Math.min(1, clickX / fullW));
                            const clickRatio = 1 - ratio; // RTL correction
                            const targetSec = Math.floor(clickRatio * (activeEpId === 'arslan-story' ? activeDuration : 109));
                            setProgress(targetSec);
                            
                            const vidElement = document.querySelector('video');
                            if (vidElement) {
                              vidElement.currentTime = targetSec;
                            }
                          }}
                        >
                          <div 
                            className="absolute top-0 right-0 h-full bg-gradient-to-l from-cyan-400 to-[#00F5D4] group-hover:from-[#00F5D4] group-hover:to-cyan-300 transition-all duration-300"
                            style={{ width: `${((activeEpId === 'arslan-story' ? progress : 0) / (activeEpId === 'arslan-story' ? activeDuration : 109)) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Instant Poll Trigger Shortcuts */}
                    <div className="border-t border-zinc-800/80 pt-3 flex flex-col lg:flex-row items-center justify-between gap-3">
                      <span className="text-[10px] font-black text-zinc-450 font-sans">🚀 تخطي فوري للاستبيانات التفاعلية:</span>
                      
                      <div className="flex items-center gap-2 flex-wrap justify-end">
                        <button
                          onClick={() => {
                            setActiveEpId('arslan-story');
                            setProgress(43);
                            setIsPlaying(true);
                            setGoogleAutoplayOn(true);
                            pollsFired.current.p1 = true;
                            setAutoTriggered(prev => ({ ...prev, p1: true }));
                            setCurrentPoll('p1');
                            setIsPollMinimized(false);
                            const vNode = document.querySelector('video');
                            if (vNode) {
                              vNode.currentTime = 43;
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer hover:scale-105 active:scale-95 flex items-center gap-1 font-sans ${
                            activeEpId === 'arslan-story' && progress >= 43 && progress < 87
                              ? 'bg-[#00F5D4]/15 text-[#00F5D4] border-[#00F5D4]/40 font-black'
                              : 'bg-zinc-900/60 text-zinc-300 border-zinc-800 hover:border-cyan-500/30'
                          }`}
                        >
                          <span className="text-[9px]">📊</span>
                          <span>الاستبيان الأول (00:43)</span>
                        </button>

                        <button
                          onClick={() => {
                            setActiveEpId('arslan-story');
                            setProgress(87);
                            setIsPlaying(true);
                            setGoogleAutoplayOn(true);
                            pollsFired.current.p2 = true;
                            setAutoTriggered(prev => ({ ...prev, p2: true }));
                            setCurrentPoll('p2');
                            setIsPollMinimized(false);
                            const vNode = document.querySelector('video');
                            if (vNode) {
                              vNode.currentTime = 87;
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer hover:scale-105 active:scale-95 flex items-center gap-1 font-sans ${
                            activeEpId === 'arslan-story' && progress >= 87 && progress < 105
                              ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40 font-black'
                              : 'bg-zinc-900/60 text-zinc-300 border-zinc-800 hover:border-cyan-500/30'
                          }`}
                        >
                          <span className="text-[9px]">📊</span>
                          <span>الاستبيان الثاني (01:27)</span>
                        </button>

                        <button
                          onClick={() => {
                            setActiveEpId('arslan-story');
                            setProgress(105);
                            setIsPlaying(true);
                            setGoogleAutoplayOn(true);
                            pollsFired.current.p3 = true;
                            setAutoTriggered(prev => ({ ...prev, p3: true }));
                            setCurrentPoll('p3');
                            setIsPollMinimized(false);
                            const vNode = document.querySelector('video');
                            if (vNode) {
                              vNode.currentTime = 105;
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer hover:scale-105 active:scale-95 flex items-center gap-1 font-sans ${
                            activeEpId === 'arslan-story' && progress >= 105
                              ? 'bg-purple-500/15 text-purple-400 border-purple-500/40 font-black'
                              : 'bg-zinc-900/60 text-zinc-300 border-zinc-800 hover:border-cyan-500/30'
                          }`}
                        >
                          <span className="text-[9px]">📊</span>
                          <span>الاستبيان الثالث (01:45)</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendedEpisodes.map(ep => (
                    <div 
                      key={ep.id}
                      className="bg-white hover:bg-zinc-50 border border-slate-200 rounded-2xl p-4 flex gap-4 transition-all duration-200 hover:scale-[1.01] shadow-[0_4px_15px_rgba(0,0,0,0.15)]"
                    >
                      {/* Left container thumbnail */}
                      <div className="w-20 h-20 bg-slate-950 rounded-xl flex items-center justify-center text-3xl shrink-0 border border-zinc-800 shadow relative">
                        {ep.icon}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-xl flex items-end justify-center pb-1">
                          <span className="text-[9px] text-slate-950 bg-amber-400 font-black px-1.5 py-0.5 rounded border border-amber-500/20 font-sans tracking-tight">{ep.duration}</span>
                        </div>
                      </div>

                      {/* Right container contents */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex justify-between items-center text-[10px] font-black font-sans mb-1 select-none">
                            <span className="text-zinc-500">{ep.airDate}</span>
                            <span className="text-cyan-800 bg-cyan-100/80 px-2 py-0.5 rounded-md font-black border border-cyan-200">{ep.tag}</span>
                          </div>
                          
                          <h4 className="text-xs sm:text-sm font-black text-slate-950 leading-snug line-clamp-1 font-sans">{ep.title}</h4>
                          <p className="text-[11px] text-zinc-800 font-bold line-clamp-2 mt-1 leading-relaxed font-sans">{ep.desc}</p>
                        </div>

                        <div className="flex items-center justify-between border-t border-zinc-100 pt-2.5 mt-2">
                          <button 
                            onClick={() => {
                              // Select parent or map behavior safely
                              setActiveEpId('arslan-story');
                              setShowDetailedPlayer(true);
                              setIsPlaying(false);
                              setProgress(0);
                              setGoogleAutoplayOn(false);
                            }}
                            className="text-xs font-black text-slate-950 hover:text-cyan-700 flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <PlayCircle className="w-4 h-4 fill-current text-slate-950" />
                            <span className="underline decoration-wavy decoration-slate-900/15">بث تفاعلي الآن</span>
                          </button>

                          <span className="text-[10px] text-zinc-500 font-black">{ep.sponsor}</span>
                        </div>
                      </div>

                    </div>
                  ))}

                  {/* B2B Portal Promo Grid Card (بوابة قطاع الأعمال - الحلقات المقترحة) */}
                  <div className="bg-gradient-to-tr from-[#0b132a] via-[#050b1a] to-[#0d1e3f] border border-cyan-500/20 rounded-2xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#00F5D4]/10 rounded-full blur-xl pointer-events-none group-hover:bg-[#00F5D4]/20 transition-colors" />
                    
                    <div>
                      <div className="flex justify-between items-center text-[9px] font-sans mb-1.5">
                        <span className="bg-cyan-950/50 text-cyan-400 px-2.5 py-0.5 rounded border border-cyan-900/30 font-bold">باقات قطاع الأعمال</span>
                        <span className="text-[#00F5D4] font-bold">مسار الأعمال 💼</span>
                      </div>
                      
                      <h4 className="text-xs font-black text-white group-hover:text-cyan-400 transition-colors leading-snug">هذه باقات رعاية للحلقات</h4>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-850/60 pt-3 mt-3">
                      <button 
                        onClick={() => setIsB2BModalOpen(true)}
                        className="text-[10px] font-black text-slate-950 bg-gradient-to-r from-[#00F5D4] to-cyan-400 px-3 py-1.5 rounded-xl hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-1 shadow-md"
                        id="b2c-recommended-b2b-portal-button"
                      >
                        <Sparkles className="w-3 h-3 text-amber-900 animate-pulse" />
                        <span>احجز باقتك / اتصل بنا</span>
                      </button>
                      
                      <span className="text-[9px] text-[#00F5D4] font-bold">شركاء بوصلة</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Active Tab: SEARCH */}
          {activeB2CTab === 'search' && (
            <div className="space-y-6 max-w-2xl mx-auto">
              <h3 className="text-base font-extrabold text-white">البحث الذكي عن البودكاست</h3>
              <div className="relative">
                <Search className="absolute right-4 top-3.5 w-5 h-5 text-zinc-400" />
                <input 
                  type="text"
                  placeholder="ابحث بعناوين الحلقات، أو الشركات الراعية، أو الكلمات المفتاحية..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-zinc-800 rounded-2xl py-3.5 pr-12 pl-4 text-xs font-bold text-white focus:outline-none focus:border-[#00B4D8] transition-colors text-right"
                />
              </div>

              {/* Clickable HashTags */}
              <div className="flex flex-wrap gap-2 justify-end">
                {['#ريادة_الابتكار', '#اللغة_والسلوك', '#الصحة_والسلامة', '#الخدمة_الاجتماعية', '#تمويل_الشباب', '#الرعاية_الطبية'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setSearchQuery(tag.substring(1))}
                    className="px-3.5 py-1.5 rounded-full bg-slate-950 hover:bg-zinc-800 border border-zinc-850 hover:border-cyan-500/35 text-[10px] font-bold text-zinc-300 transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="bg-slate-900/35 border border-zinc-850 rounded-2xl p-6 text-center text-zinc-400 space-y-2 py-10">
                <Compass className="w-10 h-10 mx-auto text-zinc-650 animate-spin" />
                <p className="text-xs font-extrabold text-white">البحث مرشح حسب الموقع الجغرافي والاهتمامات</p>
                <p className="text-[10px] max-w-sm mx-auto font-sans">تطبيقات البحث تكتشف الشركاء المحليين الموفرين للخدمات في الجزائر (سيدي بلعباس، سطيف، قسنطينة، أدرار، العاصمة).</p>
              </div>
            </div>
          )}

          {/* Active Tab: COMMUNITY */}
          {activeB2CTab === 'community' && (
            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="flex justify-between items-center">
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded border border-emerald-500/20 font-sans font-bold">تواصل فعّال</span>
                <h3 className="text-base font-extrabold text-white">مجتمع المستمعين وصندوق التفاعلات</h3>
              </div>
              
              <div className="p-5 rounded-3xl bg-slate-900/40 border border-zinc-850 space-y-4">
                <p className="text-xs text-zinc-300 leading-normal">
                  هنا تشارك الأمهات الجزائريات والأخصائيون التساؤلات والردود حول الملاحق التربوية المذاعة في بوصلة كاست.
                </p>
                
                {/* Simulated conversations list */}
                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-zinc-900 text-right">
                    <div className="flex justify-between items-center text-[10px] text-zinc-500">
                      <span>منذ ساعة • سطيف</span>
                      <span className="font-extrabold text-[#00F5D4]">أم عبد الرحمن</span>
                    </div>
                    <p className="text-xs text-white mt-1.5 font-sans leading-relaxed">
                      "قصة أرسلان جربتها مع ابني عمره 5 سنوات قبل النوم والملحق التعليمي فادني جدا بكيفية توجيه خوفه وتحويله لدفاع بناء. شكراً لروضة رياحين الجنة على جهدهم الميداني الراقي!"
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-zinc-900 text-right">
                    <div className="flex justify-between items-center text-[10px] text-zinc-500">
                      <span>مساء الأمس • قسنطينة</span>
                      <span className="font-extrabold text-cyan-400">حاضنة أعمال الشرق</span>
                    </div>
                    <p className="text-xs text-white mt-1.5 font-sans leading-relaxed">
                      "الحلقة المخصصة لدعم المقاول الذاتي بالجزائر ممتازة، ومفهوم براءة الاختراع المنسق يسهل حوار الأكاديميين مع المستثمرين. نتطلع للمزيد."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Active Tab: LIBRARY */}
          {activeB2CTab === 'library' && (
            <div className="space-y-6 max-w-2xl mx-auto">
              <h3 className="text-base font-extrabold text-white">مكتبة الحلقات المحفوظة والمكافآت المستفادة</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-slate-900/40 border border-[#00B4D8]/20 p-5 rounded-2xl">
                  <h4 className="text-xs font-black text-[#00F5D4] mb-3">حساب النقاط ومستويات الكفاءة 👑</h4>
                  <div className="flex justify-between items-center p-3.5 rounded-xl bg-slate-950 border border-zinc-900">
                    <span className="text-2xl font-black text-amber-400">{points} 🪙</span>
                    <span className="text-[10px] text-zinc-400 font-sans">مستوى التفاعل الكلي الخاص بك</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-2.5 font-sans leading-normal">
                    تحصل على +10 نقاط مقابل الإجابة على استطلاعات الرأي المنبثقة، و+15 نقطة مقابل تقديم طلبات الحجز التربوية.
                  </p>
                </div>

                <div className="bg-slate-900/40 border border-zinc-850 p-5 rounded-2xl">
                  <h4 className="text-xs font-black text-white mb-3">الحلقات المحملة لمود الأوفلاين 💾</h4>
                  <div className="p-3 rounded-xl bg-slate-950 border border-zinc-900 text-center text-zinc-500 text-[10px] py-6 font-sans">
                    {downloadSuccess ? (
                      <div className="flex items-center justify-between text-right font-sans text-xs text-white">
                        <span>قصة أرسلان (الحلقة الخامسة)</span>
                        <span className="text-emerald-400 font-bold">✓ جاهزة للأوفلاين</span>
                      </div>
                    ) : (
                      "لا توجد حلقات محمّلة بالكامل محلياً حالياً."
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Active Tab: SETTINGS */}
          {activeB2CTab === 'settings' && (
            <div className="space-y-6 max-w-xl mx-auto text-right">
              <h3 className="text-base font-extrabold text-white">إعدادات حساب المستمع وتخصيص البث</h3>
              
              <div className="bg-slate-900/40 border border-zinc-850 rounded-2xl p-5 space-y-4">
                <h4 className="text-xs font-black text-[#00F5D4] pb-2 border-b border-zinc-850">تعديل اهتماماتك المحددة لتخصيص الواجهة</h4>
                
                <div className="grid grid-cols-2 gap-3" dir="rtl">
                  {[
                    { id: 'startup', label: 'المؤسسات الناشئة 🚀' },
                    { id: 'edu', label: 'التعليم والأسرة 🌸' },
                    { id: 'corp', label: 'الأداء والشركات 🏢' },
                    { id: 'tech', label: 'الذكاء الاصطناعي 💻' },
                    { id: 'media', label: 'الميديا والبودكاست 🎤' },
                    { id: 'self', label: 'النمو وتطوير الذات 🧠' }
                  ].map(interest => {
                    const isSelected = interestsList.includes(interest.id);
                    return (
                      <button 
                        key={interest.id}
                        onClick={() => {
                          const nextInterests = isSelected 
                            ? interestsList.filter(id => id !== interest.id)
                            : [...interestsList, interest.id];
                          setInterestsList(nextInterests);
                          localStorage.setItem('bawsalacast_selected_interests', JSON.stringify(nextInterests));
                        }}
                        className={`p-3 rounded-xl border text-xs font-bold transition-all text-right ${
                          isSelected 
                            ? 'bg-cyan-900/30 border-[#00F5D4] text-white' 
                            : 'bg-slate-950 border-zinc-850 text-zinc-400'
                        }`}
                      >
                        {interest.label}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-zinc-850 flex justify-between items-center">
                  <button 
                    onClick={() => {
                      localStorage.removeItem('bawsalacast_onboarding_completed');
                      setOnboardingStep('welcome');
                    }}
                    className="px-4 py-2 bg-red-950/20 hover:bg-zinc-800 border border-red-500/25 text-red-400 rounded-xl text-xs font-black cursor-pointer"
                  >
                    حذف وإعادة تهيئة واجهة المستمع
                  </button>
                  <p className="text-[10px] text-zinc-500 font-sans">تطابقات الواجهات في الجزائر الإصدار 1.2</p>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>

      {/* FLOATING PERSISTENT MINI-PLAYER FOR BACKGROUND AUDIO */}
      {!showDetailedPlayer && (isPlaying || progress > 0) && (
        <div 
          className="fixed bottom-24 left-4 right-4 md:left-8 md:right-8 lg:max-w-xl lg:mx-auto z-40 bg-[#090f1d]/95 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-3.5 shadow-[0_10px_30px_rgba(0,180,216,0.3)] flex flex-col gap-2 animate-fadeIn"
          dir="rtl"
        >
          {/* Main Controls Row */}
          <div className="flex items-center justify-between gap-3">
            {/* Right: Cover Art Thumbnail & Info */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div 
                className={`w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-[#00F5D4] p-0.5 shadow-md flex-shrink-0 flex items-center justify-center overflow-hidden cursor-pointer ${isPlaying ? 'animate-pulse' : ''}`}
                onClick={() => setShowDetailedPlayer(true)}
              >
                <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center text-xs font-black text-[#00F5D4]">
                  🎙️
                </div>
              </div>
              <div className="text-right min-w-0">
                <h5 className="text-[11px] font-black text-white truncate leading-tight font-sans cursor-pointer hover:text-cyan-300" onClick={() => setShowDetailedPlayer(true)}>
                  {activeEpisode.title}
                </h5>
                <p className="text-[9px] text-[#00F5D4] font-black flex items-center gap-1 mt-0.5">
                  <span>🎉 برعاية {activeEpisode.sponsorInfo || 'روضة رياحين الجنة'}</span>
                </p>
              </div>
            </div>

            {/* Left: Interactive Action Buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Play / Pause Toggle */}
              <button
                onClick={handleTogglePlay}
                className="w-8 h-8 rounded-full bg-cyan-500 hover:bg-[#00F5D4] text-slate-950 flex items-center justify-center transition-all active:scale-90 cursor-pointer shadow-md"
                title={isPlaying ? "إيقاف مؤقت" : "تشغيل"}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current text-slate-950" />
                ) : (
                  <Play className="w-4 h-4 fill-current text-slate-950 ml-0.5" />
                )}
              </button>

              {/* Maximize / Expand button */}
              <button
                onClick={() => setShowDetailedPlayer(true)}
                className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-cyan-400 hover:text-[#00F5D4] flex items-center justify-center transition-all active:scale-90 cursor-pointer"
                title="تكبير شاشة البث التفاعلي"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Slim Progress Bar */}
          <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden mt-1 relative">
            <div 
              className="absolute top-0 right-0 h-full bg-gradient-to-l from-cyan-400 to-[#00F5D4] transition-all duration-300"
              style={{ width: `${(progress / (duration || 920)) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Component B: Bottom Navigation Bar (5-Icon Navigation Menu fixed at the bottom of the viewport) */}
      <div className="fixed bottom-4 left-4 right-4 md:left-8 md:right-8 lg:max-w-xl lg:mx-auto z-40 bg-[#070b13]/95 backdrop-blur-lg border border-zinc-800/80 rounded-2xl shadow-xl px-5 py-2.5 flex justify-between items-center" dir="rtl" id="bawsalacast-bottom-tabs">
        {[
          { tab: 'home', label: 'الرئيسية', icon: Compass },
          { tab: 'search', label: 'البحث', icon: Search },
          { tab: 'community', label: 'المجتمع', icon: Users },
          { tab: 'library', label: 'المكتبة', icon: Library },
          { tab: 'settings', label: 'الإعدادات', icon: Settings }
        ].map(item => {
          const isActive = activeB2CTab === item.tab;
          const IconComp = item.icon;
          return (
            <button
              key={item.tab}
              onClick={() => {
                setActiveB2CTab(item.tab as any);
                setShowDetailedPlayer(false); // Mini-player minimized when routing
              }}
              className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${
                isActive 
                  ? 'text-[#00F5D4] scale-110 drop-shadow-[0_0_8px_rgba(0,245,212,0.35)]' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <IconComp className="w-5 h-5" />
              <span className="text-[9px] font-black">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* FLOATING ACTIVE POLL BADGE (Visible on the interface until answered to toggle or re-open poll dialog) */}
      {currentPoll && (
        <div className="fixed bottom-32 right-4 md:right-8 z-45 animate-bounce">
          <button
            onClick={() => setIsPollMinimized(prev => !prev)}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-400 via-cyan-400 to-[#00F5D4] text-slate-950 font-black px-4 py-3 rounded-full shadow-[0_8px_30px_rgba(0,180,216,0.35)] border border-white/20 hover:scale-[1.03] active:scale-95 transition-all text-xs cursor-pointer font-sans"
            dir="rtl"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-600 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
            <span>🗳️ {isPollMinimized ? "لديك موضوع استطلاع نشط! (اضغط للرد وحصد 10 نقاط)" : "إخفاء لوحة الاستطلاع الآن"}</span>
          </button>
        </div>
      )}

      {/* POPUP: INTERACTIVE POLL DIALOG COMPONENT (Sharp neon cyan boundary border-[#00B4D8]/50) */}
      {currentPoll && !isPollMinimized && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-45 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#0b1220]/95 max-w-lg w-full rounded-3xl border-2 border-[#00B4D8]/50 shadow-[0_15px_45px_rgba(0,180,216,0.25)] overflow-hidden relative p-6 animate-scaleIn">
            
            <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-l from-rose-500 via-cyan-400 to-[#00F5D4]" />
            
            <div className="flex justify-between items-start mb-4 mt-1.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-cyan-400/10 flex items-center justify-center text-cyan-400 border border-cyan-400/30">
                  <Compass className="w-4.5 h-4.5 animate-spin" />
                </div>
                <div>
                  <span className="text-[10px] text-cyan-300 font-extrabold uppercase select-none tracking-widest block leading-none">تساؤل واستطلاع البث اللحظي</span>
                  <span className="text-xs text-zinc-400 block mt-0.5 text-right">أجب عن السؤال بينما تستمع بدون توقف!</span>
                </div>
              </div>
              <button 
                onClick={() => setIsPollMinimized(true)}
                className="text-xs text-zinc-400 hover:text-white bg-zinc-900/60 hover:bg-zinc-800 transition-colors px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 cursor-pointer border border-zinc-800"
                title="تصغير الاستطلاع ومواصلة الاستماع"
              >
                <span>✖ تصغير</span>
              </button>
            </div>

            {/* Poll 1: Teacher context */}
            {currentPoll === 'p1' && (
              <div>
                <div className="p-3.5 bg-white/5 rounded-xl border border-zinc-800/80 mb-4 text-xs italic text-zinc-300 leading-relaxed text-right">
                  "المعلمة: لقد صار الباب الذي كان يخشاه هو نفسه الباب الذي يفتحه كل صباح بحماس. لقد تحول الخوف إلى انتماء."
                </div>
                
                <h3 className="text-base font-extrabold text-white mb-5 text-right font-sans">
                  كيف تصف الشعور الذي لامسك عند سماع هذا التطور وعودة حماس الطفل؟
                </h3>

                <div className="space-y-3">
                  <button
                    onClick={() => handleAnswerPoll('p1', 'طمأنينة')}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-white hover:bg-rose-950/20 hover:border-rose-400/50 hover:text-rose-200 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>🩷 طمأنينة</span>
                    <span className="text-[10px] opacity-0 group-hover:opacity-100 text-rose-400">تأكيد الاستجابة</span>
                  </button>

                  <button
                    onClick={() => handleAnswerPoll('p1', 'اعجاب باحتواء الطاقم')}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-white hover:bg-sky-950/20 hover:border-sky-400/50 hover:text-sky-200 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>👏 اعجاب باحتواء الطاقم</span>
                    <span className="text-[10px] opacity-0 group-hover:opacity-100 text-sky-400">تأكيد الاستجابة</span>
                  </button>

                  <button
                    onClick={() => handleAnswerPoll('p1', 'لا يراودني اهتمام للقصة')}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>👎 لا يراودني اهتمام للقصة</span>
                    <span className="text-[10px] opacity-0 group-hover:opacity-100 text-zinc-400">تأكيد الاستجابة</span>
                  </button>
                </div>
              </div>
            )}

            {/* Poll 2: Symptom context */}
            {currentPoll === 'p2' && (
              <div>
                <div className="p-3.5 bg-white/5 rounded-xl border border-zinc-805/85 mb-4 text-xs italic text-zinc-300 leading-relaxed text-right">
                  "الأخصائية: لأننا نؤمن أن الفهم العميق لاحتياجات الطفل هو المفتاح الأول لتغيير مستقبله."
                </div>
                
                <h3 className="text-base font-extrabold text-white mb-5 text-right font-sans">
                  هل تواجه صعوبة في فهم بعض السلوكيات المفاجئة لطفلك؟
                </h3>

                <div className="space-y-3">
                  <button
                    onClick={() => handleAnswerPoll('p2', 'نعم، كثيراً')}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-white hover:bg-amber-950/20 hover:border-amber-400/50 hover:text-amber-200 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>🧐 نعم، كثيراً</span>
                    <span className="text-amber-400 font-mono text-[9px]">اضغط للتصويت 🗳️</span>
                  </button>

                  <button
                    onClick={() => handleAnswerPoll('p2', 'أحياناً، وأحتاج لتوجيه')}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-white hover:bg-cyan-950/20 hover:border-cyan-400/50 hover:text-cyan-200 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>💡 أحياناً، وأحتاج لتوجيه</span>
                    <span className="text-[#00F5D4] font-mono text-[9px]">اضغط للتصويت 🗳️</span>
                  </button>

                  <button
                    onClick={() => handleAnswerPoll('p2', 'لا')}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>👎 لا</span>
                    <span className="text-zinc-500 text-[9px]">اضغط للتصويت 🗳️</span>
                  </button>
                </div>
              </div>
            )}

            {/* Poll 3: Sponsor invitation context */}
            {currentPoll === 'p3' && (
              <div>
                <h3 className="text-base font-extrabold text-white mb-5 text-right font-sans">
                  هل ترغب في حجز جلسة تقييم مجانية لطفلك مع أخصائية روضة رياحين الجنة؟
                </h3>

                <div className="space-y-3">
                  <button
                    onClick={() => {
                      handleAnswerPoll('p3', 'نعم، أود حجز موعد لجلسة مجانية بسطيف');
                      setShowBookingModal(true); // Open Booking application
                    }}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-white hover:bg-emerald-950/25 hover:border-emerald-400/50 hover:text-emerald-200 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>📞 نعم، أود حجز موعد لجلسة مجانية بسطيف</span>
                    <span className="text-emerald-400 font-mono text-[9px]">اضغط للتصويت 🗳️</span>
                  </button>

                  <button
                    onClick={() => handleAnswerPoll('p3', 'سأكتفي بمتابعة الحلقات القادمة')}
                    className="w-full text-right p-4 rounded-xl bg-slate-900/80 border border-zinc-800 text-xs font-bold text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>🎧 سأكتفي بمتابعة الحلقات القادمة</span>
                    <span className="text-zinc-500 text-[9px]">اضغط للتصويت 🗳️</span>
                  </button>
                </div>
              </div>
            )}

            {/* Sharp vibrant yellow feedback footer label */}
            <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-between items-center bg-yellow-400/5 -mx-6 -mb-6 p-4">
              <span className="text-[#FFD700] text-xs font-black animate-pulse flex items-center gap-1">
                ⭐ أجب واحصل على 10 نقاط فورياً بالمحفظة!
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">Bawsala Connect v1.0</span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: DIRECT CLINICAL APPOINTMENT / LEAD BOOKING REGISTRATION (Adds to B2B leads live) */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f172a] max-w-md w-full rounded-3xl border border-cyan-500/35 overflow-hidden p-6 relative">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-emerald-400 to-cyan-500" />
            
            <h3 className="text-lg font-black text-white text-right mb-1 flex items-center gap-2">
              <span>📞 حجز جلسة استشارة نفسية مجانية</span>
              <span className="text-emerald-400 text-xs px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-900/40">خصم 20% للراعي</span>
            </h3>
            <p className="text-xs text-zinc-300 text-right mb-5 font-sans leading-relaxed">
              يرجى إدخال تفاصيل الاتصال للحصول على الجلسة الاستشارية المجانية في روضة رياحين الجنة (سيتم إرسالها فوراً للأنظمة).
            </p>

            {bookingSuccess ? (
              <div className="py-8 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-base font-extrabold text-white">تم تقديم طلب الحجز بنجاح!</h4>
                <p className="text-xs text-zinc-300">لقد كسبت +15 نقطة إضافية في رصيدك بالمنصة.</p>
              </div>
            ) : (
              <form onSubmit={bookingBooking => handleBookingSubmit(bookingBooking)} className="space-y-4 text-right">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-300 block">اسم الأم الكامل:</label>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="مثال: منال عبد الله الحربي"
                    className="w-full p-2.5 bg-slate-900/80 text-white text-xs rounded-xl border border-slate-700 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-300 block">رقم جوال الواتساب (للتواصل السريع):</label>
                  <input
                    type="tel"
                    required
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    placeholder="مثال: 0554117722"
                    className="w-full p-2.5 bg-slate-900/80 text-white text-xs rounded-xl border border-slate-700 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-left"
                    dir="ltr"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-300 block">عمر طفلك:</label>
                    <select
                      value={bookingAge}
                      onChange={(e) => setBookingAge(e.target.value)}
                      className="w-full p-2.5 bg-slate-900/80 text-white text-xs rounded-xl border border-slate-700 focus:outline-none cursor-pointer"
                    >
                      <option value="3">3 سنوات</option>
                      <option value="4">4 سنوات</option>
                      <option value="5">5 سنوات</option>
                      <option value="6">أكثر من 5 سنوات</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-300 block">الحالة السلوكية المرجوة:</label>
                    <input
                      type="text"
                      value={bookingNotes}
                      onChange={(e) => setBookingNotes(e.target.value)}
                      placeholder="مثال: فرط حركة، صدمة انفصال"
                      className="w-full p-2.5 bg-slate-900/80 text-white text-xs rounded-xl border border-slate-700 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-sans font-black hover:scale-105 active:scale-95 duration-200 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 border border-white/20 cursor-pointer"
                  >
                    إرسال الطلب وحجز الجلسة الكبرى
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    className="px-4 py-2 bg-slate-800 text-zinc-300 rounded-xl text-xs hover:bg-slate-750 font-bold"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL: SUBMIT CUSTOM EDUCATIONAL QUESTION (تساؤل 🤔) */}
      {showQuestionModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f172a] max-w-md w-full rounded-3xl border border-sky-500/35 overflow-hidden p-6 relative">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#00B4D8] to-[#00F5D4]" />
            
            <h3 className="text-lg font-black text-white text-right mb-1 flex items-center gap-2">
              <span>🤔 طرح تساؤل تربوي / سلوكي</span>
            </h3>
            <p className="text-xs text-zinc-300 text-right mb-5 font-sans leading-relaxed">
              اطرح تساؤلك بثقة تامة حول سلوك طفلك أو التحديات اليومية التي تواجهها، ليتلقى توجيهاً ومناقشة تفصيلية من قبل أخصائيينا الأكاديميين.
            </p>

            {questionSuccess ? (
              <div className="py-8 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-base font-extrabold text-white font-sans">تم إرسال تساؤلك بنجاح!</h4>
                <p className="text-xs text-zinc-300">أبدع صوتك في توجيه البث ومؤشرات الاهتمام اللحظي.</p>
              </div>
            ) : (
              <form onSubmit={handleQuestionSubmit} className="space-y-4 text-right">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#00F5D4] block">* تساؤلك السلوكي أو التربوي:</label>
                  <textarea
                    required
                    rows={3}
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    placeholder="مثال: طفلي يرفض اللعب التشاركي ويبكي عند اقتراب زملائه بالروضة، كيف يمكنني حثه ودمجه تربوياً؟"
                    className="w-full p-2.5 bg-slate-900/80 text-white text-xs rounded-xl border border-slate-700 focus:outline-none focus:ring-1 focus:ring-cyan-400 resize-none leading-relaxed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-300 block">اسم الأم أو اللقب (اختياري):</label>
                  <input
                    type="text"
                    value={questionMotherName}
                    onChange={(e) => setQuestionMotherName(e.target.value)}
                    placeholder="مثال: أم عبد الرحمن دلال"
                    className="w-full p-2.5 bg-slate-900/80 text-white text-xs rounded-xl border border-slate-700 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-300 block">رقم للتواصل للمتابعة (واتساب - اختياري):</label>
                  <input
                    type="tel"
                    value={questionPhone}
                    onChange={(e) => setQuestionPhone(e.target.value)}
                    placeholder="مثال: 0551122334"
                    className="w-full p-2.5 bg-slate-900/80 text-white text-xs rounded-xl border border-slate-700 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-left"
                    dir="ltr"
                  />
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-[#00F5D4] text-slate-950 font-sans font-black hover:scale-105 active:scale-95 duration-200 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/10 border border-white/20 cursor-pointer"
                  >
                    إرسال التساؤل المباشر 🚀
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowQuestionModal(false);
                      setQuestionText('');
                    }}
                    className="px-4 py-2 bg-slate-800 text-zinc-300 rounded-xl text-xs hover:bg-slate-750 font-bold"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            )}

            {/* List submitted questions in current session if they exist */}
            {submittedQuestions.length > 0 && !questionSuccess && (
              <div className="mt-5 pt-4 border-t border-zinc-805/85">
                <h4 className="text-xs font-extrabold text-cyan-300 mb-2 flex items-center gap-1.5">
                  <span>📝 تساؤلاتي المرسلة في هذه الجلسة</span>
                  <span className="text-[9px] bg-cyan-950 text-cyan-400 px-1.5 py-0.5 rounded leading-none">
                    {submittedQuestions.length}
                  </span>
                </h4>
                <div className="max-h-24 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                  {submittedQuestions.map((q) => (
                    <div key={q.id} className="p-2 rounded-lg bg-white/5 border border-zinc-800/60 leading-snug">
                       <p className="text-[10px] text-zinc-300 text-right font-sans">{q.text}</p>
                      <span className="text-[8px] text-zinc-500 font-mono mt-1 block text-left">{q.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Corporate B2B Partnership Packages Portal Modal */}
      <B2BPortalModal 
        isOpen={isB2BModalOpen}
        onClose={() => setIsB2BModalOpen(false)}
        onSendB2BLead={onAddB2BLead}
      />

      {/* Mini custom animation classes injected directly into markup for support */}
      <style>{`
        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(0.7);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(-20px) scale(1.1);
          }
          100% {
            transform: translateY(-250px) scale(0.9);
            opacity: 0;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-slow-spin {
          animation: slowSpin 25s linear infinite;
        }
        .animate-float-up {
          animation: floatUp 2.2s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
    </div>
  );
}
