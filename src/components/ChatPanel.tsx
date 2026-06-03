import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Loader } from 'lucide-react'
import MarkdownRenderer from './MarkdownRenderer'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatPanelProps {
  visible?: boolean
}

const API_BASE_URL = 'http://36.137.45.225:23303/api/chat'
const FIXED_USER = 'yangxiaoling'
const FIXED_GROUP_ID = 'BY4X'
const NAMESPACE_ID = '80b576bf-eb41-44dd-ad5a-e3d8cfd3409d'

export default function ChatPanel({ visible = true }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: '你好！我是智课AI助手，有什么我可以帮助你的吗？',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [conversationId, setConversationId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // 自动滚动到最新消息
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // 处理流式响应
  const handleStreamResponse = async (
    response: Response,
    messageId: string
  ) => {
    const reader = response.body?.getReader()
    if (!reader) return

    let fullContent = ''
    let buffer = ''

    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += new TextDecoder().decode(value)
        const lines = buffer.split('\n')

        // 保留最后一行（可能不完整）给下一次迭代
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              
              // 处理消息事件
              if (data.event === 'message') {
                // 增量文本（delta）
                if (data.sub_type === 'delta' && data.answer) {
                  fullContent += data.answer
                  
                  // 更新消息内容
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === messageId
                        ? { ...msg, content: fullContent }
                        : msg
                    )
                  )
                }
                
                // 保存conversation_id（来自start事件）
                if (data.conversation_id && !conversationId) {
                  setConversationId(data.conversation_id)
                }
              }
              
              // 消息结束事件
              if (data.event === 'message_end' && data.full_answer) {
                fullContent = data.full_answer
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === messageId
                      ? { ...msg, content: fullContent }
                      : msg
                  )
                )
              }
            } catch (error) {
                console.error('JSON Parse Error:', error, 'Line:', line)
              // 忽略JSON解析错误
            }
          }
        }
      }
    } finally {
      reader.releaseLock()
    }
  }

  // 发送消息
  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // 创建助手消息占位符
    const assistantMessageId = (Date.now() + 1).toString()
    const assistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, assistantMessage])

    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: inputValue,
          user: FIXED_USER,
          group_id: FIXED_GROUP_ID,
          conversation_id: conversationId,
          namespace_id: NAMESPACE_ID,
          response_mode: 'streaming',
        }),
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }

      await handleStreamResponse(response, assistantMessageId)
    } catch (error) {
      console.error('Chat API Error:', error)
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content: '抱歉，出现了一个错误。请稍后重试。',
              }
            : msg
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  // 处理回车发送
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!visible) return null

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
      {/* Avatar Image */}
      <div className="flex justify-center px-4 pt-6 pb-4">
        <div className="relative">
          <img
            src="/avatar-lingxi.png"
            alt="AI助手"
            className="w-[280px] h-[160px]"
          />
          {/* Status indicator */}
          <div className="absolute bottom-2 right-2 w-4 h-4 bg-[#10B981] rounded-full border-2 border-white animate-pulse-dot" />
        </div>
      </div>

      {/* Header */}
      <div className="px-4 py-3 border-b border-[#E5E7EB]">
        <h2 className="text-sm font-semibold text-[#1F2937]">AI 助手</h2>
        <p className="text-xs text-[#9CA3AF] mt-0.5">智课教育大脑</p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[240px] px-3 py-2 rounded-lg text-sm leading-relaxed ${
                message.role === 'user'
                  ? 'bg-[#8B5CF6] text-white rounded-br-none'
                  : 'bg-[#F3F4F6] text-[#1F2937] rounded-bl-none'
              }`}
            >
              {message.role === 'user' ? (
                <div>{message.content}</div>
              ) : (
                <MarkdownRenderer
                  content={message.content}
                  className="text-[#1F2937]"
                />
              )}
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-[#F3F4F6] px-3 py-2 rounded-lg text-[#9CA3AF]">
              <Loader className="w-4 h-4 animate-spin" />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 border-t border-[#E5E7EB]">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入消息..."
            disabled={isLoading}
            className="flex-1 px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#8B5CF6] disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF]"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendMessage}
            disabled={isLoading || !inputValue.trim()}
            className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#8B5CF6] text-white hover:bg-[#7C3AED] disabled:bg-[#D1D5DB] transition-colors"
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.aside>
  )
}
