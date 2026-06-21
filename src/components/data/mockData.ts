import { EpisodeData } from '../../types';

export const mockEpisodes: EpisodeData[] = [
  {
    id: 'arslan-story',
    title: 'قصة أرسلان ’ تصويب السلوك و تحويل الخوف الى انتماء الحلقة الخامسة',
    airDate: '1 يونيو 2026',
    duration: '1:49 دقيقة',
    campaignGoal: 'ترسيخ "روضة رياحين الجنة" كبيئة أمن رعاية وحضانة',
    sponsorInfo: 'روضة رياحين الجنة',
    description: '',
    kpis: {
      totalListens: 4250,
      retentionRate: 85,
      consultationRequests: 32,
      changeListens: 18.4,
      changeRetention: 5.2,
      changeConsultations: 12,
      relisteningRate: 35,
      changeRelistening: 14.5,
      relisteningDetail: "تركزت الإعادات في مقطع الأخصائية النفسية؛ مما يدل على اهتمام الأولياء بالجانب العلمي والعلاج النفسي السلوكي",
      skipRate: 8,
      changeSkip: -4.2
    },
    heatmap: [
      { minute: 0, timeStr: '00:00', engagement: 45, sentimentType: 'تساؤل' },
      { minute: 1, timeStr: '01:00', engagement: 52, sentimentType: 'تساؤل' },
      { minute: 2, timeStr: '02:00', engagement: 58, sentimentType: 'تأثرت' },
      { minute: 3, timeStr: '03:00', engagement: 65, sentimentType: 'تأثرت' },
      { minute: 4, timeStr: '04:00', engagement: 62, sentimentType: 'أمان' },
      { minute: 5, timeStr: '05:00', engagement: 70, sentimentType: 'تساؤل' },
      { minute: 6, timeStr: '06:00', engagement: 68, sentimentType: 'تأثرت' },
      { minute: 7, timeStr: '07:00', engagement: 74, sentimentType: 'تأثرت' },
      { minute: 8, timeStr: '08:00', engagement: 83, sentimentType: 'أمان' },
      { 
        minute: 9, 
        timeStr: '09:00', 
        engagement: 96, 
        sentimentType: 'أمان',
        isPeak: true,
        peakDescription: 'حديث الأخصائية النفسية حول الأمان العاطفي للطفل أدى لقفزة تفاعل وزيادة الضغط على زر "🩵 أمان"'
      },
      { minute: 10, timeStr: '10:00', engagement: 88, sentimentType: 'أمان' },
      { minute: 11, timeStr: '11:00', engagement: 81, sentimentType: 'تساؤل' },
      { minute: 12, timeStr: '12:00', engagement: 79, sentimentType: 'تأثرت' },
      { minute: 13, timeStr: '13:00', engagement: 75, sentimentType: 'أمان' },
      { minute: 14, timeStr: '14:00', engagement: 72, sentimentType: 'تأثرت' },
      { minute: 15, timeStr: '15:20', engagement: 78, sentimentType: 'أمان' }
    ],
    pollResults: [
      {
        option: '💗 طمأنينة وأمل',
        percentage: 55,
        classificationHexColor: '#10B981', // green / emerald matching safety
        description: 'يشير إلى وصول رسالة الدعم النفسي بنجاح وتأسيس صلة عاطفية وثيقة.'
      },
      {
        option: '💡 بالتأكيد، هذا ما أبحث عنه لطفلي',
        percentage: 30,
        classificationHexColor: '#34D399', // bright emerald green
        description: 'يعكس الرغبة المباشرة في التسجيل بالروضة بفضل حضور الأخصائية.'
      },
      {
        option: '💡 أحياناً، وأحتاج لتوجيه',
        percentage: 10,
        classificationHexColor: '#FBBF24', // golden yellow
        description: 'يعبر عن حاجة قوية للاستشارة والتوجيه التخصصي.'
      },
      {
        option: '🌐 أريد معرفة المزيد أولاً',
        percentage: 5,
        classificationHexColor: '#94A3B8', // slate gray
        description: 'اهتمام أولي ولكن يتطلب لمسات إضافية وبراهين للخدمة.'
      }
    ],
    leads: [
      {
        id: 'L-101',
        motherName: 'أم مروان الماجري',
        phoneNumber: '0554123984',
        date: '2026-06-05',
        status: 'جاهز للتسجيل',
        childAge: 4,
        notes: 'مستمعة متفاعلة جداً. سألت عن تخصص الأخصائية ومواعيد الحصص وتريد تسجيل طفلها.'
      },
      {
        id: 'L-102',
        motherName: 'سارة عبد الرحمن',
        phoneNumber: '0562985141',
        date: '2026-06-05',
        status: 'جاهز للتسجيل',
        childAge: 5,
        notes: 'تأثرت بحديث الأخصائية النفسية عن فرط الحركة وتريد حجز موعد تقييم عاجل.'
      },
      {
        id: 'L-103',
        motherName: 'منى آل ياسين',
        phoneNumber: '0501147822',
        date: '2026-06-04',
        status: 'جاهز للتسجيل',
        childAge: 3,
        notes: 'ترغب في تسجيل طفلين بالروضة، واشترطت متابعة دورية من الأخصائية للنمو السلوكي.'
      },
      {
        id: 'L-104',
        motherName: 'ليلى الحربي',
        phoneNumber: '0549922114',
        date: '2026-06-04',
        status: 'جاهز للتسجيل',
        childAge: 4,
        notes: 'مهتمة بالدعم النفسي الذي تم ذكره في قصة أرسلان. مستعدة للتسجيل الفوري.'
      },
      {
        id: 'L-105',
        motherName: 'فاطمة الشمراني',
        phoneNumber: '0537711448',
        date: '2026-06-04',
        status: 'جاهز للتسجيل',
        childAge: 5,
        notes: 'أكدت أنها تبحث عن روضة تراعي الفروق الفردية والدعم النفسي. جاهزة للتسجيل.'
      },
      {
        id: 'L-106',
        motherName: 'هند الدوسري',
        phoneNumber: '0564488331',
        date: '2026-06-03',
        status: 'جاهز للتسجيل',
        childAge: 4,
        notes: 'استمعت للحلقة وطلبت موعد مباشرة عبر واتساب الروضة. الرد الأوتوماتيكي حولها للدعم.'
      },
      {
        id: 'L-107',
        motherName: 'أم أمير الخالدي',
        phoneNumber: '0508822551',
        date: '2026-06-03',
        status: 'جاهز للتسجيل',
        childAge: 3,
        notes: 'تبحث عن روضة توفر رعاية نفسية متكاملة وتحتضن الطفل عاطفياً. جاهزة للتثبيت.'
      },
      {
        id: 'L-108',
        motherName: 'جميلة عيسى',
        phoneNumber: '0559988221',
        date: '2026-06-03',
        status: 'جاهز للتسجيل',
        childAge: 4,
        notes: 'تكرر لديها الخوف عند النوم كحالة طفلها. أعجبتها التوصيات النفسية بالقصة.'
      },
      {
        id: 'L-109',
        motherName: 'أمل العتيبي',
        phoneNumber: '0533322119',
        date: '2026-06-02',
        status: 'جاهز للتسجيل',
        childAge: 5,
        notes: 'تريد التسجيل شرط الحصول على الجلسة الاستشارية المجانية الأولى للأخصائية.'
      },
      {
        id: 'L-110',
        motherName: 'أم سليم الجابري',
        phoneNumber: '0544411124',
        date: '2026-06-02',
        status: 'جاهز للتسجيل',
        childAge: 3,
        notes: 'الطفل خجول جداً والأم اقتنعت أن روضة رياحين الجنة ستوفر له بيئة آمنة.'
      },
      {
        id: 'L-111',
        motherName: 'سلوى المطيري',
        phoneNumber: '0566611442',
        date: '2026-06-02',
        status: 'جاهز للتسجيل',
        childAge: 4,
        notes: 'مهتمة جداً ببيئة الأمان وبسيكولوجية التحفيز المذكورة في البودكاست.'
      },
      {
        id: 'L-112',
        motherName: 'أم تيم البقمي',
        phoneNumber: '0555544412',
        date: '2026-06-01',
        status: 'جاهز للتسجيل',
        childAge: 4,
        notes: 'مستمعة تواصلت فور انتهاء الحلقة وطلبت الحجز لترم الخريف القادم.'
      }
    ],
    analysis: [
      {
        option: '💗 طمأنينة وأمل',
        classification: 'ارتباط عاطفي عالي (High Emotional Connection)',
        marketingMeaning: 'المستمعة لديها مخاوف كامنة بشأن أطفالها، والروضة نجحت في تقديم نفسها كـ "منقذ" ومكان آمن يزيل تلك المخاوف تماماً.',
        emotionalScore: 'high'
      },
      {
        option: '💡 أحياناً ، وأحتاج لتوجيه',
        classification: 'إدراك عالٍ للقيمة (Value Validation)',
        marketingMeaning: 'الأولياء يفتقدون للرعاية النفسية المتخصصة في الروضات الأخرى، ويعتبرون وجود الأخصائية النفسية ميزة تنافسية كبرى تستحق الدفع من أجلها (USP).',
        emotionalScore: 'medium'
      },
      {
        option: '🌐 أريد معرفة المزيد أولاً',
        classification: 'اهتمام حذر (Cautious Interest)',
        marketingMeaning: 'الأم مهتمة بالرسالة لكنها عقلانية وتحتاج لإثباتات تجريبية كصور للمرافق والمنهج والأسعار لتأكيد رغبتها.',
        emotionalScore: 'cautious'
      }
    ],
    advice: {
      insightText: 'بناءً على تفاعل الأولياء مع بودكاست قصة (أرسلان)، تبيّن أن هناك مؤشر إعادة استماع قياسي بلغ 35% تركّز بأكمله في مقطع حديث الأخصائية النفسية؛ مما يعكس بوضوح بالبراهين الرقمية تعطش واهتمام أولياء الأمور الشديد بالجانب العلمي الرصين والاستشاري والعلاج النفسي السلوكي المتقدم لطفلهم.',
      recommendations: [
        'قوموا بالاتصال الفوري بالأمهات الـ 12 اللواتي طلبن جلسة تقييم لتثبيت تسجيلهن.',
        'نوصي باستثمار مؤشر إعادة الاستماع البالغ 35% لتركيز الدعاية القادمة على المزايا التربوية الموثقة علمياً للأخصائية النفسية كبديل لنمط الرعاية التقليدية.',
        'في الحلقة الكاملة القادمة، نوصي الصحفية بتوجيه أسئلة ممتدة ومفصلة للأخصائية النفسية حول \'كيفية التعامل مع فرط الحركة والتشتت\' لأن البيانات تؤكد جاذبيتها الكاسحة للأمهات.'
      ]
    },
    leadGrowthTrend: [
      { day: 'السبت', date: '05-30', cumulativeLeads: 10, dailyNewLeads: 2 },
      { day: 'الأحد', date: '05-31', cumulativeLeads: 14, dailyNewLeads: 4 },
      { day: 'الإثنين', date: '06-01', cumulativeLeads: 20, dailyNewLeads: 6 },
      { day: 'الثلاثاء', date: '06-02', cumulativeLeads: 25, dailyNewLeads: 5 },
      { day: 'الأربعاء', date: '06-03', cumulativeLeads: 28, dailyNewLeads: 3 },
      { day: 'الخميس', date: '06-04', cumulativeLeads: 30, dailyNewLeads: 2 },
      { day: 'الجمعة', date: '06-05', cumulativeLeads: 32, dailyNewLeads: 2 }
    ]
  },
  {
    id: 'darkness-fear-story',
    title: 'عنوان الحلقة: ما وراء الجدران الملونة: الهوية المهنية وتحديات البيئة في رياحين الجنة',
    airDate: '15 يونيو 2026',
    duration: '12:45 دقيقة',
    campaignGoal: 'إبراز الطاقم كخبراء ميدانيين وبناء الروضة كخط دفاع أول للصحة النفسية',
    sponsorInfo: 'الجهة الراعية : روضة رياحين الجنة',
    description: 'استكشاف شخصية الروضة كـ "خط دفاع أول" للصحة النفسية والسلوكية للطفل في المنطقة؛ حيث تواجه يومياً حالات واقعية صعبة (تشتت الانتباه بسبب الشاشات، صدمات الانفصال، واختلاف الطباع البيئية للأولياء)، وكيف تصنع الروضة بيئتها الخاصة الموازنة للطفل.',
    kpis: {
      totalListens: 3100,
      retentionRate: 79,
      consultationRequests: 18,
      changeListens: -5.0,
      changeRetention: -2.1,
      changeConsultations: 5,
      relisteningRate: 28,
      changeRelistening: 8.2,
      relisteningDetail: "تركزت الإعادات في فقرة كيفية مواجهة تشتت الشاشات وصنع البيئات السلوكية الموازنة",
      skipRate: 12,
      changeSkip: 1.5
    },
    heatmap: [
      { minute: 0, timeStr: '00:00', engagement: 40, sentimentType: 'تساؤل' },
      { minute: 2, timeStr: '02:00', engagement: 46, sentimentType: 'تساؤل' },
      { minute: 4, timeStr: '04:00', engagement: 55, sentimentType: 'تأثرت' },
      { minute: 6, timeStr: '06:00', engagement: 78, sentimentType: 'تأثرت', isPeak: true, peakDescription: 'حديث المعلمة القديرة كخبير ميداني عن مواجهة تشتت الانتباه بسبب الشاشات وبناء بيئة موازنة للطفل يزيد تفاعل "تأثرت" و"أمان" بشكل كبير' },
      { minute: 8, timeStr: '08:00', engagement: 70, sentimentType: 'أمان' },
      { minute: 10, timeStr: '10:00', engagement: 65, sentimentType: 'تساؤل' },
      { minute: 12, timeStr: '12:45', engagement: 68, sentimentType: 'أمان' }
    ],
    pollResults: [
      {
        option: '💗 طمأنينة وأمل',
        percentage: 60,
        classificationHexColor: '#10B981',
        description: 'غالبية المستمعين شعروا بالقرب والدعم بفضل أسلوب تبسيط المخاوف وإبراز كفاءة المعلمات.'
      },
      {
        option: '💡 بالتأكيد، هذا ما أبحث عنه لطفلي',
        percentage: 15,
        classificationHexColor: '#34D399',
        description: 'شريحة ترغب في نقل أبنائها لبيئة داعمة وموازنة بإشراف خبراء معتمدين.'
      },
      {
        option: '💡 أحياناً، وأحتاج لتوجيه',
        percentage: 20,
        classificationHexColor: '#FBBF24',
        description: 'طلبات مرتفعة لاستشارات عاجلة حول تشتت الانتباه وصدمات انفصال الأطفال.'
      },
      {
        option: '🌐 أريد معرفة المزيد أولاً',
        percentage: 5,
        classificationHexColor: '#94A3B8',
        description: 'اهتمام مستقر يبحث عن مناهج وورش عمل الروضة العملية.'
      }
    ],
    leads: [
      {
        id: 'L-201',
        motherName: 'أم خالد البارقي',
        phoneNumber: '0567711221',
        date: '2026-06-15',
        status: 'جاري المتابعة',
        childAge: 3,
        notes: 'الطفل يعاني من تشتت انتباه شديد بسبب الشاشات وصدمة انفصال عند الدخول للروضة. مقتنعة بالطاقم كخبراء ميدانيين.'
      },
      {
        id: 'L-202',
        motherName: 'عبير السديري',
        phoneNumber: '0541177229',
        date: '2026-06-15',
        status: 'جاري المتابعة',
        childAge: 5,
        notes: 'أبدت إعجابها الكبير بتقرير الهوية المهنية للروضة وتطلب زيارة الروضة لاستشارة الطاقم الخبير.'
      },
      {
        id: 'L-203',
        motherName: 'نورة الهذلي',
        phoneNumber: '0552233990',
        date: '2026-06-14',
        status: 'تم الاتصال',
        childAge: 4,
        notes: 'اتصلنا بها وترتب زيارة لمناقشة تحديات البيئة والطفل مفرط الحركة وصدمات الانفصال.'
      }
    ],
    analysis: [
      {
        option: '💗 طمأنينة وأمل',
        classification: 'ارتباط وجداني متزن',
        marketingMeaning: 'المستمعات تفاعلن بقوة مع دور الروضة كخط دفاع أول لحل مشكلات تشتت الانتباه بسبب الشاشات وصدمات الانفصال.',
        emotionalScore: 'high'
      },
      {
        option: '💡 أحياناً ، وأحتاج لتوجيه',
        classification: 'طلب توجيه مبرر للعلامة التجارية',
        marketingMeaning: 'الأولياء تأثروا بإبراز طاقم الروضة كخبراء ميدانيين حقيقيين يواجهون تحديات الطباع البيئية الصعبة للأهالي ويضعون خطط موازنة.',
        emotionalScore: 'medium'
      },
      {
        option: '🌐 أريد معرفة المزيد أولاً',
        classification: 'فضول موضوعي للشركة',
        marketingMeaning: 'اهتمام متزايد بطلب برشور تعريفي حول استراتيجيات الروضة لمواجهة الشاشات وصدمات الانفصال بنجاح.',
        emotionalScore: 'cautious'
      }
    ],
    advice: {
      insightText: 'دلت المؤشرات على تفاعل هائل (79%) مع هوية الروضة المهنية؛ حيث برز الطاقم كخبراء ميدانيين يواجهون تحديات البيئة وتشتت الانتباه من الشاشات, صانعين بيئة موازنة ومثبتين أن الروضة هي خط الدفاع الأول.',
      recommendations: [
        'قوموا فوراً بمتابعة الأمهات اللواتي أبدين اهتماماً بخبراء الروضة الميدانيين لتثبيت مواعيد الزيارات الاستشارية.',
        'نوصي بنشر كتيب إلكتروني من إعداد معلمات الروضة تحت عنوان "كيف تصنع روضتنا بيئة موازنة لطفلك لمقاومة تشتت الشاشات وصدمات الانفصال" لتعزيز قيمة الطاقم كخبراء.'
      ]
    },
    leadGrowthTrend: [
      { day: 'السبت', date: '06-10', cumulativeLeads: 4, dailyNewLeads: 1 },
      { day: 'الأحد', date: '06-11', cumulativeLeads: 6, dailyNewLeads: 2 },
      { day: 'الإثنين', date: '06-12', cumulativeLeads: 10, dailyNewLeads: 4 },
      { day: 'الثلاثاء', date: '06-13', cumulativeLeads: 13, dailyNewLeads: 3 },
      { day: 'الأربعاء', date: '06-14', cumulativeLeads: 15, dailyNewLeads: 2 },
      { day: 'الخميس', date: '06-15', cumulativeLeads: 17, dailyNewLeads: 2 },
      { day: 'الجمعة', date: '06-16', cumulativeLeads: 18, dailyNewLeads: 1 }
    ]
  }
];
