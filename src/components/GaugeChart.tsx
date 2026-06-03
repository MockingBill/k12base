import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

interface GaugeChartProps {
  value: number | null
  max?: number
  size?: number
  color?: string
  label?: string
  suffix?: string
}

export default function GaugeChart({
  value,
  max = 100,
  size = 160,
  color = '#2563EB',
  label = '',
  suffix = '',
}: GaugeChartProps) {
  // 当值为null时显示空状态
  if (value === null) {
    return (
      <div className="flex flex-col items-center justify-center" style={{ height: size * 0.7 }}>
        <div className="text-[#9CA3AF] text-sm">—</div>
      </div>
    )
  }

  const percentage = Math.min(value / max, 1)
  const data = [
    { value: percentage },
    { value: 1 - percentage },
  ]

  return (
    <div className="flex flex-col items-center">
      <div style={{ width: size, height: size * 0.6 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius="60%"
              outerRadius="100%"
              stroke="none"
              dataKey="value"
              animationBegin={0}
              animationDuration={1500}
              animationEasing="ease-out"
            >
              <Cell fill={color} />
              <Cell fill="#F3F4F6" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      {/* Value display */}
      <div className="flex flex-col items-center -mt-2">
        <div className="flex items-baseline gap-0.5">
          <span
            className="text-3xl font-bold font-data"
            style={{ color }}
          >
            {value}
          </span>
          {suffix && (
            <span className="text-sm text-[#9CA3AF]">{suffix}</span>
          )}
        </div>
        {label && (
          <span className="text-xs text-[#6B7280] mt-0.5">{label}</span>
        )}
      </div>
    </div>
  )
}
