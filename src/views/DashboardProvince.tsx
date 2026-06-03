import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  Star,
  TrendingUp,
  ThumbsUp,
  CheckCircle2,
  Server,
  Zap,
  Activity,
} from 'lucide-react'
import KpiCard from '@/components/KpiCard'
import DashboardCard from '@/components/DashboardCard'
import GaugeChart from '@/components/GaugeChart'
import BarRanking from '@/components/BarRanking'
import {
  globalMetrics,
  districtCoverage,
  schoolTypeDistribution,
  featureUsageRanking,
  dailyAiCalls,
  weeklyActiveRate,
  usageTimeDistribution,
  topReliefFeatures,
  reliefTrend,
  aiTutoringTrend,
  satisfactionGauge,
  npsGauge,
  topPraisedFeatures,
  featuredComments,
  systemStatus,
  responseTimeTrend,
  peakConcurrencyTrend,
  npsDistribution,
} from '@/data/mockData'

const COLORS = ['#2563EB', '#10B981', '#8B5CF6', '#F59E0B', '#EC4899', '#06B6D4']

export default function DashboardProvince() {
  const [commentIndex, setCommentIndex] = useState(0)

  // Auto-rotate comments
  useEffect(() => {
    const timer = setInterval(() => {
      setCommentIndex((prev) => (prev + 1) % featuredComments.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const formatNumber = (n: number) => n.toLocaleString('zh-CN')

  // Heat map color based on coverage
  const getHeatColor = (coverage: number) => {
    if (coverage >= 90) return '#1E40AF'
    if (coverage >= 80) return '#3B82F6'
    if (coverage >= 70) return '#60A5FA'
    if (coverage >= 60) return '#93C5FD'
    return '#BFDBFE'
  }

  return (
    <div className="space-y-4 pb-4">
      {/* Row 1: 4 KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <KpiCard
          label="覆盖学校数"
          value={formatNumber(globalMetrics.schoolsCount)}
          unit="所"
          trend={5.2}
          icon="school"
          index={0}
        />
        <KpiCard
          label="活跃教师数"
          value={`${(globalMetrics.activeTeachers / 10000).toFixed(1)}万`}
          unit="人"
          trend={8.7}
          icon="teacher"
          index={1}
        />
        <KpiCard
          label="覆盖学生数"
          value={123}
          unit="人"
          trend={6.3}
          icon="relief"
          index={2}
        />
        <KpiCard
          label="AI减负总时长"
          value={3567}
          unit="小时"
          trend={12.3}
          icon="satisfaction"
          index={3}
        />
      </div>

      {/* Row 2: Coverage Heatmap + System Status */}
      <div className="grid grid-cols-2 gap-4">
        {/* Coverage Heatmap Card */}
        <DashboardCard
          title="系统覆盖情况"
          index={0}
          extra={
            <span className="text-xs text-[#6B7280]">
              覆盖学生 <span className="font-semibold text-[#111827]">{formatNumber(globalMetrics.coveredStudents)}</span> 人
            </span>
          }
        >
          <div className="flex gap-4">
            {/* Heatmap Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-3 gap-2">
                {districtCoverage.map((d, i) => (
                  <motion.div
                    key={d.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="relative rounded-lg p-3 text-white cursor-default group"
                    style={{ backgroundColor: getHeatColor(d.coverage*100) }}
                  >
                    <div className="text-sm font-semibold">{d.name}</div>
                    <div className="text-lg font-bold font-data">{d.coverage}%</div>
                    <div className="text-[10px] opacity-90">{d.schools}所学校</div>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#111827] text-white text-xs rounded-lg p-2 whitespace-nowrap z-10 shadow-lg">
                      <div className="font-medium">{d.name}</div>
                      <div>学校: {d.schools}所</div>
                      <div>教师: {formatNumber(d.teachers)}人</div>
                      <div>学生: {formatNumber(d.students)}人</div>
                      <div>覆盖率: {d.coverage}%</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            {/* School Type Pie */}
            <div className="w-[200px] flex flex-col items-center">
              <ResponsiveContainer width={180} height={140}>
                <PieChart>
                  <Pie
                    data={schoolTypeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={2}
                    dataKey="percentage"
                    animationBegin={0}
                    animationDuration={1000}
                  >
                    {schoolTypeDistribution.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => `${value}%`}
                    contentStyle={{
                      fontSize: 12,
                      borderRadius: 8,
                      border: '1px solid #E5E7EB',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-1">
                {schoolTypeDistribution.map((s, i) => (
                  <div key={s.type} className="flex items-center gap-1">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: COLORS[i % COLORS.length] }}
                    />
                    <span className="text-[10px] text-[#6B7280]">
                      {s.type} {s.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* System Status Card */}
        <DashboardCard
          title="系统运行状态"
          index={1}
          extra={
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse-dot" />
              <span className="text-xs text-[#10B981] font-medium">运行正常</span>
            </div>
          }
        >
          <div className="flex gap-4">
            {/* Availability Gauge */}
            <div className="w-[140px] shrink-0">
              <GaugeChart
                value={systemStatus.availability}
                max={100}
                size={130}
                color="#10B981"
                label="服务可用性"
                suffix="%"
              />
            </div>
            {/* Charts */}
            <div className="flex-1 space-y-3">
              {/* Response Time */}
              <div>
                <div className="text-[11px] text-[#6B7280] mb-1">近7天平均响应时间 (ms)</div>
                <ResponsiveContainer width="100%" height={70}>
                  <LineChart data={responseTimeTrend}>
                    <Line
                      type="monotone"
                      dataKey="time"
                      stroke="#2563EB"
                      strokeWidth={2}
                      dot={{ r: 3, fill: '#2563EB' }}
                      animationDuration={1000}
                    />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ fontSize: 11, borderRadius: 8 }}
                      formatter={(v: number) => [`${v}ms`, '响应时间']}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {/* Peak Concurrency */}
              <div>
                <div className="text-[11px] text-[#6B7280] mb-1">近7天并发峰值</div>
                <ResponsiveContainer width="100%" height={70}>
                  <BarChart data={peakConcurrencyTrend}>
                    <Bar
                      dataKey="value"
                      fill="#8B5CF6"
                      radius={[3, 3, 0, 0]}
                      animationDuration={600}
                    />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ fontSize: 11, borderRadius: 8 }}
                      formatter={(v: number) => [formatNumber(v), '并发']}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Row 3: AI Usage Activity + Relief Effectiveness */}
      <div className="grid grid-cols-2 gap-4">
        {/* AI Usage Activity */}
        <DashboardCard title="AI使用活跃情况" index={0}>
          <div className="space-y-4">
            {/* Feature Ranking */}
            <BarRanking
              data={featureUsageRanking.map((f) => ({
                name: f.name,
                value: f.usage,
                color: f.color,
              }))}
              maxValue={100}
              unit="%"
              index={0}
            />

            {/* Daily Calls Trend */}
            <div className="mt-4 pt-4 border-t border-[#F3F4F6]">
              <div className="text-[12px] text-[#6B7280] mb-2">日均AI调用次数趋势 (近30天)</div>
              <ResponsiveContainer width="100%" height={120}>
                <AreaChart data={dailyAiCalls}>
                  <defs>
                    <linearGradient id="callsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                    axisLine={false}
                    tickLine={false}
                    interval={4}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{ fontSize: 11, borderRadius: 8 }}
                    formatter={(v: number) => [formatNumber(v), '调用次数']}
                  />
                  <Area
                    type="monotone"
                    dataKey="calls"
                    stroke="#2563EB"
                    strokeWidth={2}
                    fill="url(#callsGradient)"
                    animationDuration={1000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Weekly Active Rate + Hourly Distribution */}
            <div className="flex gap-4 mt-2 pt-2 border-t border-[#F3F4F6]">
              <div className="w-[140px] shrink-0">
                <div className="text-[11px] text-[#6B7280] mb-1 text-center">教师周活跃率</div>
                <GaugeChart
                  value={weeklyActiveRate}
                  max={100}
                  size={120}
                  color="#8B5CF6"
                  suffix="%"
                />
              </div>
              <div className="flex-1">
                <div className="text-[11px] text-[#6B7280] mb-2">使用时段分布</div>
                <div className="flex items-end gap-[2px] h-16">
                  {usageTimeDistribution.map((h) => (
                    <div
                      key={h.hour}
                      className="flex-1 rounded-t-sm transition-all duration-300"
                      style={{
                        height: `${(h.value / 100) * 100}%`,
                        backgroundColor:
                          h.value > 70
                            ? '#2563EB'
                            : h.value > 40
                            ? '#60A5FA'
                            : h.value > 20
                            ? '#BFDBFE'
                            : '#E5E7EB',
                      }}
                      title={`${h.hour}:00 - ${h.value}`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[9px] text-[#9CA3AF] mt-1">
                  <span>0:00</span>
                  <span>12:00</span>
                  <span>23:00</span>
                </div>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Relief Effectiveness */}
        <DashboardCard title="减负成效数据" index={1}>
          <div className="space-y-4">
            {/* 4 KPIs */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: '备课时间减少', value: '35', unit: '分钟', trend: 12, color: '#2563EB' },
                { label: '教案采纳率', value: '91.2', unit: '%', trend: 5.8, color: '#10B981' },
                { label: 'AI批改作业', value: '86.5万', unit: '份', trend: 18.3, color: '#8B5CF6' },
                { label: '周减负时长', value: '14.2', unit: 'h/人', trend: 8.7, color: '#F59E0B' },
              ].map((kpi, i) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="text-center p-2 rounded-lg"
                  style={{ backgroundColor: `${kpi.color}08` }}
                >
                  <div className="text-[11px] text-[#6B7280]">{kpi.label}</div>
                  <div className="text-lg font-bold font-data" style={{ color: kpi.color }}>
                    {kpi.value}
                  </div>
                  <div className="text-[10px] text-[#10B981] flex items-center justify-center gap-0.5">
                    <TrendingUp className="w-3 h-3" />+{kpi.trend}%
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Top Relief Features + Trend */}
            <div className="flex gap-4 mt-2">
              <div className="flex-1">
                <div className="text-[12px] text-[#6B7280] mb-2">高频减负功能TOP5</div>
                <div className="space-y-2">
                  {topReliefFeatures.map((f, i) => (
                    <motion.div
                      key={f.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.08 }}
                      className="flex items-center gap-2"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#F5F3FF] text-[#8B5CF6] flex items-center justify-center text-[10px] font-bold">
                        {f.rank}
                      </span>
                      <span className="text-[12px] text-[#1F2937] flex-1">{f.name}</span>
                      <span className="text-[12px] font-semibold text-[#2563EB] font-data">
                        {f.reliefHours}h
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="w-[200px]">
                <div className="text-[12px] text-[#6B7280] mb-2">减负趋势 (12周)</div>
                <ResponsiveContainer width="100%" height={140}>
                  <AreaChart data={reliefTrend}>
                    <defs>
                      <linearGradient id="reliefGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis
                      dataKey="week"
                      tick={{ fontSize: 9, fill: '#9CA3AF' }}
                      axisLine={false}
                      tickLine={false}
                      interval={2}
                    />
                    <YAxis
                      tick={{ fontSize: 9, fill: '#9CA3AF' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{ fontSize: 11, borderRadius: 8 }}
                      formatter={(v: number) => [`${v}h`, '减负时长']}
                    />
                    <Area
                      type="monotone"
                      dataKey="hours"
                      stroke="#10B981"
                      strokeWidth={2}
                      fill="url(#reliefGradient)"
                      animationDuration={1000}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Row 4: Teaching Effectiveness + Teacher Feedback */}
      <div className="grid grid-cols-2 gap-4">
        {/* Teaching Effectiveness */}
        <DashboardCard title="教学增效数据" index={0}>
          <div className="space-y-4">
            {/* 4 KPIs */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: '互动率提升', value: '+28', unit: '%', color: '#2563EB', icon: TrendingUp },
                { label: '作业完成率', value: '+15', unit: '%', color: '#10B981', icon: CheckCircle2 },
                { label: '学情分析覆盖', value: '94.2', unit: '%', color: '#8B5CF6', icon: Activity },
                { label: '个性化覆盖', value: '87.6', unit: '%', color: '#F59E0B', icon: Zap },
              ].map((kpi, i) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="text-center p-2 rounded-lg"
                  style={{ backgroundColor: `${kpi.color}08` }}
                >
                  <kpi.icon className="w-4 h-4 mx-auto mb-1" style={{ color: kpi.color }} />
                  <div className="text-[11px] text-[#6B7280]">{kpi.label}</div>
                  <div className="text-lg font-bold font-data" style={{ color: kpi.color }}>
                    {kpi.value}
                  </div>
                  <div className="text-[10px] text-[#9CA3AF]">{kpi.unit}</div>
                </motion.div>
              ))}
            </div>

            {/* Weak Point + AI Tutoring */}
            <div className="flex gap-4 mt-2">
              <div className="w-[140px] shrink-0">
                <div className="text-[11px] text-[#6B7280] mb-1 text-center">薄弱知识点改善率</div>
                <GaugeChart
                  value={76.8}
                  max={100}
                  size={120}
                  color="#10B981"
                  suffix="%"
                />
                <div className="text-center mt-2 text-[11px] text-[#6B7280]">
                  本月改善 <span className="font-semibold text-[#111827]">1,245</span> 个
                </div>
              </div>
              <div className="flex-1">
                <div className="text-[12px] text-[#6B7280] mb-2">AI辅导学生人次 (12周)</div>
                <ResponsiveContainer width="100%" height={130}>
                  <BarChart data={aiTutoringTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis
                      dataKey="week"
                      tick={{ fontSize: 9, fill: '#9CA3AF' }}
                      axisLine={false}
                      tickLine={false}
                      interval={2}
                    />
                    <YAxis
                      tick={{ fontSize: 9, fill: '#9CA3AF' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      contentStyle={{ fontSize: 11, borderRadius: 8 }}
                      formatter={(v: number) => [formatNumber(v), '辅导人次']}
                    />
                    <Bar
                      dataKey="count"
                      fill="#8B5CF6"
                      radius={[3, 3, 0, 0]}
                      animationDuration={800}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Teacher Feedback */}
        <DashboardCard title="教师反馈数据" index={1}>
          <div className="space-y-4">
            {/* Satisfaction + NPS */}
            <div className="flex gap-4">
              <div className="flex-1 flex flex-col items-center">
                <div className="text-[11px] text-[#6B7280] mb-1">教师满意度</div>
                <GaugeChart
                  value={satisfactionGauge}
                  max={100}
                  size={130}
                  color="#F59E0B"
                  suffix="分"
                  label="满分100"
                />
              </div>
              <div className="flex-1">
                <div className="text-[11px] text-[#6B7280] mb-2">NPS净推荐值</div>
                <div className="text-center">
                  <div className="text-3xl font-bold font-data text-[#10B981]">
                    +{npsGauge}
                  </div>
                  <div className="text-xs text-[#6B7280] mt-1">净推荐值</div>
                </div>
                {/* NPS Distribution */}
                <div className="mt-3 space-y-1.5">
                  <div>
                    <div className="flex justify-between text-[10px] text-[#6B7280] mb-0.5">
                      <span>推荐者</span>
                      <span>{npsDistribution.promoters}%</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${npsDistribution.promoters}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-[#10B981] rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-[#6B7280] mb-0.5">
                      <span>被动者</span>
                      <span>{npsDistribution.passives}%</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${npsDistribution.passives}%` }}
                        transition={{ duration: 1, delay: 0.7 }}
                        className="h-full bg-[#F59E0B] rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-[#6B7280] mb-0.5">
                      <span>批评者</span>
                      <span>{npsDistribution.detractors}%</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${npsDistribution.detractors}%` }}
                        transition={{ duration: 1, delay: 0.9 }}
                        className="h-full bg-[#EF4444] rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Praised + Comments */}
            <div className="flex gap-4 mt-2 pt-3 border-t border-[#F3F4F6]">
              <div className="flex-1">
                <div className="text-[12px] text-[#6B7280] mb-2">好评功能TOP5</div>
                <div className="space-y-2">
                  {topPraisedFeatures.map((f, i) => (
                    <motion.div
                      key={f.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.08 }}
                      className="flex items-center gap-2"
                    >
                      <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                      <span className="text-[12px] text-[#1F2937] flex-1">{f.name}</span>
                      <span className="text-[12px] font-semibold text-[#F59E0B] font-data">
                        {f.rating}分
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <div className="text-[12px] text-[#6B7280] mb-2">教师精选反馈</div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={commentIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="bg-[#F9FAFB] rounded-lg p-3"
                  >
                    <p className="text-[12px] text-[#1F2937] leading-relaxed">
                      &ldquo;{featuredComments[commentIndex].comment}&rdquo;
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[11px] text-[#6B7280]">
                        ——{featuredComments[commentIndex].school} {featuredComments[commentIndex].teacher}
                      </span>
                      <div className="flex">
                        {Array.from({ length: featuredComments[commentIndex].rating }).map((_, j) => (
                          <Star key={j} className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-3 flex items-center justify-between text-[11px] text-[#6B7280]">
                  <span>反馈数: <span className="font-semibold text-[#111827]">1,256</span>条</span>
                  <span>问题解决率: <span className="font-semibold text-[#10B981]">96.8%</span></span>
                </div>
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Bottom: System Status Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white rounded-xl border border-[#F3F4F6] shadow-card px-6 py-3 flex items-center justify-around"
      >
        {[
          { icon: Server, label: '服务可用性', value: '99.97%', color: '#10B981' },
          { icon: Zap, label: '响应时间', value: '245ms', color: '#2563EB' },
          { icon: Activity, label: '并发峰值', value: '12,800', color: '#8B5CF6' },
          { icon: ThumbsUp, label: '今日请求', value: '458,230', color: '#F59E0B' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${item.color}12` }}
            >
              <item.icon className="w-4 h-4" style={{ color: item.color }} />
            </div>
            <div>
              <div className="text-[11px] text-[#6B7280]">{item.label}</div>
              <div className="text-sm font-bold font-data" style={{ color: item.color }}>
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
