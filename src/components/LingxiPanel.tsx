import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  FileText, CheckCircle, BarChart3, MessageCircle,
  TrendingUp, Trophy, AlertTriangle, Lightbulb, Target, Music,
} from 'lucide-react'
import type { LingxiInsight } from '@/types/dashboard'

interface LingxiPanelProps {
  insights: LingxiInsight[]
  quickActions: string[]
  greeting: string
}

const actionIcons = [FileText, CheckCircle, BarChart3, MessageCircle]

const insightIconMap: Record<string, React.ElementType> = {
  TrendingUp,
  Trophy,
  BarChart3,
  Music,
  AlertTriangle,
  Lightbulb,
  Target,
}

export default function LingxiPanel({
  insights,
  quickActions,
  greeting,
}: LingxiPanelProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentInsightIndex, setCurrentInsightIndex] = useState(0)

  // Typewriter effect
  useEffect(() => {
    setDisplayedText('')
    let index = 0
    const interval = setInterval(() => {
      if (index <= greeting.length) {
        setDisplayedText(greeting.slice(0, index))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [greeting])

  // Auto-rotate insights
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentInsightIndex((prev) => (prev + 1) % insights.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [insights.length])

  const getActionIcon = (index: number) => {
    const Icon = actionIcons[index % actionIcons.length]
    return <Icon className="w-4 h-4" />
  }

  return (
    <motion.aside
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{
        duration: 0.5,
        delay: 0.1,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className="w-[320px] bg-white border-r border-[#E5E7EB] flex flex-col fixed left-0 top-16 bottom-10 z-40"
      style={{ boxShadow: '4px 0 16px rgba(0,0,0,0.04)' }}
    >
      {/* Avatar Section */}
      <div className="flex flex-col items-center pt-6 pb-4 px-4">
        <div className="relative">
          <div
            className="w-[280px] h-[160px]"
          >
            <img
              src="/avatar-lingxi.png"
              alt="灵犀"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Status indicator */}
          <div className="absolute bottom-2 right-2 w-4 h-4 bg-[#10B981] rounded-full border-2 border-white animate-pulse-dot" />
        </div>

        {/* Greeting with typewriter */}
        <div className="mt-4 bg-[#F5F3FF] rounded-xl px-4 py-3 w-full">
          <p className="text-sm text-[#1F2937] leading-relaxed min-h-[40px]">
            {displayedText}
            <span className="inline-block w-0.5 h-4 bg-[#8B5CF6] ml-0.5 animate-pulse align-middle" />
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-3">
        <h3 className="text-xs font-medium text-[#6B7280] mb-3 uppercase tracking-wider">
          快捷功能
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, i) => (
            <motion.button
              key={action}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-white text-xs font-medium transition-all duration-150 hover:brightness-105"
              style={{
                background: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)',
                boxShadow: '0 2px 8px rgba(139,92,246,0.3)',
              }}
            >
              {getActionIcon(i)}
              <span className="truncate">{action}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Insights Stream */}
      <div className="flex-1 px-4 py-3 overflow-hidden flex flex-col min-h-0">
        <h3 className="text-xs font-medium text-[#6B7280] mb-3 uppercase tracking-wider">
          灵犀洞察
        </h3>
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {insights.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{
                opacity: i === currentInsightIndex ? 1 : 0.7,
                x: 0,
                scale: i === currentInsightIndex ? 1 : 0.98,
              }}
              transition={{ duration: 0.3 }}
              className={`p-3 rounded-lg text-xs leading-relaxed transition-colors duration-300 flex items-start gap-1.5 ${
                i === currentInsightIndex
                  ? 'bg-[#F5F3FF] border border-[#DDD6FE]'
                  : 'bg-[#FAFAFA] border border-transparent'
              }`}
            >
              {(() => {
                const Icon = insightIconMap[insight.icon] || BarChart3
                return <Icon className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
              })()}
              <span className="text-[#1F2937]">{insight.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.aside>
  )
}
