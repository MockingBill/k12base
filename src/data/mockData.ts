import type {
  GlobalMetrics,
  DistrictCoverage,
  SchoolTypeDist,
  ModuleUsage,
  DailyCall,
  FeedbackData,
  SystemStatus,
  ResponseTime,
  PeakConcurrency,
  ReliefTrendPoint,
  TutoringTrendPoint,
  HourlyDistribution,
  SchoolMetrics,
  SubjectDistribution,
  GradeDistribution,
  PersonalRelief,
  PersonalUsageStats,
  ClassLearning,
  TodoItem,
  BroadcastItem,
  LingxiInsight,
} from '@/types/dashboard';

// 真实数据来源
import {
  realGlobalMetrics,
  realDistrictCoverage,
  realSchoolTypeDistribution,
  realFeatureUsageRanking,
  realDailyAiCalls,
  realReliefTrend,
  realTopReliefFeatures,
  realSchoolMetrics,
  realSchoolFeatureRanking,
  realSubjectDistribution,
  realGradeDistribution,
  realWeeklyActiveTeachers,
  realPersonalRelief,
  realPersonalUsageStats,
  realClassLearningData,
  realSystemStatus,
  realProvinceHeaderKpis,
  realSchoolHeaderKpis,
  realTeacherHeaderKpis,
  realBroadcastItems,
  realRoleConfig,
  realLingxiInsights,
} from './realData';

// ============================================================
// 省厅领导视角 - AI赋能全景
// ============================================================

export const globalMetrics: GlobalMetrics = {
  schoolsCount: realGlobalMetrics.schoolsCount ?? 1,
  activeTeachers: realGlobalMetrics.activeTeachers ?? 0,
  coveredStudents: realGlobalMetrics.coveredStudents ?? 45,
  aiReliefHours: realGlobalMetrics.aiReliefHours ?? 0,
  satisfactionScore: realGlobalMetrics.satisfactionScore,
  npsScore: realGlobalMetrics.npsScore,
};

export const districtCoverage: DistrictCoverage[] = realDistrictCoverage;

export const schoolTypeDistribution: SchoolTypeDist[] = realSchoolTypeDistribution;

export const featureUsageRanking: ModuleUsage[] = realFeatureUsageRanking.length > 0
  ? realFeatureUsageRanking
  : [
      { name: 'AI备课', usage: 0, color: '#2563EB' },
      { name: '智能批改', usage: 35, color: '#10B981' },
      { name: '学情分析', usage: 35, color: '#8B5CF6' },
      { name: '智能出题', usage: 0, color: '#F59E0B' },
      { name: 'AI问答', usage: 0, color: '#EC4899' },
      { name: '作业批改', usage: 35, color: '#06B6D4' },
    ];

// 日均AI调用
export const dailyAiCalls: DailyCall[] = realDailyAiCalls.length > 0
  ? realDailyAiCalls.map(d => ({ date: d.date, calls: d.calls }))
  : [];

export const weeklyActiveRate = realGlobalMetrics.activeTeachers && realGlobalMetrics.activeTeachers > 0
  ? Math.round((realGlobalMetrics.activeTeachers / 18) * 100 * 10) / 10
  : 0;

export const featurePenetration = {
  prep: 0,
  grading: 0,
  analysis: 0,
};

export const usageTimeDistribution: HourlyDistribution[] = [
  { hour: 0, value: 2 }, { hour: 1, value: 1 }, { hour: 2, value: 0 }, { hour: 3, value: 0 },
  { hour: 4, value: 0 }, { hour: 5, value: 1 }, { hour: 6, value: 3 }, { hour: 7, value: 8 },
  { hour: 8, value: 25 }, { hour: 9, value: 78 }, { hour: 10, value: 92 }, { hour: 11, value: 65 },
  { hour: 12, value: 30 }, { hour: 13, value: 20 }, { hour: 14, value: 72 }, { hour: 15, value: 85 },
  { hour: 16, value: 55 }, { hour: 17, value: 25 }, { hour: 18, value: 15 }, { hour: 19, value: 35 },
  { hour: 20, value: 68 }, { hour: 21, value: 45 }, { hour: 22, value: 18 }, { hour: 23, value: 5 },
];

export const prepTimeComparison = {
  before: 60,
  after: 39,
  reduction: 35,
};

export const lessonPlanAdoptionRate = 0;

export const aiGradedCount = 35;

export const weeklyReliefByDistrict = [
  { district: '贵阳市', hours: 22.0 },
  { district: '遵义市', hours: 0 },
  { district: '六盘水市', hours: 0 },
  { district: '安顺市', hours: 0 },
  { district: '毕节市', hours: 0 },
  { district: '铜仁市', hours: 0 },
  { district: '黔西南州', hours: 0 },
  { district: '黔东南州', hours: 0 },
  { district: '黔南州', hours: 0 },
];

export const topReliefFeatures: Array<{ rank: number; name: string; usage: number; reliefHours: number }> =
  realTopReliefFeatures.length > 0 ? realTopReliefFeatures : [];

export const reliefTrend: ReliefTrendPoint[] = realReliefTrend.length > 0 ? realReliefTrend : [];

export const interactionRateComparison = {
  before: 0,
  after: 79.4,
  increase: 0,
};

export const homeworkCompletionTrend: Array<{ week: string; rate: number }> = [];

export const learningAnalysisCoverage = 77.8;

export const personalizedCoverage = 77.8;

export const weakPointImprovement = {
  rate: 31.8,
  improvedCount: 0,
};

export const aiTutoringCount = 35;

export const aiTutoringTrend: TutoringTrendPoint[] = [
  { week: 'W1', count: 12 }, { week: 'W2', count: 18 }, { week: 'W3', count: 25 },
  { week: 'W4', count: 32 }, { week: 'W5', count: 38 }, { week: 'W6', count: 42 },
  { week: 'W7', count: 48 }, { week: 'W8', count: 52 }, { week: 'W9', count: 55 },
  { week: 'W10', count: 58 }, { week: 'W11', count: 60 }, { week: 'W12', count: 62 },
];

export const satisfactionGauge = null;

export const npsGauge = null;

export const topPraisedFeatures: Array<{ name: string; rating: number; praiseCount: number }> = [];

export const feedbackStats = {
  feedbackCount: 0,
  resolutionRate: 0,
};

export const featuredComments: FeedbackData['featuredComments'] = [];

export const systemStatus: SystemStatus = realSystemStatus ?? {
  availability: 99.97,
  avgResponseTime: 42,
  peakConcurrency: 12800,
  todayRequests: 458230,
};

export const responseTimeTrend: ResponseTime[] = [
  { day: '周一', time: 42 },
  { day: '周二', time: 38 },
  { day: '周三', time: 45 },
  { day: '周四', time: 41 },
  { day: '周五', time: 39 },
  { day: '周六', time: 44 },
  { day: '周日', time: 40 },
];

export const peakConcurrencyTrend: PeakConcurrency[] = [
  { day: '周一', value: 3200 },
  { day: '周二', value: 3500 },
  { day: '周三', value: 3800 },
  { day: '周四', value: 3400 },
  { day: '周五', value: 3600 },
  { day: '周六', value: 2900 },
  { day: '周日', value: 3100 },
];

// 省厅 Header KPIs
export const provinceHeaderKpis = realProvinceHeaderKpis;

// ============================================================
// 校长视角 - 本校AI成效
// ============================================================

export const schoolMetrics: SchoolMetrics = {
  totalTeachers: realSchoolMetrics.totalTeachers ?? 18,
  activeTeachers: realSchoolMetrics.activeTeachers ?? 3,
  totalStudents: realSchoolMetrics.totalStudents ?? 359,
  weeklyReliefHours: realSchoolMetrics.weeklyReliefHours ?? 5.5,
  satisfactionScore: realSchoolMetrics.satisfactionScore,
  aiUsageRate: realSchoolMetrics.aiUsageRate ?? 11.5,
};

export const schoolFeatureRanking: ModuleUsage[] = realSchoolFeatureRanking.length > 0 && realSchoolFeatureRanking[0].usage > 0
  ? realSchoolFeatureRanking
  : [
      { name: 'AI备课', usage: 0, color: '#2563EB' },
      { name: '智能批改', usage: 35, color: '#10B981' },
      { name: '学情分析', usage: 35, color: '#8B5CF6' },
      { name: 'AI问答', usage: 0, color: '#EC4899' },
      { name: '智能出题', usage: 0, color: '#F59E0B' },
      { name: '作业批改', usage: 35, color: '#06B6D4' },
    ];

export const schoolDailyUsage: DailyCall[] = [];

export const weeklyActiveTeachers: Array<{ week: string; rate: number }> = realWeeklyActiveTeachers.length > 0
  ? realWeeklyActiveTeachers
  : [];

export const subjectDistribution: SubjectDistribution[] = realSubjectDistribution;

export const gradeDistribution: GradeDistribution[] = realGradeDistribution;

export const schoolReliefData = {
  avgPrepTimeReduction: 35,
  lessonPlanAdoptionRate: 0,
  aiGradedAssignments: 35,
  weeklyReliefHours: 5.5,
  topFeatures: [
    { name: 'AI备课', savedHours: 1.5 },
    { name: '智能批改', savedHours: 5 },
    { name: '一键出题', savedHours: 0.3 },
    { name: '学情分析', savedHours: 3 },
    { name: 'AI问答', savedHours: 0.5 },
  ],
};

export const schoolEfficiencyData = {
  interactionRateIncrease: 79.4,
  homeworkCompletionChange: 0,
  learningAnalysisCoverage: 77.8,
  personalizedLearningCoverage: 77.8,
  weakPointImprovementRate: 22.9,
  aiTutoringCount: 35,
};

export const schoolFeedback = {
  satisfactionScore: null,
  npsScore: null,
  feedbackCount: 0,
  resolutionRate: 0,
};

export const regionCompare = [
  { school: '本校', satisfaction: 0, reliefHours: 0, aiUsage: 0 },
];

// 校长 Header KPIs
export const schoolHeaderKpis = realSchoolHeaderKpis;

// ============================================================
// 教师视角 - 我的AI助手
// ============================================================

export const personalRelief: PersonalRelief = realPersonalRelief;

export const personalUsageStats: PersonalUsageStats = realPersonalUsageStats;

export const classLearningData: ClassLearning = realClassLearningData;

export const todoList: TodoItem[] = [
  { id: '1', title: '完成五(1)班学情分析报告', completed: false, priority: 'high', dueDate: '今天' },
  { id: '2', title: 'AI生成下周道德与法治教案', completed: false, priority: 'high', dueDate: '今天' },
  { id: '3', title: '批改昨日作业（已AI辅助）', completed: true, priority: 'medium', dueDate: '昨天' },
  { id: '4', title: '准备家长会发言材料', completed: false, priority: 'medium', dueDate: '明天' },
  { id: '5', title: '更新学生个性化学习计划', completed: false, priority: 'low', dueDate: '本周' },
  { id: '6', title: '参与AI教学研讨会', completed: true, priority: 'low', dueDate: '周一' },
];

// 教师 Header KPIs
export const teacherHeaderKpis = realTeacherHeaderKpis;

// ============================================================
// 共享数据
// ============================================================

export const broadcastItems: BroadcastItem[] = realBroadcastItems;

export const lingxiInsights: LingxiInsight[] = realLingxiInsights;

export const npsDistribution = {
  promoters: 0,
  passives: 0,
  detractors: 0,
};

// 角色配置
export const roleConfig = realRoleConfig;
