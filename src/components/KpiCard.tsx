import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Building2, Users, Clock, Star } from 'lucide-react'

interface KpiCardProps {
  label: string
  value: string | number | null
  unit?: string
  trend?: number
  icon?: 'school' | 'teacher' | 'relief' | 'satisfaction'
  color?: string
  index?: number
  note?: string
}

const iconMap = {
  school: Building2,
  teacher: Users,
  relief: Clock,
  satisfaction: Star,
}

const colorMap = {
  school: { bg: '#EFF6FF', icon: '#2563EB' },
  teacher: { bg: '#F5F3FF', icon: '#8B5CF6' },
  relief: { bg: '#ECFDF5', icon: '#10B981' },
  satisfaction: { bg: '#FFFBEB', icon: '#F59E0B' },
}

export default function KpiCard({
  label,
  value,
  unit = '',
  trend,
  icon = 'school',
  index = 0,
  note,
}: KpiCardProps) {
  const Icon = iconMap[icon]
  const colors = colorMap[icon]
  const displayValue = value === null || value === undefined ? '—' : value

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: 0.3 + index * 0.1,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      whileHover={{ y: -2, boxShadow: 'var(--shadow-elevated)' }}
      className="bg-white rounded-xl p-4 border border-[#F3F4F6] shadow-card cursor-default transition-shadow duration-200"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: colors.bg }}
          >
            <Icon className="w-4.5 h-4.5" style={{ color: colors.icon }} />
          </div>
          <span className="text-[13px] text-[#6B7280] font-medium">{label}</span>
        </div>
        {trend !== undefined && value !== null && value !== undefined && (
          <div
            className={`flex items-center gap-0.5 text-xs font-medium ${
              trend >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {trend >= 0 ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5" />
            )}
            <span>{trend >= 0 ? '+' : ''}{trend}%</span>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-1">
        <span
          className="text-[32px] font-bold font-data leading-none tracking-tight"
          style={{ color: colors.icon }}
        >
          {displayValue}
        </span>
        <span className="text-sm text-[#9CA3AF]">{unit}</span>
      </div>
      
      {note && (
        <div className="mt-2 text-[10px] text-[#9CA3AF]">{note}</div>
      )}
    </motion.div>
  )
}
