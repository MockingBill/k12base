/**
 * 图表空数据占位组件
 * 用于当图表无数据时显示占位，保持容器高度不变
 */

interface EmptyChartProps {
  message?: string;
  height?: number;
}

export default function EmptyChart({ 
  message = '暂无数据',
  height = 300
}: EmptyChartProps) {
  return (
    <div 
      className="flex items-center justify-center text-[#9CA3AF] text-sm bg-[#FAFAFA] rounded-lg border border-[#F3F4F6]"
      style={{ height: `${height}px` }}
    >
      {message}
    </div>
  )
}
