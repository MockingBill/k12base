import { motion } from 'framer-motion'

interface BarItem {
  name: string
  value: number
  color?: string
  extra?: string
}

interface BarRankingProps {
  data: BarItem[]
  maxValue?: number
  showRank?: boolean
  unit?: string
  index?: number
}

const defaultColors = [
  '#2563EB',
  '#10B981',
  '#8B5CF6',
  '#F59E0B',
  '#EC4899',
  '#06B6D4',
  '#64748B',
  '#F97316',
]

export default function BarRanking({
  data,
  maxValue,
  showRank = true,
  unit = '',
  index = 0,
}: BarRankingProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value))

  return (
    <div className="space-y-2.5">
      {data.map((item, i) => {
        const color = item.color || defaultColors[i % defaultColors.length]
        const width = (item.value / max) * 100

        return (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.1 + i * 0.08,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
            className="flex items-center gap-3"
          >
            {showRank && (
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                style={{ backgroundColor: color }}
              >
                {i + 1}
              </span>
            )}
            <span className="text-[13px] text-[#1F2937] w-20 shrink-0 truncate">
              {item.name}
            </span>
            <div className="flex-1 h-5 bg-[#F9FAFB] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${width}%` }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1 + i * 0.08 + 0.2,
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                }}
                className="h-full rounded-full flex items-center justify-end pr-2"
                style={{ backgroundColor: color }}
              >
                <span className="text-[10px] text-white font-medium">
                  {item.value}
                  {unit}
                </span>
              </motion.div>
            </div>
            {item.extra && (
              <span className="text-[11px] text-[#6B7280] shrink-0">
                {item.extra}
              </span>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
