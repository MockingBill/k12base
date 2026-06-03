import { motion } from 'framer-motion'
import {
  Star,
  FileText,
  CheckCircle,
  TrendingUp,
  AlertTriangle,
  Calendar,
  ClipboardList,
  FileEdit,
  Pencil,
  MessageSquare,
  ChevronRight,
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
  todoList,
} from '@/data/mockData'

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
const featureDistData = [
  { name: '智能备课', value: 35, color: COLORS.purple },
  { name: 'AI批改', value: 25, color: COLORS.green },
  { name: '学情分析', value: 20, color: COLORS.blue },
  { name: '课堂助手', value: 12, color: COLORS.orange },
  { name: '其他', value: 8, color: COLORS.gray },
]

/* ── heatmap data ── */
const students = Array.from({ length: 15 }, (_, i) => `学生${i + 1}`)
const knowledgePoints = ['知识点A', '知识点B', '知识点C', '知识点D', '知识点E', '知识点F', '知识点G', '知识点H']

const heatmapData: number[][] = Array.from({ length: 15 }, (_, row) =>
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
const weakPoints = [
  { name: '向量运算', count: 8, rate: 45 },
  { name: '三角函数', count: 6, rate: 52 },
  { name: '概率统计', count: 5, rate: 58 },
  { name: '立体几何', count: 4, rate: 61 },
  { name: '数列求和', count: 4, rate: 63 },
]

/* ── student layers data ── */
const studentLayers = [
  { name: '优秀', value: 18, count: 8 },
  { name: '良好', value: 35, count: 14 },
  { name: '合格', value: 30, count: 12 },
  { name: '待提高', value: 17, count: 7 },
]

const layerColors = [COLORS.green, COLORS.blue, COLORS.orange, COLORS.red]

/* ── learning trend data ── */
const learningTrend = [
  { month: '9月', classAvg: 78, schoolAvg: 75, districtAvg: 72 },
  { month: '10月', classAvg: 80, schoolAvg: 76, districtAvg: 73 },
  { month: '11月', classAvg: 82, schoolAvg: 78, districtAvg: 74 },
  { month: '12月', classAvg: 84, schoolAvg: 79, districtAvg: 75 },
  { month: '1月', classAvg: 85, schoolAvg: 80, districtAvg: 76 },
  { month: '2月', classAvg: 83, schoolAvg: 78, districtAvg: 74 },
]

/* ── todo icons & colors ── */
const todoMeta = [
  { icon: FileText, color: COLORS.orange, bg: '#FFFBEB', label: '待批改作业', count: 12, desc: '12份' },
  { icon: AlertTriangle, color: COLORS.red, bg: '#FEF2F2', label: '预警学生', count: 3, desc: '3人' },
  { icon: Calendar, color: COLORS.blue, bg: '#EFF6FF', label: '教研活动', count: 0, desc: '今天 15:30' },
  { icon: ClipboardList, color: COLORS.purple, bg: '#F5F3FF', label: '本周听课', count: 0, desc: '2/4' },
]

/* ── tool buttons ── */
const tools = [
  { label: '一键教案', icon: FileEdit, gradient: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)' },
  { label: '一键习题', icon: Pencil, gradient: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)' },
  { label: 'AI批改', icon: CheckCircle, gradient: 'linear-gradient(135deg, #059669 0%, #10B981 100%)' },
  { label: '智能评语', icon: MessageSquare, gradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)' },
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
                  8.5
                </span>
                <span className="text-[15px] text-[#6B7280]">小时</span>
              </div>
              <p className="text-[13px] text-[#6B7280] mt-1">
                本周已节省 / 本月累计 28 小时
              </p>
            </div>
          </div>

          {/* Right: 4 mini stat cards */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            {[
              { label: 'AI生成教案', value: personalRelief.aiGeneratedLessonPlans, unit: '份', icon: FileText, color: COLORS.purple, bg: '#F5F3FF' },
              { label: 'AI批改作业', value: personalRelief.aiGradedAssignments, unit: '份', icon: CheckCircle, color: COLORS.green, bg: '#ECFDF5' },
              { label: '最常使用', value: '智能备课', unit: '', icon: Sparkles, color: COLORS.blue, bg: '#EFF6FF' },
              { label: '使用趋势', value: '+15%', unit: '', icon: TrendingUp, color: COLORS.orange, bg: '#FFFBEB' },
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

      {/* ══════ Row 3: Heatmap + Weak Points ══════ */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 知识掌握热力图 */}
        <DashboardCard title="知识掌握热力图" extra={<span className="text-xs text-[#9CA3AF]">15名学生 x 8个知识点</span>}>
          <div className="space-y-3">
            {/* Column headers */}
            <div className="flex items-center gap-1 pl-12">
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
                  <div className="w-11 text-right text-[10px] text-[#6B7280] truncate pr-1">{student}</div>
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
                            delay: 0.6 + (rowIdx * 8 + colIdx) * 0.015,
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

      {/* ══════ Row 4: Student layers + Learning trend ══════ */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 学生分层分布 */}
        <DashboardCard title="学生分层分布" extra={<span className="text-xs text-[#9CA3AF]">总人数 42人</span>}>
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
                <span className="text-[28px] font-bold text-[#111827] font-data">42</span>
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

        {/* Right: 学情变化趋势 */}
        <DashboardCard title="学情变化趋势" extra={<span className="text-xs text-[#9CA3AF]">近6个月</span>}>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={learningTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 90]} tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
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
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>
      </div>

      {/* ══════ Row 5: Todo + Quick Tools ══════ */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left: 待办提醒 */}
        <DashboardCard
          title="待办提醒"
          extra={
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
              <span className="text-xs text-[#EF4444] font-medium">{todoList.filter((t) => !t.completed).length} 项待处理</span>
            </span>
          }
        >
          <div className="space-y-2.5">
            {todoMeta.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1, ease }}
                whileHover={{ x: 2, backgroundColor: '#FAFAFA' }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-[#F3F4F6] cursor-pointer transition-colors"
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.bg }}
                >
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-[#1F2937] font-medium">{item.label}</p>
                  <p className="text-[11px] text-[#6B7280]">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#D1D5DB] shrink-0" />
              </motion.div>
            ))}
          </div>
        </DashboardCard>

        {/* Right: 快捷工具 */}
        <DashboardCard title="快捷工具" extra={<span className="text-xs text-[#9CA3AF]">常用AI功能</span>}>
          <div className="grid grid-cols-2 gap-3 h-full">
            {tools.map((tool, i) => (
              <motion.button
                key={tool.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08, ease }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex flex-col items-center justify-center gap-2 rounded-xl text-white font-medium text-[14px] cursor-pointer border-0 shadow-card hover:shadow-elevated transition-shadow"
                style={{ background: tool.gradient, minHeight: '100px' }}
              >
                <tool.icon className="w-7 h-7" />
                <span>{tool.label}</span>
              </motion.button>
            ))}
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}
