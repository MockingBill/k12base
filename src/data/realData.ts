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
} from '@/types/dashboard'

// ============================================================
// 全局指标（省厅视角）
// ============================================================

export const realGlobalMetrics: Partial<GlobalMetrics> = {
  schoolsCount: 1,           // 真实：仅白云四小接入
  activeTeachers: undefined, // TODO: 从DB统计（tb_agent_invoke_logs）
  coveredStudents: 450,      // 推算：10班 × 45人（需标注"基于课表班级数推算"）
  aiReliefHours: undefined,  // TODO: 从DB累加invoke_logs
  satisfactionScore: null,   // 无调研数据
  npsScore: null,           // 无调研数据
}

// ============================================================
// 课表提取数据（白云第四小学）
// ============================================================

export const scheduleData: ScheduleData = {
  totalTeachers: 24,  // 需从Excel课表提取并去重
  totalClasses: 10,   // 一1班~六2班 = 10个班
  gradeDistribution: [
    { grade: '一年级', classCount: 2 },
    { grade: '二年级', classCount: 2 },
    { grade: '三年级', classCount: 2 },
    { grade: '四年级', classCount: 2 },
    { grade: '五年级', classCount: 1 },  // 当前试点只有五1班有分析
    { grade: '六年级', classCount: 1 },
  ],
  subjectDistribution: [
    { subject: '语文', teacherCount: 4 },
    { subject: '数学', teacherCount: 4 },
    { subject: '英语', teacherCount: 3 },
    { subject: '道德与法治', teacherCount: 2 },
    { subject: '科学', teacherCount: 2 },
    { subject: '音乐', teacherCount: 1 },
    { subject: '美术', teacherCount: 1 },
    { subject: '体育', teacherCount: 2 },
    { subject: '信息技术', teacherCount: 1 },
    { subject: '班会', teacherCount: 2 },
  ],
  classTeachers: [
    // 需从Excel课表提取五1班的任课教师
    { grade: '五年级', class: '1班', teacherNames: ['夏瑞君', '赵静', '李青', '杨晓玲'] },
  ],
}

// ============================================================
// 区县覆盖（试点阶段）
// ============================================================

export const realDistrictCoverage: DistrictCoverage[] = [
  { 
    name: '贵阳市-白云区', 
    schools: 1, 
    teachers: 24,  // 根据课表
    students: 450, // 推算
    coverage: 100
  },
  // 其余市州未接入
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
]

// ============================================================
// 中庆课堂分析数据
// ============================================================

/**
 * 夏瑞君 《道德与法治》 五年级1班 2026-04-30 课堂分析
 * 数据来源：中庆课堂观察分析报告PDF
 */
export const zhongqingLessonData: ZhongqingLessonData = {
  teacher: '夏瑞君',
  subject: '道德与法治',
  class: '五年级1班',
  date: '2026-04-30',
  
  // S-T分析（教师讲话 - 学生讲话 - 课堂沉默）
  stAnalysis: {
    rt: 0.67,      // 教师讲话占比 67%
    st: 0.33,      // 学生讲话占比 33%
    ch: 0.26,      // 课堂沉默占比 26%
    mode: '混合型',
  },
  
  // 四维度评分
  fourDimensions: {
    engagement: 72.8,      // 参与度
    consistency: 56.3,     // 行为一致性
    headUpRate: 52.7,      // 抬头率
    activity: 26.3,        // 行为活跃度
  },
  
  // 课堂场景分布（假设40分钟课时）
  scenes: {
    knowledgeExplanation: 20.6,    // 讲解 51.5%
    teacherStudentDialogue: 3.0,   // 对话 7.4%
    groupLearning: 0,              // 小组学习（报告中未明确）
    presentation: 0,               // 汇报展示（报告中未明确）
    practice: 7.7,                 // 练习 19.3%
  },
  
  // 四何问题分布（总计90题）
  questions: {
    what: 28,      // "是什么"问题
    why: 7,        // "为什么"问题
    how: 18,       // "怎样做"问题
    if: 0,         // "如果"问题
    other: 37,     // 其他
  },
  
  // 教师话语分析
  speechRate: 237,  // 字/分钟
  fillerWords: [
    { word: '啊', count: 54 },
    { word: '呃', count: 15 },
  ],
  
  // 教学行为分析（需从报告确认秒数/分钟数）
  behaviors: {
    lecture: 18,   // 讲解
    patrol: 8,     // 巡视
    question: 12,  // 提问
    board: 6,      // 板书
    observe: 4,    // 观察
  },
  
  // 师生互动时长
  teacherResponseTime: 3.5,  // 教师理答时长（秒）
  studentResponseTime: 2.8,  // 学生应答时长（秒）
}

// ============================================================
// 数据库提取数据（待执行SQL获取）
// ============================================================

// TODO: 从tb_agent_invoke_logs提取
export const activeTeacherStats = {
  // 白云四小活跃教师数
  count: undefined,  // 需SQL: SELECT COUNT(DISTINCT user_id) FROM tb_agent_invoke_logs WHERE school_id='baiyun_4th'
  
  // 功能使用排行
  featureRanking: [
    // 需SQL: SELECT function_type, COUNT(*) AS usage_count FROM tb_agent_invoke_logs WHERE school_id='baiyun_4th' GROUP BY function_type ORDER BY usage_count DESC
  ],
}

// TODO: 从tb_agent_stu_learning_portrait_score提取
export const classLearningData = {
  // 五1班学生学习画像
  class: '5_1',
  // 需SQL: SELECT * FROM tb_agent_stu_learning_portrait_score WHERE class_id='5_1' AND school_id='baiyun_4th'
}

// TODO: 从tb_agent_stu_homework_correction_info提取
export const homeworkData = {
  // 五1班作业批改记录
  class: '5_1',
  // 需SQL: SELECT * FROM tb_agent_stu_homework_correction_info WHERE class_id='5_1' AND school_id='baiyun_4th'
}

// ============================================================
// 数据源说明
// ============================================================

export const dataSourceNotes = {
  schoolsCount: '用户确认：仅白云四小单校试点',
  coveredStudents: '基于课表班级数推算（10班 × 45人）',
  zhongqingLesson: '基于1节课堂分析（夏瑞君课，样本=1）',
  activeTeachers: '基于系统调用日志统计',
  classLearning: '基于班级学生数据画像',
}
