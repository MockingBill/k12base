import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Building2, Users, Clock, Star } from 'lucide-react'
import type { KpiItem } from '@/types/dashboard'

interface HeaderProps {
  kpis: KpiItem[]
}

export default function Header({ kpis }: HeaderProps) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('zh-CN', { hour12: false })

  const formatDate = (d: Date) =>
    d.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    })

  const getKpiIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Building2 className="w-4 h-4 text-[#2563EB]" />
      case 1:
        return <Users className="w-4 h-4 text-[#8B5CF6]" />
      case 2:
        return <Clock className="w-4 h-4 text-[#10B981]" />
      case 3:
        return <Star className="w-4 h-4 text-[#F59E0B]" />
      default:
        return <TrendingUp className="w-4 h-4 text-[#2563EB]" />
    }
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-6 fixed top-0 left-0 right-0 z-50"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
    >
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-3 min-w-[280px]">
        <img
          src="/logo-zhikeai.png"
          alt="智课AI"
          className="h-8 w-auto"
        />
        <div className="w-px h-6 bg-[#E5E7EB]" />
        <h1 className="text-base font-semibold text-[#111827] tracking-tight">
          智课AI · 教育智慧大脑
        </h1>
      </div>

      {/* Center: KPI Summary Cards */}
      <div className="flex items-center gap-3">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.15 + i * 0.1,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="flex items-center gap-2 bg-[#F9FAFB] rounded-lg px-4 py-2 border border-[#F3F4F6]"
          >
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
              {getKpiIcon(i)}
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] text-[#6B7280] font-medium leading-tight">
                {kpi.label}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-[#111827] font-data">
                  {kpi.value}
                </span>
                <span className="text-[10px] text-[#6B7280]">{kpi.unit}</span>
                {kpi.trend !== undefined && (
                  <span
                    className={`text-[10px] font-medium flex items-center ${
                      kpi.trend >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    <TrendingUp
                      className={`w-3 h-3 ${kpi.trend < 0 ? 'rotate-180' : ''}`}
                    />
                    {Math.abs(kpi.trend)}%
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Right: Clock + Date */}
      <div className="flex items-center gap-4 min-w-[200px] justify-end">
        <div className="text-right">
          <div className="text-lg font-bold text-[#111827] font-data tracking-tight leading-tight">
            {formatTime(time)}
          </div>
          <div className="text-[11px] text-[#6B7280]">{formatDate(time)}</div>
        </div>
      </div>
    </motion.header>
  )
}
