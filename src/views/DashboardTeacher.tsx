import { motion } from 'framer-motion'
import {
  Star,
  FileText,
  CheckCircle,
  TrendingUp,
  Sparkles,
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import DashboardCard from '@/components/DashboardCard'
import {
  personalRelief,
  personalUsageStats,
  classLearningData,
} from '@/data/mockData'
import { useState } from 'react'
import { multiSubjectLessonData } from '@/data/realData'

/* ── animation helpers ── */
const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.3 + i * 0.12, ease },
  }),
}

/* ── color palette ── */
const COLORS = {
  blue: '#2563EB',
  green: '#10B981',
  purple: '#8B5CF6',
  orange: '#F59E0B',
  red: '#EF4444',
  pink: '#EC4899',
  cyan: '#06B6D4',
  gray: '#9CA3AF',
  slate: '#64748B',
}

/* ── feature distribution data ── */
const featureDistData = personalRelief.topUsedFeatures.length > 0 && personalRelief.topUsedFeatures.some(f => f.count > 0)
  ? personalRelief.topUsedFeatures.map((f, i) => ({
      name: f.name,
      value: f.count,
      color: [COLORS.purple, COLORS.green, COLORS.blue, COLORS.orange, COLORS.gray][i],
    }))
  : [
      { name: '智能备课', value: 0, color: COLORS.purple },
      { name: 'AI批改', value: 0, color: COLORS.green },
      { name: '学情分析', value: 0, color: COLORS.blue },
      { name: '课堂助手', value: 0, color: COLORS.orange },
      { name: '其他', value: 0, color: COLORS.gray },
    ]

/* ── heatmap data ── */
// 数据来源：白云四小五年级第五单元诊断报告 + 35份作业解析
const STUDENT_NAMES = [
  '余顺丽','倪梓溪','冯李扬','冯永坪','刘家乐','刘筱依','吴芋辰','吴芋龙','周坤濠',
  '孙绪灿','张恒嘉洋','彭正豪','朱梦雪','朱芸萱','李俊豪','李梦洁','杨华兴','杨馨怡',
  '林莉涵','汪梓豪','王利腾','王美琳','王雯节','罗坚悦','罗奥衡','罗娅馨晨','肖俊宸',
  '葛凯文','郑忠程','郑思奇','闵璟翊','陈学问','韩佳奇','韩荣岭晞','龙思含'
]
const KNOWLEDGE_CHAPTERS = ['分数运算', '解方程', '简便运算', '几何表面积', '应用题', '其他']

const students = STUDENT_NAMES
const knowledgePoints = classLearningData.knowledgeHeatmap.length > 0
  ? KNOWLEDGE_CHAPTERS
  : ['知识点A', '知识点B', '知识点C', '知识点D', '知识点E', '知识点F']

const heatmapData: number[][] = classLearningData.knowledgeHeatmap.length > 0
  ? Array.from({ length: STUDENT_NAMES.length }, (_, row) =>
      Array.from({ length: KNOWLEDGE_CHAPTERS.length }, (_, col) => {
        const idx = row * KNOWLEDGE_CHAPTERS.length + col
        const item = classLearningData.knowledgeHeatmap[idx]
        return item ? Math.round(item.masteryRate) : 0
      }),
    )
  : Array.from({ length: 15 }, (_, row) =>
      Array.from({ length: 8 }, (_, col) => {
        const base = 40 + Math.sin(row * 0.8 + col * 0.5) * 30
        const noise = Math.random() * 20 - 10
        return Math.min(100, Math.max(10, Math.round(base + noise)))
      }),
    )

function getHeatmapColor(value: number): string {
  if (value >= 90) return '#1E3A8A'
  if (value >= 80) return '#2563EB'
  if (value >= 70) return '#3B82F6'
  if (value >= 60) return '#60A5FA'
  if (value >= 50) return '#93C5FD'
  if (value >= 40) return '#BFDBFE'
  if (value >= 30) return '#DBEAFE'
  return '#EFF6FF'
}

/* ── weak points data ── */
const weakPoints = classLearningData.weakPointsTop5.length > 0 && classLearningData.weakPointsTop5[0].masteryRate > 0
  ? classLearningData.weakPointsTop5.map((w) => ({
      name: w.knowledgePoint,
      count: 0,
      rate: Math.round(w.masteryRate),
    }))
  : [
      { name: '暂无数据', count: 0, rate: 0 },
      { name: '暂无数据', count: 0, rate: 0 },
      { name: '暂无数据', count: 0, rate: 0 },
      { name: '暂无数据', count: 0, rate: 0 },
      { name: '暂无数据', count: 0, rate: 0 },
    ]

/* ── student layers data ── */
const studentLayers = classLearningData.studentLayers.length > 0 && classLearningData.studentLayers[0].count > 0
  ? classLearningData.studentLayers.map((s) => ({
      name: s.layer,
      value: s.percentage,
      count: s.count,
    }))
  : [
      { name: '优秀', value: 0, count: 0 },
      { name: '良好', value: 0, count: 0 },
      { name: '中等', value: 0, count: 0 },
      { name: '及格', value: 0, count: 0 },
      { name: '待努力', value: 0, count: 0 },
    ]

const layerColors = [COLORS.green, COLORS.blue, COLORS.purple, COLORS.orange, COLORS.red]

const questionColors = [COLORS.blue, COLORS.green, COLORS.orange, COLORS.red, COLORS.gray]

/* ── learning trend data ── */
const learningTrend = classLearningData.learningTrend.length > 0 && classLearningData.learningTrend[0].classAvg > 0
  ? classLearningData.learningTrend.map((t) => ({
      month: t.date,
      classAvg: t.classAvg,
      schoolAvg: t.schoolAvg > 0 ? t.schoolAvg : null,
      districtAvg: t.districtAvg > 0 ? t.districtAvg : null,
    }))
  : [
      { month: '第1周', classAvg: 0, schoolAvg: null, districtAvg: null },
    ]


/* ── custom tooltip styles ── */
const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #F3F4F6',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  fontSize: '12px',
  color: '#1F2937',
  padding: '8px 12px',
}

/* ═══════════════════════════════════════════ */
export default function DashboardTeacher() {
  const [selectedSubject, setSelectedSubject] = useState(0)
  const currentLesson = multiSubjectLessonData[selectedSubject]

  const fourDimensionData = [
    { dimension: '参与度', score: currentLesson.fourDimensions.engagement, fullMark: 100 },
    { dimension: '行为一致性', score: currentLesson.fourDimensions.consistency, fullMark: 100 },
    { dimension: '抬头率', score: currentLesson.fourDimensions.headUpRate, fullMark: 100 },
    { dimension: '活跃度', score: currentLesson.fourDimensions.activity, fullMark: 100 },
  ]

  const sceneData = [
    { name: '讲解', value: currentLesson.scenes.knowledgeExplanation, color: COLORS.blue },
    { name: '对话', value: currentLesson.scenes.teacherStudentDialogue, color: COLORS.green },
    { name: '练习', value: currentLesson.scenes.practice, color: COLORS.orange },
    { name: '其他', value: currentLesson.scenes.other ?? 0, color: COLORS.gray },
  ]

  const questionData = [
    { name: 'What', count: currentLesson.questions.what },
    { name: 'Why', count: currentLesson.questions.why },
    { name: 'How', count: currentLesson.questions.how },
    { name: 'If', count: currentLesson.questions.if },
    { name: '其他', count: currentLesson.questions.other },
  ]

  const subjectTabs = multiSubjectLessonData.map((d, i) => ({
    label: d.subject,
    teacher: d.teacher,
    index: i,
  }))

  return (
    <div className="space-y-4 pb-4">
      {/* ══════ Row 1: Hero KPI ══════ */}
      <motion.div
        custom={0}
        variants={cardVariants}
        initial="hidden"
        animate="show"
        className="bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
      >
        <div className="px-5 py-4 flex items-center justify-between gap-6">
          {/* Left: big number */}
          <div className="flex items-center gap-4 shrink-0">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)' }}
            >
              <Star className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-[42px] font-bold font-data leading-none text-[#111827]">
                  {personalRelief.weeklyReliefHours > 0 ? personalRelief.weeklyReliefHours : '—'}
                </span>
                <span className="text-[15px] text-[#6B7280]">小时</span>
              </div>
              <p className="text-[13px] text-[#6B7280] mt-1">
                本周已节省 / 本月累计 {personalRelief.weeklyReliefHours > 0 ? personalRelief.weeklyReliefHours * 4 : '—'} 小时
              </p>
            </div>
          </div>

          {/* Right: 4 mini stat cards */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            {[
              { label: 'AI生成教案', value: personalRelief.aiGeneratedLessonPlans, unit: '份', icon: FileText, color: COLORS.purple, bg: '#F5F3FF' },
              { label: 'AI批改作业', value: personalRelief.aiGradedAssignments, unit: '份', icon: CheckCircle, color: COLORS.green, bg: '#ECFDF5' },
              { label: '最常使用', value: '学情分析', unit: '', icon: Sparkles, color: COLORS.blue, bg: '#EFF6FF' },
              { label: '本周使用', value: personalUsageStats.weeklyUsageMinutes, unit: '分钟', icon: TrendingUp, color: COLORS.orange, bg: '#FFFBEB' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08, ease }}
                whileHover={{ y: -2, boxShadow: 'var(--shadow-elevated)' }}
                className="flex items-center gap-2.5 bg-[#F9FAFB] rounded-lg px-4 py-2.5 border border-[#F3F4F6] min-w-[140px]"
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.bg }}
                >
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-[11px] text-[#6B7280] leading-tight">{item.label}</p>
                  <p className="text-[15px] font-bold text-[#111827] font-data leading-tight">
                    {item.value}
                    {item.unit && <span className="text-[11px] font-normal text-[#9CA3AF] ml-0.5">{item.unit}</span>}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ══════ Row 1.5: 课堂质量分析 ══════ */}
      {/* Subject switcher */}
      <div className="flex items-center gap-2 bg-white rounded-xl border border-[#F3F4F6] shadow-card px-4 py-2">
        <span className="text-[12px] text-[#6B7280] mr-1">课堂分析科目:</span>
        {subjectTabs.map((tab) => (
          <button
            key={tab.index}
            onClick={() => setSelectedSubject(tab.index)}
            className={`px-3 py-1 rounded-full text-[12px] font-medium transition-all ${
              selectedSubject === tab.index
                ? 'bg-[#8B5CF6] text-white shadow-sm'
                : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Left: 四维度评分 */}
        <DashboardCard title="课堂质量评分" extra={<span className="text-xs text-[#9CA3AF]">{currentLesson.subject} · {currentLesson.teacher}</span>}>
          <div className="flex gap-4 h-[200px]">
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={fourDimensionData}>
                  <PolarGrid stroke="#E5E7EB" />
                  <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: '#6B7280' }} />
                  <Radar
                    name="本节课"
                    dataKey="score"
                    stroke={COLORS.purple}
                    strokeWidth={2}
                    fill={COLORS.purple}
                    fillOpacity={0.2}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`${value}`, '得分']}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="w-[140px] space-y-2.5 flex flex-col justify-center">
              {fourDimensionData.map((item, i) => (
                <div key={item.dimension} className="flex items-center gap-2">
                  <span className="text-[11px] text-[#6B7280] w-16">{item.dimension}</span>
                  <div className="flex-1 h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor:
                          item.score >= 80 ? COLORS.green :
                          item.score >= 60 ? COLORS.blue :
                          item.score >= 40 ? COLORS.orange : COLORS.red,
                      }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold w-8 text-right">{item.score}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-[#F3F4F6]">
                <div className="text-[11px] text-[#6B7280] text-center">
                  综合评分 <span className="font-bold text-[#111827] text-[14px]">
                    {(fourDimensionData.reduce((s, d) => s + d.score, 0) / fourDimensionData.length).toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Right: S-T分析 */}
        <DashboardCard title="S-T课堂分析" extra={<span className="text-xs text-[#9CA3AF]">{currentLesson.teacher} {currentLesson.date}</span>}>
          <div className="min-h-[200px] flex items-center gap-4">
            {/* S-T Circle */}
            <div className="w-[160px] shrink-0 flex flex-col items-center">
              <div className="relative w-[140px] h-[140px] rounded-full border-4 border-[#F3F4F6] overflow-hidden">
                {/* Teacher slice */}
                <motion.div
                  initial={{ clipPath: 'polygon(50% 50%, 50% 0%, 50% 0%)' }}
                  animate={{
                    clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.sin(currentLesson.stAnalysis.rt * Math.PI * 2)}% ${50 - 50 * Math.cos(currentLesson.stAnalysis.rt * Math.PI * 2)}%)`,
                  }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="absolute inset-0 bg-[#2563EB]"
                />
                {/* Student slice */}
                <motion.div
                  initial={{ clipPath: 'polygon(50% 50%, 50% 0%, 50% 0%)' }}
                  animate={{
                    clipPath: `polygon(50% 50%, ${50 + 50 * Math.sin(currentLesson.stAnalysis.rt * Math.PI * 2)}% ${50 - 50 * Math.cos(currentLesson.stAnalysis.rt * Math.PI * 2)}%, ${50 + 50 * Math.sin((currentLesson.stAnalysis.rt + currentLesson.stAnalysis.st) * Math.PI * 2)}% ${50 - 50 * Math.cos((currentLesson.stAnalysis.rt + currentLesson.stAnalysis.st) * Math.PI * 2)}%)`,
                  }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="absolute inset-0 bg-[#10B981]"
                />
                {/* Silence slice (remaining) */}
                <div className="absolute inset-0 bg-[#9CA3AF]" />
                {/* Center label */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <span className="text-[11px] font-bold text-[#111827]">{currentLesson.stAnalysis.mode}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  <span className="text-[10px] text-[#6B7280]">教师 {Math.round(currentLesson.stAnalysis.rt * 100)}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  <span className="text-[10px] text-[#6B7280]">学生 {Math.round(currentLesson.stAnalysis.st * 100)}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#9CA3AF]" />
                  <span className="text-[10px] text-[#6B7280]">沉默 {Math.round(currentLesson.stAnalysis.ch * 100)}%</span>
                </div>
              </div>
            </div>

            {/* S-T Details */}
            <div className="flex-1 space-y-3 min-w-0 overflow-hidden">
              <div className="p-3 rounded-lg bg-[#EFF6FF] overflow-hidden">
                <div className="text-[11px] text-[#6B7280]">教师行为占比 (Rt)</div>
                <div className="text-2xl font-bold text-[#2563EB] font-data">{(currentLesson.stAnalysis.rt * 100).toFixed(0)}%</div>
                <div className="text-[10px] text-[#6B7280] truncate">教师讲解、提问、板书等行为</div>
              </div>
              <div className="p-3 rounded-lg bg-[#ECFDF5] overflow-hidden">
                <div className="text-[11px] text-[#6B7280]">学生行为占比 (St)</div>
                <div className="text-2xl font-bold text-[#059669] font-data">{(currentLesson.stAnalysis.st * 100).toFixed(0)}%</div>
                <div className="text-[10px] text-[#6B7280] truncate">学生应答、讨论、练习等行为</div>
              </div>
              <div className="p-3 rounded-lg bg-[#F3F4F6] overflow-hidden">
                <div className="text-[11px] text-[#6B7280]">课堂沉默占比 (Ch)</div>
                <div className="text-2xl font-bold text-[#6B7280] font-data">{(currentLesson.stAnalysis.ch * 100).toFixed(0)}%</div>
                <div className="text-[10px] text-[#6B7280] truncate">无显著行为的时间</div>
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* ══════ Row 2: Two columns ══════ */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 使用频次趋势 */}
        <DashboardCard title="使用频次趋势" extra={<span className="text-xs text-[#9CA3AF]">近7天 (分钟)</span>}>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={personalUsageStats.trend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="usageGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={COLORS.purple} stopOpacity={0.2} />
                    <stop offset="100%" stopColor={COLORS.purple} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="minutes"
                  stroke={COLORS.purple}
                  strokeWidth={2}
                  fill="url(#usageGrad)"
                  animationDuration={1200}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        {/* Right: 功能使用分布 */}
        <DashboardCard title="功能使用分布" extra={<span className="text-xs text-[#9CA3AF]">本周占比</span>}>
          <div className="h-[260px] flex items-center">
            <div className="flex-1 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={featureDistData}
                    cx="50%"
                    cy="50%"
                    innerRadius="55%"
                    outerRadius="80%"
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={1000}
                    animationEasing="ease-out"
                  >
                    {featureDistData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`${value}%`, '占比']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="w-[140px] space-y-2 pr-2">
              {featureDistData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-[12px] text-[#1F2937] flex-1">{item.name}</span>
                  <span className="text-[12px] font-semibold text-[#111827]">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* ══════ Row 2.5: 课堂场景 + 提问分析 ══════ */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 课堂场景分布 */}
        <DashboardCard title="课堂场景分布" extra={<span className="text-xs text-[#9CA3AF]">{currentLesson.subject} · 40分钟</span>}>
          <div className="h-[240px] flex items-center">
            <div className="flex-1 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sceneData}
                    cx="50%"
                    cy="50%"
                    innerRadius="50%"
                    outerRadius="75%"
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {sceneData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`${value}分钟`, '时长']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-[120px] space-y-2 pr-2">
              {sceneData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-[12px] text-[#1F2937] flex-1">{item.name}</span>
                  <span className="text-[12px] font-semibold">{item.value}min</span>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>

        {/* Right: 四何问题 + 教师语速 */}
        <DashboardCard title="课堂提问分析" extra={<span className="text-xs text-[#9CA3AF]">{currentLesson.subject} · 总计 {currentLesson.questions.what + currentLesson.questions.why + currentLesson.questions.how + currentLesson.questions.if + currentLesson.questions.other} 题</span>}>
          <div className="h-[240px] flex flex-col">
            {/* 四何问题柱状图 */}
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={questionData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}题`, '数量']} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={28}>
                    {questionData.map((_, i) => (
                      <Cell key={i} fill={questionColors[i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* 教师语速 */}
            <div className="mt-2 pt-2 border-t border-[#F3F4F6] flex items-center justify-around">
              <div className="text-center">
                <div className="text-[11px] text-[#6B7280]">语速</div>
                <div className="text-lg font-bold text-[#111827] font-data">{currentLesson.speechRate}</div>
                <div className="text-[10px] text-[#9CA3AF]">字/分钟</div>
              </div>
              <div className="w-px h-8 bg-[#E5E7EB]" />
              <div className="text-center">
                <div className="text-[11px] text-[#6B7280]">口头禅</div>
                <div className="text-lg font-bold text-[#111827] font-data">{currentLesson.fillerWords.reduce((s, w) => s + w.count, 0)}</div>
                <div className="text-[10px] text-[#9CA3AF]">次</div>
              </div>
              <div className="w-px h-8 bg-[#E5E7EB]" />
              <div className="text-center">
                <div className="text-[11px] text-[#6B7280]">理答时长</div>
                <div className="text-lg font-bold text-[#111827] font-data">{currentLesson.teacherResponseTime}</div>
                <div className="text-[10px] text-[#9CA3AF]">秒</div>
              </div>
              <div className="w-px h-8 bg-[#E5E7EB]" />
              <div className="text-center">
                <div className="text-[11px] text-[#6B7280]">应答时长</div>
                <div className="text-lg font-bold text-[#111827] font-data">{currentLesson.studentResponseTime}</div>
                <div className="text-[10px] text-[#9CA3AF]">秒</div>
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* ══════ Row 3: Student layers + Weak Points ══════ */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 学生分层分布 */}
        <DashboardCard title="学生分层分布" extra={<span className="text-xs text-[#9CA3AF]">总人数 {studentLayers.reduce((sum, s) => sum + s.count, 0) || '—'}人</span>}>
          <div className="h-[260px] flex items-center">
            <div className="flex-1 h-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={studentLayers}
                    cx="50%"
                    cy="50%"
                    innerRadius="60%"
                    outerRadius="85%"
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={1000}
                    animationEasing="ease-out"
                  >
                    {studentLayers.map((_, idx) => (
                      <Cell key={idx} fill={layerColors[idx]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(_, __, payload: any) => [`${payload?.payload?.count}人 (${payload?.value}%)`, payload?.name]}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[28px] font-bold text-[#111827] font-data">{studentLayers.reduce((sum, s) => sum + s.count, 0) || '—'}</span>
                <span className="text-[11px] text-[#6B7280]">人</span>
              </div>
            </div>
            {/* Legend */}
            <div className="w-[100px] space-y-2.5 pr-2">
              {studentLayers.map((item, idx) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: layerColors[idx] }} />
                  <span className="text-[12px] text-[#1F2937] flex-1">{item.name}</span>
                  <span className="text-[12px] font-semibold text-[#111827]">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>

        {/* Right: 薄弱知识点 TOP5 */}
        <DashboardCard title="薄弱知识点 TOP5" extra={<span className="text-xs text-[#EF4444] font-medium">需关注</span>}>
          <div className="space-y-3">
            {weakPoints.map((wp, i) => (
              <motion.div
                key={wp.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1, ease }}
                className="flex items-center gap-3"
              >
                {/* Rank number */}
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                  style={{
                    backgroundColor: i === 0 ? COLORS.red : i === 1 ? COLORS.orange : i === 2 ? COLORS.purple : COLORS.blue,
                  }}
                >
                  {i + 1}
                </span>
                {/* Name */}
                <span className="text-[13px] text-[#1F2937] w-24 shrink-0 truncate">{wp.name}</span>
                {/* Student count */}
                <span className="text-[11px] text-[#6B7280] w-20 shrink-0">{wp.count}人掌握不足</span>
                {/* Mini progress bar */}
                <div className="flex-1 h-4 bg-[#F9FAFB] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${wp.rate}%` }}
                    transition={{ duration: 0.8, delay: 0.6 + i * 0.1, ease }}
                    className="h-full rounded-full flex items-center justify-end pr-1.5"
                    style={{
                      backgroundColor:
                        i === 0
                          ? COLORS.red
                          : i === 1
                            ? COLORS.orange
                            : i === 2
                              ? COLORS.purple
                              : COLORS.blue,
                    }}
                  >
                    <span className="text-[9px] text-white font-medium">{wp.rate}%</span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* ══════ Row 4: Heatmap + Learning trend ══════ */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 知识掌握热力图 */}
        <DashboardCard title="知识掌握热力图" extra={<span className="text-xs text-[#9CA3AF]">35名学生 x 6个知识点</span>}>
          <style>{`
            .heatmap-scroll::-webkit-scrollbar { width: 4px; }
            .heatmap-scroll::-webkit-scrollbar-track { background: transparent; }
            .heatmap-scroll::-webkit-scrollbar-thumb { background: #D1D5DB; border-radius: 4px; }
            .heatmap-scroll::-webkit-scrollbar-thumb:hover { background: #9CA3AF; }
          `}</style>
          <div className="space-y-3 max-h-[300px] overflow-y-auto heatmap-scroll pr-1">
            {/* Column headers */}
            <div className="flex items-center gap-1 pl-16">
              {knowledgePoints.map((kp) => (
                <div key={kp} className="flex-1 text-center text-[10px] text-[#6B7280] truncate">
                  {kp}
                </div>
              ))}
            </div>
            {/* Heatmap grid */}
            <div className="space-y-1">
              {students.map((student, rowIdx) => (
                <div key={student} className="flex items-center gap-1">
                  <div className="w-14 text-right text-[10px] text-[#6B7280] truncate pr-1">{student}</div>
                  <div className="flex-1 flex gap-1">
                    {knowledgePoints.map((_, colIdx) => {
                      const value = heatmapData[rowIdx][colIdx]
                      return (
                        <motion.div
                          key={colIdx}
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.6 + (rowIdx * 6 + colIdx) * 0.015,
                            ease,
                          }}
                          className="flex-1 h-6 rounded-sm cursor-pointer relative group"
                          style={{ backgroundColor: getHeatmapColor(value) }}
                        >
                          {/* Tooltip on hover */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-10 whitespace-nowrap">
                            <div className="bg-[#111827] text-white text-[11px] rounded-md px-2 py-1 shadow-lg">
                              {student} · {knowledgePoints[colIdx]}: {value}%
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
            {/* Legend */}
            <div className="flex items-center justify-center gap-4 pt-2">
              <span className="text-[10px] text-[#6B7280]">低掌握</span>
              <div className="flex gap-0.5">
                {[10, 30, 40, 50, 60, 70, 80, 90].map((v) => (
                  <div key={v} className="w-5 h-3 rounded-sm" style={{ backgroundColor: getHeatmapColor(v) }} />
                ))}
              </div>
              <span className="text-[10px] text-[#6B7280]">高掌握</span>
            </div>
          </div>
        </DashboardCard>

        {/* Right: 学情变化趋势 */}
        <DashboardCard title="学情变化趋势" extra={<span className="text-xs text-[#9CA3AF]">近6周</span>}>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={learningTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis domain={['auto', 'auto']} tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                  iconType="circle"
                  iconSize={8}
                />
                <Line
                  type="monotone"
                  dataKey="classAvg"
                  name="班级平均"
                  stroke={COLORS.blue}
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: COLORS.blue }}
                  activeDot={{ r: 6 }}
                  animationDuration={1200}
                />
                {learningTrend.some((d: any) => d.schoolAvg !== null && d.schoolAvg !== undefined) && (
                  <Line
                    type="monotone"
                    dataKey="schoolAvg"
                    name="本校平均"
                    stroke={COLORS.green}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ r: 3, fill: COLORS.green }}
                    animationDuration={1200}
                    animationBegin={200}
                  />
                )}
                {learningTrend.some((d: any) => d.districtAvg !== null && d.districtAvg !== undefined) && (
                  <Line
                    type="monotone"
                    dataKey="districtAvg"
                    name="区平均"
                    stroke={COLORS.gray}
                    strokeWidth={2}
                    strokeDasharray="3 3"
                    dot={{ r: 3, fill: COLORS.gray }}
                    animationDuration={1200}
                    animationBegin={400}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>
      </div>

      {/* Row 5 removed: 待办提醒 + 快捷工具 已删除 */}
    </div>
  )
}
