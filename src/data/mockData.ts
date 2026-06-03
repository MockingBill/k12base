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

// ============================================================
// 省厅领导视角 - AI赋能全景
// ============================================================

export const globalMetrics: GlobalMetrics = {
  schoolsCount: 2847,
  activeTeachers: 186000,
  coveredStudents: 4860000,
  aiReliefHours: 1285000,
  satisfactionScore: 94.2,
  npsScore: 72,
};

export const districtCoverage: DistrictCoverage[] = [
  { name: '贵阳市', schools: 1, teachers: 0, students: 0, coverage: 1 },
  { name: '遵义市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '六盘水市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '安顺市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '毕节市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '铜仁市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '黔西南州', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '黔东南州', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '黔南州', schools: 0, teachers: 0, students: 0, coverage: 0 },
];

export const schoolTypeDistribution: SchoolTypeDist[] = [
  { type: '小学', count: 1286, percentage: 45.2 },
  { type: '初中', count: 797, percentage: 28.0 },
  { type: '高中', count: 512, percentage: 18.0 },
  { type: '其他', count: 252, percentage: 8.8 },
];

export const featureUsageRanking: ModuleUsage[] = [
  { name: 'AI备课', usage: 92.5, color: '#2563EB' },
  { name: '智能批改', usage: 87.3, color: '#10B981' },
  { name: '学情分析', usage: 76.8, color: '#8B5CF6' },
  { name: '智能出题', usage: 71.2, color: '#F59E0B' },
  { name: 'AI问答', usage: 68.5, color: '#EC4899' },
  { name: '作业批改', usage: 65.4, color: '#06B6D4' },
];

export const dailyAiCalls: DailyCall[] = [
  { date: '1日', calls: 12500 },
  { date: '2日', calls: 11800 },
  { date: '3日', calls: 13200 },
  { date: '4日', calls: 14100 },
  { date: '5日', calls: 13800 },
  { date: '6日', calls: 14800 },
  { date: '7日', calls: 15200 },
  { date: '8日', calls: 14600 },
  { date: '9日', calls: 15800 },
  { date: '10日', calls: 16200 },
  { date: '11日', calls: 15500 },
  { date: '12日', calls: 16800 },
  { date: '13日', calls: 17200 },
  { date: '14日', calls: 16500 },
  { date: '15日', calls: 17800 },
  { date: '16日', calls: 18200 },
  { date: '17日', calls: 17500 },
  { date: '18日', calls: 18800 },
  { date: '19日', calls: 19200 },
  { date: '20日', calls: 18500 },
  { date: '21日', calls: 19800 },
  { date: '22日', calls: 20200 },
  { date: '23日', calls: 19500 },
  { date: '24日', calls: 20800 },
  { date: '25日', calls: 21200 },
  { date: '26日', calls: 20500 },
  { date: '27日', calls: 21800 },
  { date: '28日', calls: 22200 },
  { date: '29日', calls: 22800 },
  { date: '30日', calls: 23500 },
];

export const weeklyActiveRate = 78.5;

export const featurePenetration = {
  prep: 85,
  grading: 72,
  analysis: 68,
};

export const usageTimeDistribution: HourlyDistribution[] = [
  { hour: 0, value: 5 }, { hour: 1, value: 2 }, { hour: 2, value: 1 },
  { hour: 3, value: 1 }, { hour: 4, value: 2 }, { hour: 5, value: 8 },
  { hour: 6, value: 15 }, { hour: 7, value: 35 }, { hour: 8, value: 68 },
  { hour: 9, value: 82 }, { hour: 10, value: 75 }, { hour: 11, value: 60 },
  { hour: 12, value: 45 }, { hour: 13, value: 55 }, { hour: 14, value: 78 },
  { hour: 15, value: 85 }, { hour: 16, value: 72 }, { hour: 17, value: 50 },
  { hour: 18, value: 35 }, { hour: 19, value: 42 }, { hour: 20, value: 58 },
  { hour: 21, value: 48 }, { hour: 22, value: 25 }, { hour: 23, value: 12 },
];

export const prepTimeComparison = {
  before: 65,
  after: 35,
  reduction: 35,
};

export const lessonPlanAdoptionRate = 91.2;

export const aiGradedCount = 865000;

export const weeklyReliefByDistrict = [
  { district: '贵阳市', hours: 186500 },
  { district: '遵义市', hours: 168200 },
  { district: '六盘水市', hours: 78500 },
  { district: '安顺市', hours: 69200 },
  { district: '毕节市', hours: 128600 },
  { district: '铜仁市', hours: 95600 },
  { district: '黔西南州', hours: 78500 },
  { district: '黔东南州', hours: 102400 },
  { district: '黔南州', hours: 98500 },
];

export const topReliefFeatures = [
  { rank: 1, name: 'AI备课', usage: 92.5, reliefHours: 4.2 },
  { rank: 2, name: '智能批改', usage: 87.3, reliefHours: 3.8 },
  { rank: 3, name: '一键出题', usage: 71.2, reliefHours: 2.1 },
  { rank: 4, name: '学情分析', usage: 76.8, reliefHours: 1.5 },
  { rank: 5, name: 'AI问答', usage: 68.5, reliefHours: 1.2 },
];

export const reliefTrend: ReliefTrendPoint[] = [
  { week: '第1周', hours: 10.5 },
  { week: '第2周', hours: 10.8 },
  { week: '第3周', hours: 11.2 },
  { week: '第4周', hours: 11.5 },
  { week: '第5周', hours: 11.8 },
  { week: '第6周', hours: 12.2 },
  { week: '第7周', hours: 12.5 },
  { week: '第8周', hours: 12.8 },
  { week: '第9周', hours: 13.1 },
  { week: '第10周', hours: 13.4 },
  { week: '第11周', hours: 13.8 },
  { week: '第12周', hours: 14.2 },
];

export const interactionRateComparison = {
  before: 62,
  after: 80.5,
  increase: 28,
};

export const homeworkCompletionTrend = [
  { week: '第1周', rate: 82 },
  { week: '第2周', rate: 83 },
  { week: '第3周', rate: 84 },
  { week: '第4周', rate: 85 },
  { week: '第5周', rate: 85 },
  { week: '第6周', rate: 86 },
  { week: '第7周', rate: 87 },
  { week: '第8周', rate: 88 },
  { week: '第9周', rate: 88 },
  { week: '第10周', rate: 89 },
  { week: '第11周', rate: 89 },
  { week: '第12周', rate: 90 },
];

export const learningAnalysisCoverage = 94.2;

export const personalizedCoverage = 87.6;

export const weakPointImprovement = {
  rate: 76.8,
  improvedCount: 1245,
};

export const aiTutoringCount = 285600;

export const aiTutoringTrend: TutoringTrendPoint[] = [
  { week: '第1周', count: 18500 },
  { week: '第2周', count: 19800 },
  { week: '第3周', count: 21200 },
  { week: '第4周', count: 22500 },
  { week: '第5周', count: 23800 },
  { week: '第6周', count: 24200 },
  { week: '第7周', count: 25600 },
  { week: '第8周', count: 26200 },
  { week: '第9周', count: 26800 },
  { week: '第10周', count: 27200 },
  { week: '第11周', count: 27800 },
  { week: '第12周', count: 28560 },
];

export const satisfactionGauge = 94.2;

export const npsGauge = 72;

export const topPraisedFeatures = [
  { name: 'AI备课', rating: 4.8, praiseCount: 892 },
  { name: '智能批改', rating: 4.7, praiseCount: 856 },
  { name: '学情分析', rating: 4.6, praiseCount: 743 },
  { name: 'AI问答', rating: 4.5, praiseCount: 698 },
  { name: '智能出题', rating: 4.4, praiseCount: 612 },
];

export const feedbackStats = {
  feedbackCount: 1256,
  resolutionRate: 96.8,
};

export const featuredComments: FeedbackData['featuredComments'] = [
  { teacher: '王老师', school: '贵阳市实验小学', comment: 'AI备课帮我节省了至少一半的备课时间，生成的教案质量很高，学生反馈也很好！', rating: 5 },
  { teacher: '李老师', school: '遵义市第一中学', comment: '智能批改作业功能太实用了，以前批改作文要2小时，现在20分钟就能完成。', rating: 5 },
  { teacher: '张老师', school: '六盘水市育才小学', comment: '学情分析功能让我对每个学生的学习情况了如指掌，教学更有针对性了。', rating: 5 },
  { teacher: '陈老师', school: '安顺市实验中学', comment: 'AI问答助手24小时在线，随时解答学生的疑问，太方便了！', rating: 5 },
  { teacher: '刘老师', school: '毕节市民族中学', comment: '一键出题功能帮了大忙，题目质量高，还能根据学情自动调整难度。', rating: 4 },
];

export const systemStatus: SystemStatus = {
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
export const provinceHeaderKpis = [
  { label: '覆盖学校数', value: '2,847', trend: 5.2, unit: '所' },
  { label: '活跃教师数', value: '18.6万', trend: 8.7, unit: '人' },
  { label: 'AI减负总时长', value: '128.5万', trend: 12.3, unit: '小时' },
  { label: '教师满意度', value: '94.2', trend: 2.1, unit: '分' },
];

// ============================================================
// 校长视角 - 本校AI成效
// ============================================================

export const schoolMetrics: SchoolMetrics = {
  totalTeachers: 128,
  activeTeachers: 96,
  totalStudents: 2560,
  weeklyReliefHours: 1580,
  satisfactionScore: 95.8,
  aiUsageRate: 82.5,
};

export const schoolFeatureRanking: ModuleUsage[] = [
  { name: 'AI备课', usage: 94.2, color: '#2563EB' },
  { name: '智能批改', usage: 89.5, color: '#10B981' },
  { name: '学情分析', usage: 78.6, color: '#8B5CF6' },
  { name: 'AI问答', usage: 72.3, color: '#EC4899' },
  { name: '智能出题', usage: 68.9, color: '#F59E0B' },
  { name: '作业批改', usage: 62.1, color: '#06B6D4' },
];

export const schoolDailyUsage: DailyCall[] = [
  { date: '周一', calls: 2850 },
  { date: '周二', calls: 3120 },
  { date: '周三', calls: 3360 },
  { date: '周四', calls: 2980 },
  { date: '周五', calls: 3250 },
  { date: '周六', calls: 1850 },
  { date: '周日', calls: 1620 },
];

export const weeklyActiveTeachers = [
  { week: '第1周', rate: 68 },
  { week: '第2周', rate: 70 },
  { week: '第3周', rate: 72 },
  { week: '第4周', rate: 73 },
  { week: '第5周', rate: 75 },
  { week: '第6周', rate: 76 },
  { week: '第7周', rate: 78 },
  { week: '第8周', rate: 79 },
  { week: '第9周', rate: 80 },
  { week: '第10周', rate: 81 },
  { week: '第11周', rate: 82 },
  { week: '第12周', rate: 82.5 },
];

export const subjectDistribution: SubjectDistribution[] = [
  { subject: '语文', teacherCount: 28, aiUsageRate: 88.5 },
  { subject: '数学', teacherCount: 24, aiUsageRate: 92.3 },
  { subject: '英语', teacherCount: 22, aiUsageRate: 85.7 },
  { subject: '物理', teacherCount: 12, aiUsageRate: 90.1 },
  { subject: '化学', teacherCount: 10, aiUsageRate: 87.4 },
  { subject: '生物', teacherCount: 10, aiUsageRate: 82.6 },
  { subject: '历史', teacherCount: 8, aiUsageRate: 78.9 },
  { subject: '地理', teacherCount: 8, aiUsageRate: 76.5 },
  { subject: '政治', teacherCount: 6, aiUsageRate: 74.2 },
];

export const gradeDistribution: GradeDistribution[] = [
  { grade: '高一', classCount: 12, studentCount: 640, aiUsageRate: 92.5 },
  { grade: '高二', classCount: 12, studentCount: 620, aiUsageRate: 88.3 },
  { grade: '高三', classCount: 12, studentCount: 600, aiUsageRate: 85.7 },
  { grade: '初一', classCount: 8, studentCount: 420, aiUsageRate: 78.9 },
  { grade: '初二', classCount: 8, studentCount: 400, aiUsageRate: 76.2 },
  { grade: '初三', classCount: 8, studentCount: 380, aiUsageRate: 74.5 },
];

export const schoolReliefData = {
  avgPrepTimeReduction: 38,
  lessonPlanAdoptionRate: 93.5,
  aiGradedAssignments: 28500,
  weeklyReliefHours: 12.3,
  topFeatures: [
    { name: 'AI备课', savedHours: 1860 },
    { name: '智能批改', savedHours: 1520 },
    { name: '一键出题', savedHours: 980 },
    { name: '学情分析', savedHours: 720 },
    { name: 'AI问答', savedHours: 580 },
  ],
};

export const schoolEfficiencyData = {
  interactionRateIncrease: 22.5,
  homeworkCompletionChange: 15.8,
  learningAnalysisCoverage: 96.2,
  personalizedLearningCoverage: 91.5,
  weakPointImprovementRate: 82.3,
  aiTutoringCount: 18500,
};

export const schoolFeedback = {
  satisfactionScore: 95.8,
  npsScore: 78,
  feedbackCount: 328,
  resolutionRate: 98.2,
};

export const regionCompare = [
  { school: '本校', satisfaction: 95.8, reliefHours: 12.3, aiUsage: 82.5 },
  { school: '市平均', satisfaction: 90.2, reliefHours: 9.8, aiUsage: 72.3 },
  { school: '区平均', satisfaction: 88.5, reliefHours: 8.5, aiUsage: 68.9 },
  { school: '省平均', satisfaction: 85.6, reliefHours: 7.2, aiUsage: 62.5 },
];

// 校长 Header KPIs
export const schoolHeaderKpis = [
  { label: '本校教师数', value: '128', trend: 3.2, unit: '人' },
  { label: '本校活跃教师', value: '96', trend: 6.8, unit: '人' },
  { label: '本校减负总时长', value: '1,580', trend: 9.5, unit: '小时/周' },
  { label: '本校满意度', value: '95.8', trend: 3.1, unit: '分' },
];

// ============================================================
// 教师视角 - 我的AI助手
// ============================================================

export const personalRelief: PersonalRelief = {
  weeklyReliefHours: 8.5,
  aiGeneratedLessonPlans: 12,
  aiGradedAssignments: 186,
  topUsedFeatures: [
    { name: 'AI备课', count: 24, savedHours: 5.2 },
    { name: '智能批改', count: 18, savedHours: 3.8 },
    { name: '学情分析', count: 12, savedHours: 1.5 },
    { name: 'AI问答', count: 8, savedHours: 0.8 },
    { name: '一键出题', count: 6, savedHours: 1.2 },
  ],
  dailyUsageTrend: [
    { day: '周一', usageMinutes: 85 },
    { day: '周二', usageMinutes: 92 },
    { day: '周三', usageMinutes: 78 },
    { day: '周四', usageMinutes: 88 },
    { day: '周五', usageMinutes: 95 },
    { day: '周六', usageMinutes: 45 },
    { day: '周日', usageMinutes: 38 },
  ],
};

export const personalUsageStats: PersonalUsageStats = {
  weeklyUsageMinutes: 521,
  aiGeneratedLessonPlans: 12,
  aiGradedAssignments: 186,
  aiChatSessions: 24,
  trend: [
    { day: '周一', minutes: 85 },
    { day: '周二', minutes: 92 },
    { day: '周三', minutes: 78 },
    { day: '周四', minutes: 88 },
    { day: '周五', minutes: 95 },
    { day: '周六', minutes: 45 },
    { day: '周日', minutes: 38 },
  ],
};

export const classLearningData: ClassLearning = {
  knowledgeHeatmap: [
    { subject: '语文', chapter: '古诗词鉴赏', masteryRate: 82 },
    { subject: '语文', chapter: '现代文阅读', masteryRate: 76 },
    { subject: '语文', chapter: '作文写作', masteryRate: 71 },
    { subject: '数学', chapter: '函数与方程', masteryRate: 88 },
    { subject: '数学', chapter: '几何证明', masteryRate: 65 },
    { subject: '数学', chapter: '概率统计', masteryRate: 92 },
    { subject: '英语', chapter: '阅读理解', masteryRate: 78 },
    { subject: '英语', chapter: '语法应用', masteryRate: 85 },
    { subject: '英语', chapter: '写作表达', masteryRate: 72 },
    { subject: '物理', chapter: '力学基础', masteryRate: 75 },
    { subject: '物理', chapter: '电磁学', masteryRate: 68 },
    { subject: '物理', chapter: '光学', masteryRate: 82 },
  ],
  studentLayers: [
    { layer: '优秀', count: 8, percentage: 20 },
    { layer: '良好', count: 14, percentage: 35 },
    { layer: '中等', count: 12, percentage: 30 },
    { layer: '待提升', count: 6, percentage: 15 },
  ],
  weakPointsTop5: [
    { knowledgePoint: '几何证明综合题', masteryRate: 52, trend: 'up' },
    { knowledgePoint: '电磁学实验分析', masteryRate: 58, trend: 'down' },
    { knowledgePoint: '英语写作高级表达', masteryRate: 62, trend: 'stable' },
    { knowledgePoint: '古诗词意境理解', masteryRate: 65, trend: 'up' },
    { knowledgePoint: '函数应用综合题', masteryRate: 68, trend: 'up' },
  ],
  studentRadar: [
    { dimension: '知识掌握', score: 82 },
    { dimension: '思维能力', score: 78 },
    { dimension: '学习习惯', score: 85 },
    { dimension: '课堂参与', score: 76 },
    { dimension: '作业完成', score: 88 },
    { dimension: '创新意识', score: 72 },
  ],
  learningTrend: [
    { date: '第1周', classAvg: 78, schoolAvg: 75, districtAvg: 72 },
    { date: '第2周', classAvg: 79, schoolAvg: 76, districtAvg: 73 },
    { date: '第3周', classAvg: 80, schoolAvg: 76, districtAvg: 73 },
    { date: '第4周', classAvg: 81, schoolAvg: 77, districtAvg: 74 },
    { date: '第5周', classAvg: 80, schoolAvg: 77, districtAvg: 74 },
    { date: '第6周', classAvg: 82, schoolAvg: 78, districtAvg: 75 },
    { date: '第7周', classAvg: 83, schoolAvg: 79, districtAvg: 75 },
    { date: '第8周', classAvg: 84, schoolAvg: 80, districtAvg: 76 },
  ],
};

export const todoList: TodoItem[] = [
  { id: '1', title: '完成高二(3)班学情分析报告', completed: false, priority: 'high', dueDate: '今天' },
  { id: '2', title: 'AI生成下周数学教案', completed: false, priority: 'high', dueDate: '今天' },
  { id: '3', title: '批改昨日作业（已AI辅助）', completed: true, priority: 'medium', dueDate: '昨天' },
  { id: '4', title: '准备家长会发言材料', completed: false, priority: 'medium', dueDate: '明天' },
  { id: '5', title: '更新学生个性化学习计划', completed: false, priority: 'low', dueDate: '本周' },
  { id: '6', title: '参与AI教学研讨会', completed: true, priority: 'low', dueDate: '周一' },
];

// 教师 Header KPIs
export const teacherHeaderKpis = [
  { label: '本周减负时长', value: '8.5', trend: 12.5, unit: '小时' },
  { label: 'AI生成教案数', value: '12', trend: 8.3, unit: '份' },
  { label: '待办事项', value: '4', trend: -2.1, unit: '项' },
  { label: '班级平均分', value: '82.5', trend: 3.8, unit: '分' },
];

// ============================================================
// 共享数据
// ============================================================

export const broadcastItems: BroadcastItem[] = [
  { type: '快报', content: '本周全省新增23所学校接入智课AI系统，累计覆盖2,847所' },
  { type: '洞察', content: '全省教师AI使用活跃度较上周提升12%，AI备课功能最受欢迎' },
  { type: '心得', content: '"AI备课帮我节省了至少一半的备课时间，教案质量也很高！" ——贵阳市实验小学 王老师' },
  { type: '快报', content: '智课AI系统服务可用性达99.97%，响应时间仅42ms' },
  { type: '洞察', content: '智能批改功能本周为全省教师节省约3.2万小时' },
  { type: '心得', content: '"学情分析让我对每个学生的学习情况了如指掌" ——遵义市一中 李老师' },
  { type: '快报', content: '全省AI辅导学生人次突破28万，同比增长35%' },
  { type: '洞察', content: '毕节市教师AI使用覆盖率突破78%，环比提升6个百分点' },
];

export const lingxiInsights: LingxiInsight[] = [
  { icon: '📈', text: '全省教师AI使用活跃度较上周提升12%，其中AI备课功能使用率最高' },
  { icon: '🏆', text: '贵阳市实验小学教师满意度连续3周排名第一' },
  { icon: '⚠️', text: '黔南州部分学校AI使用覆盖率低于60%，建议加强培训支持' },
  { icon: '💡', text: '智能批改功能本周为全省教师节省约3.2万小时' },
  { icon: '🎯', text: '本周个性化学习覆盖学生达42万人次，薄弱知识点改善率76.8%' },
];

export const npsDistribution = {
  promoters: 72,
  passives: 20,
  detractors: 8,
};

// 角色配置
export const roleConfig = {
  province: {
    title: 'AI赋能全景',
    greeting: '你好，我是灵犀，全省AI赋能数据已为您准备好。',
    insights: lingxiInsights,
    quickActions: ['全省数据概览', '区域对比分析', '教师反馈报告', '导出数据报表'],
  },
  school: {
    title: '本校AI成效',
    greeting: '你好，我是灵犀，本校AI应用成效数据已为您准备好。',
    insights: [
      { icon: '📊', text: '本校AI使用率达82.5%，高于市平均水平10个百分点' },
      { icon: '🏆', text: '数学组AI备课使用率全校最高，达94.2%' },
      { icon: '💡', text: '本周本校教师累计减负1,580小时' },
      { icon: '⚠️', text: '初三(2)班学情分析覆盖率较低，建议关注' },
    ],
    quickActions: ['本校数据概览', '学科对比分析', '教师效能报告', '导出周报'],
  },
  teacher: {
    title: '我的AI助手',
    greeting: '你好，我是灵犀，你的AI教学助手。今天有什么我可以帮你的吗？',
    insights: [
      { icon: '📈', text: '你本周使用AI备课12次，节省了5.2小时' },
      { icon: '🎯', text: '你班学生薄弱知识点：几何证明，建议加强练习' },
      { icon: '💡', text: '今日待办事项还有4项，记得及时完成哦' },
      { icon: '🏆', text: '你本周AI使用时长排名全校第3，继续保持！' },
    ],
    quickActions: ['AI备课', '智能批改', '学情分析', 'AI问答'],
  },
};
