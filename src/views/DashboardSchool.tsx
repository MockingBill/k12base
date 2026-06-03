import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  Legend,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts'
import {
  Users,
  Clock,
  TrendingUp,
  Zap,
  Target,
  Award,
  MessageCircle,
  ChevronUp,
  ChevronDown,
  Minus,
  Activity,
  Server,
  Wifi,
  BarChart3,
  BookOpen,
  Sparkles,
} from 'lucide-react'

import KpiCard from '@/components/KpiCard'
import BarRanking from '@/components/BarRanking'
import {
  schoolMetrics,
  schoolFeatureRanking,
  subjectDistribution,
  gradeDistribution,
  weeklyActiveTeachers,
  reliefTrend,
  schoolEfficiencyData,
  globalMetrics,
} from '@/data/mockData'

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */
const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.3 + i * 0.12, ease },
  }),
}

/* ------------------------------------------------------------------ */
/*  Extra mock data (component-local)                                  */
/* ------------------------------------------------------------------ */
const FEATURE_DATA = schoolFeatureRanking.length > 0 && schoolFeatureRanking[0].usage > 0
  ? schoolFeatureRanking.map((f) => ({ name: f.name, value: f.usage }))
  : [
      { name: '智能备课', value: 0 },
      { name: 'AI批改', value: 0 },
      { name: '学情分析', value: 0 },
      { name: '课堂助手', value: 0 },
      { name: '个性化练习', value: 0 },
    ]

const SUBJECT_PIE_DATA = subjectDistribution.length > 0
  ? (() => {
      const total = subjectDistribution.reduce((sum, s) => sum + s.teacherCount, 0)
      return subjectDistribution.map((s) => ({
        name: s.subject,
        value: total > 0 ? Math.round((s.teacherCount / total) * 100) : 0,
      }))
    })()
  : [
      { name: '语文', value: 29 },
      { name: '数学', value: 29 },
      { name: '道德与法治', value: 25 },
      { name: '英语', value: 9 },
      { name: '音乐', value: 8 },
    ]

const PIE_COLORS = ['#2563EB', '#10B981', '#8B5CF6', '#F59E0B', '#EC4899', '#06B6D4']

const WEEKLY_TEACHER_COUNTS = weeklyActiveTeachers.length > 0
  ? weeklyActiveTeachers.map((w) => ({ week: w.week, count: w.rate }))
  : [{ week: 'W1', count: 0 }]

const GRADE_BAR_DATA = gradeDistribution.length > 0
  ? gradeDistribution.map((g) => ({ grade: g.grade, usage: g.aiUsageRate || 0 }))
  : [
      { grade: '一年级', usage: 0 },
      { grade: '二年级', usage: 0 },
      { grade: '三年级', usage: 0 },
      { grade: '四年级', usage: 0 },
      { grade: '五年级', usage: 0 },
      { grade: '六年级', usage: 0 },
    ]

const RELIEF_TREND = reliefTrend.length > 0
  ? reliefTrend.map((r) => ({ month: r.week, value: r.hours }))
  : [
      { month: '第1周', value: 4.2 },
      { month: '第2周', value: 4.8 },
      { month: '第3周', value: 5.1 },
      { month: '第4周', value: 5.5 },
    ]

const EFFICIENCY_TREND = [
  { month: '第1周', score: 68 },
  { month: '第2周', score: 71 },
  { month: '第3周', score: 73 },
  { month: '第4周', score: 75 },
  { month: '第5周', score: 76 },
  { month: '第6周', score: 76.1 },
]

const TEACHER_VOICES = [
  {
    comment: '夏瑞君老师的道法课AI分析已完成，课堂参与度72.8%，语文课S-T为混合型',
    teacher: '夏老师',
    subject: '道德与法治',
    avatar: '夏',
  },
  {
    comment: '杨晓玲老师的数学课参与度82.0%，S-T分析为混合型，提问以What为主',
    teacher: '杨老师',
    subject: '数学',
    avatar: '杨',
  },
  {
    comment: '马丽娜老师的英语课参与度83.6%，小组学习场景抬头率达96.7%',
    teacher: '马老师',
    subject: '英语',
    avatar: '马',
  },
  {
    comment: '陈云春老师的音乐课S-T为练习型，学生行为占比79%，课堂氛围活跃',
    teacher: '陈老师',
    subject: '音乐',
    avatar: '陈',
  },
  {
    comment: '彭钰雯老师的二年级课堂已接入系统，学情分析帮助了解学生掌握情况',
    teacher: '彭老师',
    subject: '语文',
    avatar: '彭',
  },
]

const REGION_RANKINGS = [
  { category: '使用率排名', rank: 1, total: 1, change: 0, trend: 'stable' as const },
  { category: '减负成效排名', rank: 1, total: 1, change: 0, trend: 'stable' as const },
  { category: '满意度排名', rank: 1, total: 1, change: 0, trend: 'stable' as const },
]

const RADAR_DATA = [
  { dimension: 'AI使用率', school: 0, district: 0, province: 0 },
  { dimension: '减负效果', school: 0, district: 0, province: 0 },
  { dimension: '教学增效', school: 0, district: 0, province: 0 },
  { dimension: '满意度', school: 0, district: 0, province: 0 },
  { dimension: '稳定性', school: 0, district: 0, province: 0 },
  { dimension: '渗透率', school: 0, district: 0, province: 0 },
]

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

/** Ranking medal card */
function RankingCard({
  category,
  rank,
  total,
  change,
  trend,
  index,
}: {
  category: string
  rank: number
  total: number
  change: number
  trend: 'up' | 'stable' | 'down'
  index: number
}) {
  const medalColors: Record<number, { bg: string; text: string; ring: string }> = {
    1: { bg: '#FEF3C7', text: '#D97706', ring: '#F59E0B' },
    2: { bg: '#F3F4F6', text: '#6B7280', ring: '#9CA3AF' },
    3: { bg: '#FFF7ED', text: '#C2410C', ring: '#F97316' },
  }
  const medal = medalColors[rank] || { bg: '#F9FAFB', text: '#6B7280', ring: '#E5E7EB' }

  return (
    <motion.div
      custom={index}
      variants={cardVariant}
      initial="hidden"
      animate="show"
      className="flex items-center gap-4 p-4 rounded-xl border border-[#F3F4F6] bg-white shadow-card hover:shadow-elevated transition-shadow duration-200"
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold font-data shrink-0"
        style={{ backgroundColor: medal.bg, color: medal.text, boxShadow: `0 0 0 3px ${medal.ring}30` }}
      >
        {rank}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] text-[#6B7280] font-medium">{category}</div>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-2xl font-bold font-data text-[#111827]">第 {rank} 名</span>
          <span className="text-xs text-[#9CA3AF]">/{total}校</span>
        </div>
        {change !== 0 && (
          <div
            className={`flex items-center gap-0.5 text-xs font-medium mt-1 ${
              trend === 'up' ? 'text-[#10B981]' : trend === 'down' ? 'text-[#EF4444]' : 'text-[#6B7280]'
            }`}
          >
            {trend === 'up' ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>↑{change} 较上月</span>
              </>
            ) : trend === 'down' ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>↓{change} 较上月</span>
              </>
            ) : (
              <>
                <Minus className="w-3 h-3" />
                <span>持平</span>
              </>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

/** Rotating teacher voice card */
function TeacherVoiceCard() {
  const [idx, setIdx] = useState(0)

  const next = useCallback(() => {
    setIdx((p) => (p + 1) % TEACHER_VOICES.length)
  }, [])

  useEffect(() => {
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next])

  const voice = TEACHER_VOICES[idx]
  const avatarColors = ['#2563EB', '#10B981', '#8B5CF6', '#F59E0B', '#EC4899']
  const avatarBg = avatarColors[idx % avatarColors.length]

  return (
    <div className="h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-[#8B5CF6]" />
          <span className="text-sm font-semibold text-[#111827]">教师心声</span>
        </div>
        <div className="flex items-center gap-1">
          {TEACHER_VOICES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === idx ? 'bg-[#8B5CF6] w-4' : 'bg-[#E5E7EB]'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease }}
          className="flex-1 flex flex-col justify-center items-center text-center px-4"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-white mb-4"
            style={{ backgroundColor: avatarBg, boxShadow: `0 0 16px ${avatarBg}40` }}
          >
            {voice.avatar}
          </div>
          <p className="text-[15px] text-[#1F2937] font-medium leading-relaxed mb-3">
            &ldquo;{voice.comment}&rdquo;
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#111827]">{voice.teacher}</span>
            <span className="text-xs text-[#9CA3AF]">{voice.subject}教师</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function DashboardSchool() {
  return (
    <div className="w-full space-y-4 pb-4">
      {/* ========== ROW 1: 3 KPI Cards ========== */}
      <div className="grid grid-cols-3 gap-4">
        <KpiCard
          label="使用教师"
          value={schoolMetrics.activeTeachers > 0 ? `${schoolMetrics.activeTeachers}/${schoolMetrics.totalTeachers}` : '—'}
          unit={schoolMetrics.activeTeachers > 0 ? `(${((schoolMetrics.activeTeachers / schoolMetrics.totalTeachers) * 100).toFixed(1)}%)` : ''}
          icon="teacher"
          index={0}
          note="基于系统调用日志"
        />
        <KpiCard
          label="覆盖班级"
          value={9}
          unit="个"
          icon="school"
          index={1}
          note="基于课表统计"
        />
        <KpiCard
          label="覆盖学生"
          value={globalMetrics.coveredStudents > 0 ? `${globalMetrics.coveredStudents}/${schoolMetrics.totalStudents}` : '—'}
          unit={globalMetrics.coveredStudents > 0 ? `(${((globalMetrics.coveredStudents / schoolMetrics.totalStudents) * 100).toFixed(1)}%)` : ''}
          icon="satisfaction"
          index={2}
          note="基于课表班级数推算"
        />
      </div>

      {/* ========== ROW 2: Feature Ranking + Subject Pie ========== */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left: Feature Ranking (~55%) */}
        <motion.div
          custom={4}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="col-span-7 bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#F3F4F6]">
            <h3 className="text-[15px] font-semibold text-[#111827]">本校各功能使用排名</h3>
            <span className="text-xs text-[#9CA3AF]">本周数据</span>
          </div>
          <div className="p-5">
            <BarRanking
              data={FEATURE_DATA.map((d, i) => ({
                ...d,
                color: PIE_COLORS[i % PIE_COLORS.length],
              }))}
              unit="%"
              index={0}
            />
          </div>
        </motion.div>

        {/* Right: Subject Distribution (~45%) */}
        <motion.div
          custom={5}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="col-span-5 bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#F3F4F6]">
            <h3 className="text-[15px] font-semibold text-[#111827]">学科使用分布</h3>
            <span className="text-xs text-[#9CA3AF]">覆盖学科占比</span>
          </div>
          <div className="p-5 flex items-center gap-4">
            <div className="w-[55%] h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={SUBJECT_PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                    animationBegin={0}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  >
                    {SUBJECT_PIE_DATA.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: '1px solid #F3F4F6',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [`${value}%`, '占比']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2.5">
              {SUBJECT_PIE_DATA.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.4, ease }}
                  className="flex items-center gap-2"
                >
                  <span
                    className="w-3 h-3 rounded-sm shrink-0"
                    style={{ backgroundColor: PIE_COLORS[i] }}
                  />
                  <span className="text-[13px] text-[#1F2937] flex-1">{item.name}</span>
                  <span className="text-[13px] font-semibold font-data text-[#111827]">
                    {item.value}%
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ========== ROW 3: 减负成效 + 教学增效 ========== */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 减负成效 */}
        <motion.div
          custom={6}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#10B981]" />
              <h3 className="text-[15px] font-semibold text-[#111827]">本校减负成效</h3>
            </div>
            <span className="text-xs text-[#9CA3AF]">本月累计</span>
          </div>
          <div className="p-5 space-y-5">
            {/* Top stats row */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg bg-[#ECFDF5]">
                <div className="text-xs text-[#6B7280] mb-1">平均减负</div>
                <div className="text-xl font-bold font-data text-[#059669]">5.5</div>
                <div className="text-[10px] text-[#10B981] mt-1">小时/周</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#EFF6FF]">
                <div className="text-xs text-[#6B7280] mb-1">备课效率</div>
                <div className="text-xl font-bold font-data text-[#2563EB]">—</div>
                <div className="text-[10px] text-[#3B82F6] mt-1">数据采集中</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#F5F3FF]">
                <div className="text-xs text-[#6B7280] mb-1">批改效率</div>
                <div className="text-xl font-bold font-data text-[#7C3AED]">35</div>
                <div className="text-[10px] text-[#8B5CF6] mt-1">份/周</div>
              </div>
            </div>

            {/* Comparison bar */}
            <div className="flex items-center gap-4 p-4 rounded-lg bg-[#F9FAFB]">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#6B7280]">本月累计减负</span>
                  <span className="text-xs text-[#9CA3AF] font-medium">试点阶段</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-data text-[#111827]">22</span>
                  <span className="text-sm text-[#9CA3AF]">小时</span>
                </div>
              </div>
              <div className="w-px h-12 bg-[#E5E7EB]" />
              <div className="flex-1">
                <div className="text-xs text-[#6B7280] mb-2">区域均值</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-data text-[#6B7280]">5.5</span>
                  <span className="text-sm text-[#9CA3AF]">小时/周</span>
                </div>
              </div>
            </div>

            {/* Relief trend mini chart */}
            <div>
              <div className="text-xs text-[#6B7280] mb-2">减负趋势</div>
              <div className="h-[80px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={RELIEF_TREND}>
                    <defs>
                      <linearGradient id="reliefGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#10B981"
                      strokeWidth={2}
                      fill="url(#reliefGrad)"
                      animationDuration={1200}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: 教学增效 */}
        <motion.div
          custom={7}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#F59E0B]" />
              <h3 className="text-[15px] font-semibold text-[#111827]">教学增效看板</h3>
            </div>
            <span className="text-xs text-[#9CA3AF]">本周数据</span>
          </div>
          <div className="p-5 space-y-5">
            {/* Top stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg bg-[#FFFBEB]">
                <div className="text-xs text-[#6B7280] mb-1">课堂互动率</div>
                <div className="text-xl font-bold font-data text-[#D97706]">{schoolEfficiencyData.interactionRateIncrease || '—'}</div>
                <div className="text-[10px] text-[#F59E0B] mt-1">{schoolEfficiencyData.interactionRateIncrease > 0 ? '%' : '数据采集中'}</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#ECFDF5]">
                <div className="text-xs text-[#6B7280] mb-1">薄弱改善率</div>
                <div className="text-xl font-bold font-data text-[#059669]">{schoolEfficiencyData.weakPointImprovementRate || '—'}</div>
                <div className="text-[10px] text-[#10B981] mt-1">{schoolEfficiencyData.weakPointImprovementRate > 0 ? '%' : '数据采集中'}</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#F5F3FF]">
                <div className="text-xs text-[#6B7280] mb-1">个性化覆盖率</div>
                <div className="text-xl font-bold font-data text-[#7C3AED]">{schoolEfficiencyData.personalizedLearningCoverage || '—'}</div>
                <div className="text-[10px] text-[#8B5CF6] mt-1">{schoolEfficiencyData.personalizedLearningCoverage > 0 ? '%' : '数据采集中'}</div>
              </div>
            </div>

            {/* Sparkline */}
            <div className="p-4 rounded-lg bg-[#F9FAFB]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-[#6B7280]">学业水平变化趋势</span>
                <span className="text-[10px] text-[#9CA3AF] font-medium flex items-center gap-0.5">
                  数据采集中
                </span>
              </div>
              <div className="h-[100px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={EFFICIENCY_TREND}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[65, 90]} tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} width={35} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        border: '1px solid #F3F4F6',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                        fontSize: 12,
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#2563EB"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: '#2563EB', strokeWidth: 0 }}
                      activeDot={{ r: 5, fill: '#2563EB', strokeWidth: 2, stroke: '#fff' }}
                      animationDuration={1200}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Extra stats */}
            <div className="flex items-center gap-6 px-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#2563EB]" />
                <span className="text-xs text-[#6B7280]">学情分析覆盖</span>
                <span className="text-sm font-bold font-data text-[#111827]">{schoolEfficiencyData.learningAnalysisCoverage}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#10B981]" />
                <span className="text-xs text-[#6B7280]">个性化覆盖</span>
                <span className="text-sm font-bold font-data text-[#111827]">{schoolEfficiencyData.personalizedLearningCoverage}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ========== ROW 4: Weekly Active Trend + Grade Distribution ========== */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: Weekly Active Teachers */}
        <motion.div
          custom={8}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#2563EB]" />
              <h3 className="text-[15px] font-semibold text-[#111827]">教师周活跃趋势</h3>
            </div>
            <span className="text-xs text-[#10B981] font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              活跃率 {schoolMetrics.aiUsageRate}%
            </span>
          </div>
          <div className="p-5">
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_TEACHER_COUNTS} barSize={28}>
                  <defs>
                    <linearGradient id="teacherBarGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 12, fill: '#9CA3AF' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#9CA3AF' }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 8]}
                    width={35}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: '1px solid #F3F4F6',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [`${value}人`, '活跃教师']}
                  />
                  <Bar
                    dataKey="count"
                    fill="url(#teacherBarGrad)"
                    radius={[6, 6, 0, 0]}
                    animationDuration={1200}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Right: Grade Distribution */}
        <motion.div
          custom={9}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#8B5CF6]" />
              <h3 className="text-[15px] font-semibold text-[#111827]">年级使用分布</h3>
            </div>
            <span className="text-xs text-[#9CA3AF]">AI功能渗透率</span>
          </div>
          <div className="p-5">
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={GRADE_BAR_DATA}
                  layout="vertical"
                  barSize={22}
                  margin={{ left: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fontSize: 12, fill: '#9CA3AF' }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                  />
                  <YAxis
                    type="category"
                    dataKey="grade"
                    tick={{ fontSize: 13, fill: '#1F2937', fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                    width={45}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: '1px solid #F3F4F6',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      fontSize: 12,
                    }}
                    formatter={(value: number) => [`${value}%`, '渗透率']}
                  />
                  <Bar
                    dataKey="usage"
                    radius={[0, 6, 6, 0]}
                    animationDuration={1200}
                  >
                    {GRADE_BAR_DATA.map((_, i) => (
                      <Cell
                        key={i}
                        fill={['#2563EB', '#10B981', '#8B5CF6', '#F59E0B', '#EC4899'][i]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ========== ROW 5: Region Rankings + Teacher Voices ========== */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: Region Rankings */}
        <motion.div
          custom={10}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#F59E0B]" />
              <h3 className="text-[15px] font-semibold text-[#111827]">区域排名</h3>
            </div>
            <span className="text-xs text-[#EF4444] font-medium">试点阶段，排名数据待积累</span>
          </div>
          <div className="p-5 space-y-3">
            {REGION_RANKINGS.map((r, i) => (
              <RankingCard
                key={r.category}
                category={r.category}
                rank={r.rank}
                total={r.total}
                change={r.change}
                trend={r.trend}
                index={i}
              />
            ))}

            {/* Mini radar comparison */}
            <div className="pt-3 border-t border-[#F3F4F6]">
              <div className="text-xs text-[#6B7280] mb-2 text-center">多维度对比 — 本校（试点阶段，无区域对比数据）</div>
              <div className="h-[160px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={RADAR_DATA}>
                    <PolarGrid stroke="#E5E7EB" />
                    <PolarAngleAxis
                      dataKey="dimension"
                      tick={{ fontSize: 10, fill: '#6B7280' }}
                    />
                    <Radar
                      name="本校"
                      dataKey="school"
                      stroke="#8B5CF6"
                      strokeWidth={2}
                      fill="#8B5CF6"
                      fillOpacity={0.2}
                      animationDuration={1200}
                    />
                    <Radar
                      name="区域均值"
                      dataKey="district"
                      stroke="#9CA3AF"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      fill="#9CA3AF"
                      fillOpacity={0.08}
                      animationDuration={1200}
                    />
                    <Legend
                      iconSize={8}
                      wrapperStyle={{ fontSize: 11 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        border: '1px solid #F3F4F6',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                        fontSize: 12,
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Teacher Voices */}
        <motion.div
          custom={11}
          variants={cardVariant}
          initial="hidden"
          animate="show"
          className="bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden"
        >
          <div className="px-5 py-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#EC4899]" />
              <h3 className="text-[15px] font-semibold text-[#111827]">教师心声</h3>
            </div>
          </div>
          <div className="p-5" style={{ height: '380px' }}>
            <TeacherVoiceCard />
          </div>
        </motion.div>
      </div>

      {/* ========== BOTTOM STRIP: System Status ========== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0, ease }}
        className="flex items-center justify-center gap-8 py-3 px-6 rounded-xl"
        style={{
          background: 'linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)',
        }}
      >
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-white/90" />
          <span className="text-[13px] text-white/80 font-medium">服务可用性</span>
          <span className="text-[15px] text-white font-bold font-data">99.97%</span>
        </div>
        <div className="w-px h-4 bg-white/30" />
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-white/90" />
          <span className="text-[13px] text-white/80 font-medium">平均响应</span>
          <span className="text-[15px] text-white font-bold font-data">42ms</span>
        </div>
        <div className="w-px h-4 bg-white/30" />
        <div className="flex items-center gap-2">
          <Wifi className="w-4 h-4 text-white/90" />
          <span className="text-[13px] text-white/80 font-medium">今日调用</span>
          <span className="text-[15px] text-white font-bold font-data">35</span>
        </div>
        <div className="w-px h-4 bg-white/30" />
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="text-[13px] text-white/90 font-medium">系统运行正常</span>
        </div>
      </motion.div>
    </div>
  )
}
