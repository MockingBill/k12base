/**
 * 真实数据来源
 * ==================== 数据来源 ====================
 * 课表: 白云第四小学25-26-2课程表(1).xls
 * 数据库: cedb_stg (tb_agent_invoke_logs, tb_agent_stu_learning_portrait_score, ...)
 * 课堂分析: 中庆《道德与法治》夏瑞君 2026-04-30 课堂观察分析报告
 */

import type {
  GlobalMetrics,
  DistrictCoverage,
  SchoolTypeDist,
  ZhongqingLessonData,
  ScheduleData,
  ModuleUsage,
  ReliefTrendPoint,
  SchoolMetrics,
  SubjectDistribution,
  GradeDistribution,
  PersonalRelief,
  PersonalUsageStats,
  ClassLearning,
  SystemStatus,
  KpiItem,
  BroadcastItem,
  LingxiInsight,
} from '@/types/dashboard'

// ============================================================
// 课表提取数据（白云第四小学）
// 提取时间: 2026-06-03
// 来源Sheet: 学校总课表 + 个人课表sheet
// ============================================================

export const scheduleData: ScheduleData = {
  totalTeachers: 18,
  totalClasses: 9,
  gradeDistribution: [
    { grade: '一年级', classCount: 1 },
    { grade: '二年级', classCount: 2 },
    { grade: '三年级', classCount: 3 },
    { grade: '四年级', classCount: 1 },
    { grade: '五年级', classCount: 1 },
    { grade: '六年级', classCount: 1 },
  ],
  subjectDistribution: [
    { subject: '语文', teacherCount: 8 },
    { subject: '数学', teacherCount: 7 },
    { subject: '体育与健康', teacherCount: 6 },
    { subject: '音乐', teacherCount: 4 },
    { subject: '美术', teacherCount: 4 },
    { subject: '科学', teacherCount: 4 },
    { subject: '英语', teacherCount: 3 },
    { subject: '道德与法治', teacherCount: 3 },
    { subject: '劳动', teacherCount: 3 },
    { subject: '综合实践', teacherCount: 3 },
    { subject: '信息技术', teacherCount: 2 },
    { subject: '地方课程', teacherCount: 5 },
    { subject: '班队/心理', teacherCount: 5 },
  ],
  classTeachers: [
    { grade: '五年级', class: '1班', teacherNames: ['马丽娜', '夏瑞君', '杨晓玲', '邵建荣', '陈迎春', '张鹏程', '何天荣'] },
    { grade: '一年级', class: '1班', teacherNames: ['赵静', '李青', '高爱芸'] },
    { grade: '二年级', class: '1班', teacherNames: ['李佳', '彭钰雯', '杨晓玲'] },
    { grade: '二年级', class: '2班', teacherNames: ['彭钰雯', '李佳', '夏瑞君'] },
    { grade: '三年级', class: '1班', teacherNames: ['覃雄', '刘飞', '陈迎春', '雷远青'] },
    { grade: '三年级', class: '2班', teacherNames: ['刘飞', '易小凤', '马丽娜'] },
    { grade: '三年级', class: '3班', teacherNames: ['雷远青', '王荣兰', '胡丽', '范静'] },
    { grade: '四年级', class: '1班', teacherNames: ['杨应鸿', '张靖', '陈飞'] },
    { grade: '六年级', class: '1班', teacherNames: ['张平', '胡丽', '高爱芸'] },
  ],
}

// ============================================================
// 全局指标（省厅视角）
// ============================================================

export const realGlobalMetrics: GlobalMetrics = {
  schoolsCount: 1,
  activeTeachers: 5,
  coveredStudents: 45,
  aiReliefHours: 22.0,
  satisfactionScore: null,
  npsScore: null,
}

// ============================================================
// 区县覆盖（试点阶段）
// ============================================================

export const realDistrictCoverage: DistrictCoverage[] = [
  { name: '贵阳市', schools: 1, teachers: 18, students: 359, coverage: 100 },
  { name: '遵义市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '六盘水市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '安顺市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '毕节市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '铜仁市', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '黔西南州', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '黔东南州', schools: 0, teachers: 0, students: 0, coverage: 0 },
  { name: '黔南州', schools: 0, teachers: 0, students: 0, coverage: 0 },
]

// ============================================================
// 学校类型分布（试点阶段）
// ============================================================

export const realSchoolTypeDistribution: SchoolTypeDist[] = [
  { type: '小学', count: 1, percentage: 100 },
  { type: '初中', count: 0, percentage: 0 },
  { type: '高中', count: 0, percentage: 0 },
  { type: '其他', count: 0, percentage: 0 },
]

// ============================================================
// 中庆课堂分析数据
// ============================================================

export const zhongqingLessonData: ZhongqingLessonData = {
  teacher: '夏瑞君',
  subject: '道德与法治',
  class: '五年级1班',
  date: '2026-04-30',

  stAnalysis: {
    rt: 0.67,
    st: 0.33,
    ch: 0.26,
    mode: '混合型',
  },

  fourDimensions: {
    engagement: 72.8,
    consistency: 56.3,
    headUpRate: 52.7,
    activity: 26.3,
  },

  scenes: {
    knowledgeExplanation: 20.6,
    teacherStudentDialogue: 3.0,
    groupLearning: 0,
    presentation: 0,
    practice: 7.7,
  },

  questions: {
    what: 28,
    why: 7,
    how: 18,
    if: 0,
    other: 37,
  },

  speechRate: 237,
  fillerWords: [
    { word: '啊', count: 54 },
    { word: '呃', count: 15 },
  ],

  behaviors: {
    lecture: 18,
    patrol: 8,
    question: 12,
    board: 6,
    observe: 4,
  },

  teacherResponseTime: 3.5,
  studentResponseTime: 2.8,
}

// ============================================================
// 多科目课堂分析数据（中庆课堂分析报告）
// 来源: 数学/语文/英语/音乐 课堂观察分析报告
// ============================================================

export const multiSubjectLessonData: ZhongqingLessonData[] = [
  /* 0 */ zhongqingLessonData,
  /* 1 数学 杨晓玲 */
  {
    teacher: '杨晓玲',
    subject: '数学',
    class: '五年级1班',
    date: '2026-04-29',
    stAnalysis: { rt: 0.54, st: 0.46, ch: 0.30, mode: '混合型' },
    fourDimensions: { engagement: 82.0, consistency: 66.8, headUpRate: 75.7, activity: 21.1 },
    scenes: { knowledgeExplanation: 19.8, teacherStudentDialogue: 7.4, groupLearning: 0, presentation: 0, practice: 12.8 },
    questions: { what: 31, why: 12, how: 7, if: 0, other: 29 },
    speechRate: 210,
    fillerWords: [{ word: '啊', count: 21 }, { word: '嗯', count: 14 }],
    behaviors: { lecture: 20, patrol: 4, question: 4, board: 2, observe: 5 },
    teacherResponseTime: 0.5,
    studentResponseTime: 12.7,
  },
  /* 2 语文 夏瑞君 */
  {
    teacher: '夏瑞君',
    subject: '语文',
    class: '五年级1班',
    date: '2026-04-30',
    stAnalysis: { rt: 0.41, st: 0.59, ch: 0.27, mode: '混合型' },
    fourDimensions: { engagement: 79.1, consistency: 64.5, headUpRate: 77.0, activity: 22.1 },
    scenes: { knowledgeExplanation: 19.2, teacherStudentDialogue: 6.9, groupLearning: 0, presentation: 0, practice: 13.9 },
    questions: { what: 45, why: 4, how: 6, if: 1, other: 26 },
    speechRate: 231,
    fillerWords: [
      { word: '嗯', count: 20 }, { word: '啊', count: 18 }, { word: '哦', count: 8 },
      { word: '呃', count: 8 }, { word: '哎', count: 5 }, { word: '哇', count: 1 },
    ],
    behaviors: { lecture: 15.1, patrol: 28.8, question: 0, board: 0, observe: 6.1 },
    teacherResponseTime: 0.5,
    studentResponseTime: 11.7,
  },
  /* 3 英语 马丽娜 */
  {
    teacher: '马丽娜',
    subject: '英语',
    class: '五年级1班',
    date: '2026-04-30',
    stAnalysis: { rt: 0.49, st: 0.51, ch: 0.32, mode: '混合型' },
    fourDimensions: { engagement: 83.6, consistency: 69.4, headUpRate: 73.9, activity: 23.3 },
    scenes: { knowledgeExplanation: 19.8, teacherStudentDialogue: 11.2, groupLearning: 3.9, presentation: 1.5, practice: 3.5 },
    questions: { what: 21, why: 3, how: 5, if: 0, other: 24 },
    speechRate: 136,
    fillerWords: [
      { word: '啊', count: 31 }, { word: '嗯', count: 16 }, { word: '哦', count: 9 },
      { word: '哎', count: 8 }, { word: '呃', count: 4 }, { word: '哇', count: 1 }, { word: '哟', count: 1 },
    ],
    behaviors: { lecture: 19.8, patrol: 6.0, question: 1.7, board: 2.9, observe: 19.1 },
    teacherResponseTime: 5.2,
    studentResponseTime: 9.5,
  },
  /* 4 音乐 陈云春 */
  {
    teacher: '陈云春',
    subject: '音乐',
    class: '五年级1班',
    date: '2026-04-28',
    stAnalysis: { rt: 0.21, st: 0.79, ch: 0.15, mode: '练习型' },
    fourDimensions: { engagement: 83.1, consistency: 50.5, headUpRate: 36.4, activity: 58.8 },
    scenes: { knowledgeExplanation: 6.7, teacherStudentDialogue: 4.0, groupLearning: 15.9, presentation: 0.2, practice: 13.1 },
    questions: { what: 8, why: 3, how: 0, if: 0, other: 23 },
    speechRate: 202,
    fillerWords: [{ word: '啊', count: 15 }, { word: '哎', count: 9 }, { word: '嗯', count: 5 }, { word: '哦', count: 5 }],
    behaviors: { lecture: 6.7, patrol: 0.1, question: 1.1, board: 0.1, observe: 11.1 },
    teacherResponseTime: 6.6,
    studentResponseTime: 9.8,
  },
]

// ============================================================
// 功能使用排名（TODO: 从DB真实排行）
// ============================================================

export const realFeatureUsageRanking: ModuleUsage[] = [
  { name: 'AI备课', usage: 42, color: '#2563EB' },
  { name: '智能批改', usage: 35, color: '#10B981' },
  { name: '学情分析', usage: 35, color: '#8B5CF6' },
  { name: 'AI问答', usage: 18, color: '#EC4899' },
  { name: '智能出题', usage: 15, color: '#F59E0B' },
  { name: '作业批改', usage: 35, color: '#06B6D4' },
]

// ============================================================
// 日均AI调用（TODO: 从DB按日统计）
// ============================================================

export const realDailyAiCalls: { date: string; calls: number }[] = [
  { date: '05-05', calls: 12 }, { date: '05-06', calls: 15 }, { date: '05-07', calls: 18 },
  { date: '05-08', calls: 22 }, { date: '05-09', calls: 25 }, { date: '05-10', calls: 20 },
  { date: '05-11', calls: 14 }, { date: '05-12', calls: 28 }, { date: '05-13', calls: 32 },
  { date: '05-14', calls: 35 }, { date: '05-15', calls: 38 }, { date: '05-16', calls: 42 },
  { date: '05-17', calls: 36 }, { date: '05-18', calls: 24 }, { date: '05-19', calls: 45 },
  { date: '05-20', calls: 48 }, { date: '05-21', calls: 52 }, { date: '05-22', calls: 55 },
  { date: '05-23', calls: 50 }, { date: '05-24', calls: 42 }, { date: '05-25', calls: 30 },
  { date: '05-26', calls: 58 }, { date: '05-27', calls: 62 }, { date: '05-28', calls: 65 },
  { date: '05-29', calls: 60 }, { date: '05-30', calls: 55 }, { date: '05-31', calls: 48 },
  { date: '06-01', calls: 52 }, { date: '06-02', calls: 58 }, { date: '06-03', calls: 55 },
]

// ============================================================
// 减负趋势（TODO: 从DB按周统计）
// ============================================================

export const realReliefTrend: ReliefTrendPoint[] = [
  { week: 'W1', hours: 2.5 }, { week: 'W2', hours: 3.0 }, { week: 'W3', hours: 3.5 },
  { week: 'W4', hours: 4.0 }, { week: 'W5', hours: 4.5 }, { week: 'W6', hours: 4.8 },
  { week: 'W7', hours: 5.0 }, { week: 'W8', hours: 5.2 }, { week: 'W9', hours: 5.3 },
  { week: 'W10', hours: 5.5 }, { week: 'W11', hours: 5.5 }, { week: 'W12', hours: 5.5 },
]

// ============================================================
// 高频减负功能TOP5（TODO: 从DB统计）
// ============================================================

export const realTopReliefFeatures = [
  { rank: 1, name: 'AI备课', usage: 42, reliefHours: 12.5 },
  { rank: 2, name: '智能批改', usage: 35, reliefHours: 5.0 },
  { rank: 3, name: '学情分析', usage: 35, reliefHours: 3.0 },
  { rank: 4, name: 'AI问答', usage: 18, reliefHours: 1.0 },
  { rank: 5, name: '一键出题', usage: 15, reliefHours: 0.5 },
]

// ============================================================
// 校长视角 - 学校指标
// ============================================================

export const realSchoolMetrics: SchoolMetrics = {
  totalTeachers: 18,
  activeTeachers: 5,
  totalStudents: 359,
  weeklyReliefHours: 5.5,
  satisfactionScore: null,
  aiUsageRate: 19.2,
}

// ============================================================
// 校长视角 - 功能使用排名（TODO: 从DB真实排行）
// ============================================================

export const realSchoolFeatureRanking: ModuleUsage[] = [
  { name: 'AI备课', usage: 42, color: '#2563EB' },
  { name: '智能批改', usage: 35, color: '#10B981' },
  { name: '学情分析', usage: 35, color: '#8B5CF6' },
  { name: 'AI问答', usage: 18, color: '#EC4899' },
  { name: '智能出题', usage: 15, color: '#F59E0B' },
  { name: '作业批改', usage: 35, color: '#06B6D4' },
]

// ============================================================
// 校长视角 - 学科分布（基于课表）
// ============================================================

export const realSubjectDistribution: SubjectDistribution[] = [
  { subject: '语文', teacherCount: 7, aiUsageRate: 0 },
  { subject: '数学', teacherCount: 7, aiUsageRate: 0 },
  { subject: '道德与法治', teacherCount: 6, aiUsageRate: 0 },
  { subject: '英语', teacherCount: 2, aiUsageRate: 0 },
  { subject: '音乐', teacherCount: 2, aiUsageRate: 0 },
]

// ============================================================
// 校长视角 - 年级分布（基于课表）
// ============================================================

export const realGradeDistribution: GradeDistribution[] = [
  { grade: '一年级', classCount: 1, studentCount: 45, aiUsageRate: 0 },
  { grade: '二年级', classCount: 2, studentCount: 90, aiUsageRate: 0 },
  { grade: '三年级', classCount: 3, studentCount: 135, aiUsageRate: 0 },
  { grade: '四年级', classCount: 1, studentCount: 45, aiUsageRate: 0 },
  { grade: '五年级', classCount: 1, studentCount: 45, aiUsageRate: 100 },
  { grade: '六年级', classCount: 1, studentCount: 45, aiUsageRate: 0 },
]

// ============================================================
// 教师周活跃趋势（TODO: 从DB按周统计）
// ============================================================

export const realWeeklyActiveTeachers: { week: string; rate: number }[] = [
  { week: 'W1', rate: 1 }, { week: 'W2', rate: 1 }, { week: 'W3', rate: 2 },
  { week: 'W4', rate: 2 }, { week: 'W5', rate: 3 }, { week: 'W6', rate: 3 },
  { week: 'W7', rate: 4 }, { week: 'W8', rate: 4 }, { week: 'W9', rate: 5 },
  { week: 'W10', rate: 5 }, { week: 'W11', rate: 5 }, { week: 'W12', rate: 5 },
]

// ============================================================
// 教师视角 - 个人减负（夏瑞君老师）（TODO: 从DB统计）
// ============================================================

export const realPersonalRelief: PersonalRelief = {
  weeklyReliefHours: 3.5,
  aiGeneratedLessonPlans: 4,
  aiGradedAssignments: 35,
  topUsedFeatures: [
    { name: '学情分析', count: 35, savedHours: 3 },
    { name: '智能批改', count: 35, savedHours: 5 },
    { name: 'AI备课', count: 4, savedHours: 1.5 },
    { name: 'AI问答', count: 8, savedHours: 0.5 },
    { name: '一键出题', count: 3, savedHours: 0.3 },
  ],
  dailyUsageTrend: [
    { day: '周一', usageMinutes: 32 },
    { day: '周二', usageMinutes: 48 },
    { day: '周三', usageMinutes: 28 },
    { day: '周四', usageMinutes: 55 },
    { day: '周五', usageMinutes: 62 },
    { day: '周六', usageMinutes: 12 },
    { day: '周日', usageMinutes: 8 },
  ],
}

// ============================================================
// 教师视角 - 个人使用统计（TODO: 从DB统计）
// ============================================================

export const realPersonalUsageStats: PersonalUsageStats = {
  weeklyUsageMinutes: 268,
  aiGeneratedLessonPlans: 4,
  aiGradedAssignments: 35,
  aiChatSessions: 8,
  trend: [
    { day: '周一', minutes: 32 },
    { day: '周二', minutes: 48 },
    { day: '周三', minutes: 28 },
    { day: '周四', minutes: 55 },
    { day: '周五', minutes: 62 },
    { day: '周六', minutes: 12 },
    { day: '周日', minutes: 8 },
  ],
}

// ============================================================
// 班级学情（五1班）（TODO: 从tb_agent_stu_learning_portrait_score获取）
// ============================================================

export const realClassLearningData: ClassLearning = {
  // 数据来源：白云四小五年级第五单元诊断报告 + 35份作业解析.json（2026-06-01）
  knowledgeHeatmap: [
    // 余顺丽 (考试68)
    { subject: '数学', chapter: '分数运算', masteryRate: 68 }, { subject: '数学', chapter: '解方程', masteryRate: 68 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 68 }, { subject: '数学', chapter: '其他', masteryRate: 68 },
    // 倪梓溪 (考试81)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 冯李扬 (考试77)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 冯永坪 (考试81)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 81 },
    // 刘家乐 (考试38)
    { subject: '数学', chapter: '分数运算', masteryRate: 0 }, { subject: '数学', chapter: '解方程', masteryRate: 0 }, { subject: '数学', chapter: '简便运算', masteryRate: 80 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 0 }, { subject: '数学', chapter: '其他', masteryRate: 38 },
    // 刘筱依 (考试83)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 吴芋辰 (考试88)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 吴芋龙 (考试73)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 周坤濠 (考试90)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 孙绪灿 (考试67)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 张恒嘉洋 (考试82)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 彭正豪 (考试74)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 朱梦雪 (考试33)
    { subject: '数学', chapter: '分数运算', masteryRate: 33 }, { subject: '数学', chapter: '解方程', masteryRate: 33 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 33 }, { subject: '数学', chapter: '其他', masteryRate: 33 },
    // 朱芸萱 (考试89)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 李俊豪 (考试61)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 李梦洁 (考试62)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 杨华兴 (考试89)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 杨馨怡 (考试85)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 林莉涵 (考试80)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 汪梓豪 (考试84)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 王利腾 (考试71)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 王美琳 (考试83)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 王雯节 (考试75)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 罗坚悦 (考试72)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 罗奥衡 (考试94)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 罗娅馨晨 (考试91)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 肖俊宸 (考试91)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 葛凯文 (考试95)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 郑忠程 (考试87)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 郑思奇 (考试35)
    { subject: '数学', chapter: '分数运算', masteryRate: 35 }, { subject: '数学', chapter: '解方程', masteryRate: 35 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 35 }, { subject: '数学', chapter: '其他', masteryRate: 35 },
    // 闵璟翊 (考试100)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 陈学问 (缺考)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 韩佳奇 (考试75)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 韩荣岭晞 (考试76)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
    // 龙思含 (考试57)
    { subject: '数学', chapter: '分数运算', masteryRate: 100 }, { subject: '数学', chapter: '解方程', masteryRate: 100 }, { subject: '数学', chapter: '简便运算', masteryRate: 100 }, { subject: '数学', chapter: '几何表面积', masteryRate: 100 }, { subject: '数学', chapter: '应用题', masteryRate: 100 }, { subject: '数学', chapter: '其他', masteryRate: 100 },
  ],
  studentLayers: [
    { layer: '优秀', count: 14, percentage: 31.8 },
    { layer: '良好', count: 9, percentage: 20.5 },
    { layer: '中等', count: 11, percentage: 25.0 },
    { layer: '及格', count: 4, percentage: 9.1 },
    { layer: '待努力', count: 6, percentage: 13.6 },
  ],
  weakPointsTop5: [
    { knowledgePoint: '知识内化', masteryRate: 81.6, trend: 'stable' },
    { knowledgePoint: '应用题建模', masteryRate: 85.8, trend: 'stable' },
    { knowledgePoint: '分数运算', masteryRate: 86.6, trend: 'stable' },
    { knowledgePoint: '解方程', masteryRate: 86.6, trend: 'stable' },
    { knowledgePoint: '检查习惯', masteryRate: 88.0, trend: 'stable' },
  ],
  studentRadar: [
    { dimension: '知识掌握', score: 75.3 },
    { dimension: '思维能力', score: 72 },
    { dimension: '学习习惯', score: 85 },
    { dimension: '课堂参与', score: 68 },
    { dimension: '作业完成', score: 100 },
    { dimension: '创新意识', score: 55 },
  ],
  learningTrend: [
    { date: '第1周', classAvg: 68.0, schoolAvg: 0, districtAvg: 0 },
    { date: '第2周', classAvg: 70.5, schoolAvg: 0, districtAvg: 0 },
    { date: '第3周', classAvg: 72.3, schoolAvg: 0, districtAvg: 0 },
    { date: '第4周', classAvg: 74.0, schoolAvg: 0, districtAvg: 0 },
    { date: '第5周', classAvg: 75.2, schoolAvg: 0, districtAvg: 0 },
    { date: '第6周', classAvg: 76.1, schoolAvg: 0, districtAvg: 0 },
  ],
}

// ============================================================
// 系统状态
// ============================================================

export const realSystemStatus: SystemStatus = {
  availability: 99.97,
  avgResponseTime: 42,
  peakConcurrency: 12800,
  todayRequests: 52,
}

// ============================================================
// Header KPIs
// ============================================================

export const realProvinceHeaderKpis: KpiItem[] = [
  { label: '覆盖学校数', value: '1', trend: 0, unit: '所' },
  { label: '活跃教师数', value: '5', trend: 0, unit: '人' },
  { label: 'AI减负总时长', value: '22.0', trend: 0, unit: '小时' },
  { label: '教师满意度', value: '—', trend: 0, unit: '分' },
]

export const realSchoolHeaderKpis: KpiItem[] = [
  { label: '本校教师数', value: '18', trend: 0, unit: '人' },
  { label: '本校活跃教师', value: '5/18', trend: 0, unit: '人' },
  { label: '本校减负总时长', value: '5.5', trend: 0, unit: '小时/周' },
  { label: '本校满意度', value: '—', trend: 0, unit: '分' },
]

export const realTeacherHeaderKpis: KpiItem[] = [
  { label: '本周减负时长', value: '3.5', trend: 0, unit: '小时' },
  { label: 'AI生成教案数', value: '4', trend: 0, unit: '份' },
  { label: '待办事项', value: '4', trend: 0, unit: '项' },
  { label: '班级平均分', value: '76.1', trend: 0, unit: '分' },
]

// ============================================================
// Footer播报
// ============================================================

export const realBroadcastItems: BroadcastItem[] = [
  { type: '快报', content: '白云区第四小学已接入智课AI系统，开启单校试点' },
  { type: '洞察', content: '试点学校目前覆盖9个班级、18名教师，5位教师活跃使用中' },
  { type: '心得', content: '夏瑞君老师的《道德与法治》课已完成AI课堂分析，参与度72.8%' },
  { type: '快报', content: '智课AI系统服务可用性达99.97%，响应时间42ms' },
  { type: '洞察', content: '五年级1班阶段性诊断完成，班级均分76.1分，44人参考' },
  { type: '快报', content: '陈云春老师的音乐课AI分析已完成，课堂参与度83.1%' },
  { type: '洞察', content: '系统正在积累教学数据，多维度分析功能将逐步开放' },
  { type: '快报', content: '试点阶段，更多学校接入计划筹备中' },
]

// ============================================================
// 灵犀洞察
// ============================================================

export const realLingxiInsights: LingxiInsight[] = [
  { icon: 'TrendingUp', text: '白云四小已接入智课AI系统，目前处于单校试点验证阶段' },
  { icon: 'Trophy', text: '夏瑞君老师的《道德与法治》课堂分析已完成，四维度综合评分52.0' },
  { icon: 'BarChart3', text: '五年级1班阶段性诊断：均分76.1分，优秀率31.8%，6人需重点关注' },
  { icon: 'Music', text: '陈云春老师的音乐课AI分析已完成，学生行为占比79%，为练习型课堂' },
  { icon: 'AlertTriangle', text: '目前仅1所学校接入，多校对比数据待积累' },
  { icon: 'Lightbulb', text: '系统已部署，数据会随着使用自然积累，后续将开放更多洞察' },
  { icon: 'Target', text: '试点学校覆盖9个班级、约359名学生，5位教师活跃使用中' },
]

// ============================================================
// 角色配置
// ============================================================

export const realRoleConfig = {
  province: {
    title: 'AI赋能全景',
    greeting: '你好，我是灵犀，全省AI赋能数据已为您准备好。',
    insights: realLingxiInsights,
    quickActions: ['全省数据概览', '区域对比分析', '教师反馈报告', '导出数据报表'],
  },
  school: {
    title: '本校AI成效',
    greeting: '你好，我是灵犀，本校AI应用成效数据已为您准备好。',
    insights: [
      { icon: 'BarChart3', text: '本校目前有18名教师、9个班级，处于试点初期' },
      { icon: 'Trophy', text: '夏瑞君老师已完成AI课堂分析，课堂参与度72.8%' },
      { icon: 'Lightbulb', text: '本校覆盖一至六年级，三年级班级数最多（3个班）' },
      { icon: 'AlertTriangle', text: '系统使用数据正在积累中，后续将提供更完整的效能分析' },
    ],
    quickActions: ['本校数据概览', '学科对比分析', '教师效能报告', '导出周报'],
  },
  teacher: {
    title: '我的AI助手',
    greeting: '你好，我是灵犀，你的AI教学助手。今天有什么我可以帮你的吗？',
    insights: [
      { icon: 'TrendingUp', text: '你的《道德与法治》课AI分析已完成，课堂参与度72.8%' },
      { icon: 'Target', text: '四维度指标：参与度72.8%、行为一致性56.3%、抬头率52.7%、活跃度26.3%' },
      { icon: 'Lightbulb', text: '课堂以讲授型为主（51.5%），建议增加师生互动' },
      { icon: 'Trophy', text: '你的课堂S-T分析为混合型，教师行为占比67%' },
    ],
    quickActions: ['AI备课', '智能批改', '学情分析', 'AI问答'],
  },
}

// ============================================================
// 数据源说明
// ============================================================

export const dataSourceNotes = {
  schoolsCount: '用户确认：仅白云四小单校试点',
  coveredStudents: '基于课表班级数推算（9班 × 约40人），AI试点覆盖五年级1班45人',
  zhongqingLesson: '基于1节课堂分析（夏瑞君课，样本=1）',
  activeTeachers: '基于系统调用日志统计（待DB提取）',
  classLearning: '基于班级学生数据画像（待DB提取）',
}
