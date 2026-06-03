import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface DashboardCardProps {
  title: string
  children: ReactNode
  className?: string
  extra?: ReactNode
  index?: number
}

export default function DashboardCard({
  title,
  children,
  className = '',
  extra,
  index = 0,
}: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.4 + index * 0.1,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className={`bg-white rounded-xl border border-[#F3F4F6] shadow-card overflow-hidden ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#F3F4F6]">
        <h3 className="text-[15px] font-semibold text-[#111827]">{title}</h3>
        {extra && <div className="flex items-center">{extra}</div>}
      </div>

      {/* Content */}
      <div className="p-4">{children}</div>
    </motion.div>
  )
}
