import { motion } from 'framer-motion'
import { Radio } from 'lucide-react'
import type { BroadcastItem } from '@/types/dashboard'

interface FooterProps {
  items: BroadcastItem[]
}

export default function Footer({ items }: FooterProps) {
  // Double the items for seamless loop
  const doubledItems = [...items, ...items]

  return (
    <motion.footer
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.4,
        delay: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className="h-10 gradient-footer flex items-center fixed bottom-0 left-0 right-0 z-50 overflow-hidden"
    >
      {/* Left: Label */}
      <div className="flex items-center gap-2 px-4 shrink-0">
        <Radio className="w-3.5 h-3.5 text-white animate-pulse-dot" />
        <span className="text-white text-[13px] font-medium">实时播报</span>
      </div>

      {/* Marquee */}
      <div className="flex-1 overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubledItems.map((item, i) => (
            <span key={i} className="inline-flex items-center mx-6">
              <span className="text-white/70 text-[13px]">
                {item.type === '快报' && '📰 '}
                {item.type === '洞察' && '💡 '}
                {item.type === '心得' && '💬 '}
              </span>
              <span className="text-white text-[13px]">{item.content}</span>
            </span>
          ))}
        </div>
      </div>
    </motion.footer>
  )
}
