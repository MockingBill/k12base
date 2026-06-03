// 全局指标
export interface GlobalMetrics {
  schoolsCount: number;
  activeTeachers: number;
  coveredStudents: number;
  aiReliefHours: number;
  satisfactionScore: number | null;
  npsScore: number | null;
}

// 学校信息
export interface School {
  id: string;
  name: string;
  district: string;
  type: '小学' | '初中' | '高中' | '九年一贯' | '完中';
  teacherCount: number;
  studentCount: number;
  activeTeacherCount: number;
  weeklyReliefHours: number;
  satisfactionScore: number;
  aiUsageScore: number;
}

// 减负成效
export interface ReliefData {
  avgPrepTimeReduction: number;
  lessonPlanAdoptionRate: number;
  aiGradedAssignments: number;
  weeklyReliefHours: number;
  topReliefFeatures: Array<{ name: string; usage: number; reliefHours: number }>;
  reliefTrend: Array<{ date: string; hours: number }>;
}

// 教学增效
export interface EffectivenessData {
  interactionRateIncrease: number;
  homeworkCompletionChange: number;
  learningAnalysisCoverage: number;
  personalizedLearningCoverage: number;
  weakPointImprovementRate: number;
  aiTutoringCount: number;
}

// 教师反馈
export interface FeedbackData {
  satisfactionScore: number | null;
  npsScore: number | null;
  topPraisedFeatures: Array<{ name: string; praiseCount: number }>;
  feedbackCount: number;
  resolutionRate: number;
  featuredComments: Array<{
    teacher: string;
    school: string;
    comment: string;
    rating: number;
  }>;
}

// 系统状态
export interface SystemStatus {
  availability: number;
  avgResponseTime: number;
  peakConcurrency: number;
  todayRequests: number;
}

// 个人减负（教师视角）
export interface PersonalRelief {
  weeklyReliefHours: number;
  aiGeneratedLessonPlans: number;
  aiGradedAssignments: number;
  topUsedFeatures: Array<{ name: string; count: number; savedHours: number }>;
  dailyUsageTrend: Array<{ day: string; usageMinutes: number }>;
}

// 班级学情
export interface ClassLearning {
  knowledgeHeatmap: Array<{
    subject: string;
    chapter: string;
    masteryRate: number;
  }>;
  studentLayers: Array<{ layer: string; count: number; percentage: number }>;
  weakPointsTop5: Array<{
    knowledgePoint: string;
    masteryRate: number;
    trend: 'up' | 'down' | 'stable';
  }>;
  studentRadar: Array<{ dimension: string; score: number }>;
  learningTrend: Array<{
    date: string;
    classAvg: number;
    schoolAvg: number;
    districtAvg: number;
  }>;
}

// 区县覆盖
export interface DistrictCoverage {
  name: string;
  schools: number;
  teachers: number;
  students: number;
  coverage: number;
}

// 学校类型分布
export interface SchoolTypeDist {
  type: string;
  count: number;
  percentage: number;
}

// 模块使用率
export interface ModuleUsage {
  name: string;
  usage: number;
  color: string;
}

// 日报调用
export interface DailyCall {
  date: string;
  calls: number;
}

// 响应时间
export interface ResponseTime {
  day: string;
  time: number;
}

// 并发峰值
export interface PeakConcurrency {
  day: string;
  value: number;
}

// 减负趋势
export interface ReliefTrendPoint {
  week: string;
  hours: number;
}

// AI辅导趋势
export interface TutoringTrendPoint {
  week: string;
  count: number;
}

// 时段分布
export interface HourlyDistribution {
  hour: number;
  value: number;
}

// 校长视图 - 学校指标
export interface SchoolMetrics {
  totalTeachers: number;
  activeTeachers: number;
  totalStudents: number;
  weeklyReliefHours: number;
  satisfactionScore: number | null;
  aiUsageRate: number;
}

// 校长视图 - 学科分布
export interface SubjectDistribution {
  subject: string;
  teacherCount: number;
  aiUsageRate: number;
}

// 校长视图 - 年级分布
export interface GradeDistribution {
  grade: string;
  classCount: number;
  studentCount: number;
  aiUsageRate: number;
}

// 教师视图 - 待办事项
export interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
}

// 教师视图 - 个人使用统计
export interface PersonalUsageStats {
  weeklyUsageMinutes: number;
  aiGeneratedLessonPlans: number;
  aiGradedAssignments: number;
  aiChatSessions: number;
  trend: Array<{ day: string; minutes: number }>;
}

// KPI指标
export interface KpiItem {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon?: string;
  color?: string;
}

// Header角色指标
export interface HeaderKpis {
  province: KpiItem[];
  school: KpiItem[];
  teacher: KpiItem[];
}

// Footer播报项
export interface BroadcastItem {
  type: '快报' | '洞察' | '心得';
  content: string;
}

// 灵犀洞察
export interface LingxiInsight {
  icon: string;
  text: string;
}

// ==================== 真实数据类型定义 ====================

// 中庆课堂分析数据 - S-T分析
export interface STAnalysis {
  rt: number;  // 教师讲话占比
  st: number;  // 学生讲话占比
  ch: number;  // 课堂沉默占比
  mode: '讲授型' | '对话型' | '混合型' | '练习型';
}

// 中庆课堂分析 - 四维度
export interface FourDimensions {
  engagement: number;      // 参与度
  consistency: number;     // 行为一致性
  headUpRate: number;      // 抬头率
  activity: number;        // 行为活跃度
}

// 中庆课堂分析 - 课堂场景分布
export interface SceneDistribution {
  knowledgeExplanation: number;
  teacherStudentDialogue: number;
  groupLearning: number;
  presentation: number;
  practice: number;
  other?: number;
}

// 中庆课堂分析 - 四何问题分布
export interface QuestionDistribution {
  what: number;
  why: number;
  how: number;
  if: number;
  other: number;
}

// 中庆课堂分析 - 教师话语分析
export interface TeacherSpeech {
  speechRate: number;  // 字/分钟
  fillerWords: Array<{ word: string; count: number }>;
}

// 中庆课堂分析 - 教学行为分析
export interface TeachingBehavior {
  lecture: number;
  patrol: number;
  question: number;
  board: number;
  observe: number;
}

// 中庆课堂分析 - 完整课堂数据
export interface ZhongqingLessonData {
  teacher: string;
  subject: string;
  class: string;
  date: string;
  stAnalysis: STAnalysis;
  fourDimensions: FourDimensions;
  scenes: SceneDistribution;
  questions: QuestionDistribution;
  speechRate: number;
  fillerWords: Array<{ word: string; count: number }>;
  behaviors: TeachingBehavior;
  teacherResponseTime: number;
  studentResponseTime: number;
}

// 课表提取数据
export interface ScheduleData {
  totalTeachers: number;
  totalClasses: number;
  gradeDistribution: Array<{ grade: string; classCount: number }>;
  subjectDistribution: Array<{ subject: string; teacherCount: number }>;
  classTeachers: Array<{ grade: string; class: string; teacherNames: string[] }>;
}
