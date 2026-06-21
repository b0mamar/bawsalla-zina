export interface KPIStats {
  totalListens: number;
  retentionRate: number;
  consultationRequests: number;
  changeListens: number; // e.g. +12%
  changeRetention: number; // e.g. +5%
  changeConsultations: number; // e.g. +8
  relisteningRate?: number; // e.g. 35
  changeRelistening?: number; // e.g. 14.2
  relisteningDetail?: string; // Description text indicating where it concentrated and its parent psychology insight.
  skipRate?: number; // e.g. 8
  changeSkip?: number; // e.g. -3.1
}

export interface HeatmapPoint {
  minute: number;
  timeStr: string;
  engagement: number; // 0 to 100
  sentimentType: 'أمان' | 'تأثرت' | 'تساؤل';
  isPeak?: boolean;
  peakDescription?: string;
}

export interface SentimentPollData {
  option: string;
  percentage: number;
  classificationHexColor: string; // Tailwind background or hex
  description: string;
}

export interface Lead {
  id: string;
  motherName: string;
  phoneNumber: string;
  date: string;
  status: 'جاهز للتسجيل' | 'تم الاتصال' | 'لا يرد' | 'جاري المتابعة';
  notes: string;
  childAge?: number;
}

export interface ResponseAnalysis {
  option: string;
  classification: string;
  marketingMeaning: string;
  emotionalScore: 'high' | 'medium' | 'cautious';
}

export interface AIAdvice {
  insightText: string;
  recommendations: string[];
}

export interface LeadGrowthPoint {
  day: string; // e.g. 'السبت', 'الأحد'
  date: string; // e.g. '05-30'
  cumulativeLeads: number; // Cumulative total up to this day
  dailyNewLeads: number; // New leads on this day
}

export interface EpisodeData {
  id: string;
  title: string;
  airDate: string;
  duration: string;
  kpis: KPIStats;
  heatmap: HeatmapPoint[];
  pollResults: SentimentPollData[];
  leads: Lead[];
  analysis: ResponseAnalysis[];
  advice: AIAdvice;
  description?: string;
  sponsorInfo?: string;
  campaignGoal?: string;
  leadGrowthTrend?: LeadGrowthPoint[];
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'record' | 'lead' | 'info';
  isNew: boolean;
}

