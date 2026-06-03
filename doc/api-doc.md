# 调用接口文档

# Chat API 对话接口

基于 SSE (Server-Sent Events) 的流式对话接口，用于发送用户问题并实时接收 AI 回答。统一后端基础路径为 /api。

- Base URL：/api
- POST /chat：发送对话消息，SSE 流式返回 answer 与各类事件（message、memory_loading、mcp_loading等）。支持组合认证：同时支持 user_id 显式调用或 group_id (如电视MAC) 隐式绑定。如果使用全新的 group_id 将自动触发智能体家庭建档注册。
- POST /messages/{message_id}/feedback：对指定消息提交点赞 / 点踩反馈。

```
POST /api/chat
Content-Type: application/json

{
  "query": "你好",
  "user": "user_123", // 可选。若不传则需提供 group_id
  "group_id": "MAC_A1_B2_C3", // 可选（如电视场景）。纯新组会触发对话式家庭成员注册 MCP
  "conversation_id": null,
  "namespace_id": "namespace_001",
  "response_mode": "streaming",
  "skill_ids": ["skill_a", "skill_b"],
  "files": []
}
```

SSE 响应完整示例（真实事件序列）：

```
// ===== 阶段 1: 初始化 =====
// 1. 开始一条新回复（创建消息容器）
data: {
  "event": "message",
  "sub_type": "start",
  "task_id": "uuid-1",
  "message_id": "uuid-2",
  "conversation_id": "conv-123",
  "answer": "",
  "created_at": "2026-03-18T11:43:31.000Z"
}

// 2. 加载用户画像
data: {
  "event": "memory_loading",
  "task_id": "uuid-1",
  "message": "正在加载用户学习画像...",
  "created_at": "2026-03-18T11:43:31.100Z"
}

// 3. 加载 MCP 工具
data: {
  "event": "mcp_loading",
  "task_id": "uuid-1",
  "message": "正在加载 MCP 工具...",
  "created_at": "2026-03-18T11:43:31.200Z"
}

// 4. MCP 工具加载完成
data: {
  "event": "mcp_loaded",
  "task_id": "uuid-1",
  "message": "MCP 工具加载完成",
  "tool_count": 2,
  "tool_names": ["paddle_OCR__parse_document_to_md", "tool__web"],
  "created_at": "2026-03-18T11:43:31.500Z"
}

// 5. A2A Agent 加载完成
data: {
  "event": "a2a_loaded",
  "task_id": "uuid-1",
  "message": "A2A Agent 工具加载完成",
  "agent_count": 2,
  "tool_names": ["agent__solve_math", "agent__teach_socratic"],
  "created_at": "2026-03-18T11:43:31.800Z"
}

// ===== 阶段 2: 思考与执行 =====
// 6. 智能体开始思考
data: {
  "event": "thinking",
  "task_id": "uuid-1",
  "message": "正在思考...",
  "step": 1,
  "created_at": "2026-03-18T11:43:32.000Z"
}

// 7. 智能体细粒度思考状态
data: {
  "event": "agent_thinking",
  "task_id": "uuid-1",
  "message": "分析用户问题并选择合适的工具...",
  "step": 1,
  "created_at": "2026-03-18T11:43:32.100Z"
}

// ===== 阶段 3: 流式回复 =====
// 8. 增量文本片段（普通回复）
data: {
  "event": "message",
  "sub_type": "delta",
  "task_id": "uuid-1",
  "message_id": "uuid-2",
  "conversation_id": "conv-123",
  "answer": "你好",
  "created_at": "2026-03-18T11:43:33.000Z"
}

data: {
  "event": "message",
  "sub_type": "delta",
  "answer": "！我是",
  "created_at": "2026-03-18T11:43:33.050Z"
}

data: {
  "event": "message",
  "sub_type": "delta",
  "answer": "AI助手",
  "created_at": "2026-03-18T11:43:33.100Z"
}

// ===== 阶段 4: 回复完成 =====
// 9. 回复结束
data: {
  "event": "message_end",
  "task_id": "uuid-1",
  "message_id": "uuid-2",
  "conversation_id": "conv-123",
  "full_answer": "你好！我是AI助手，有什么可以帮你的吗？",
  "metadata": {
    "usage": {
      "input": 239,
      "output": 32,
      "total": 271
    },
    "response_time": 1500
  },
  "created_at": "2026-03-18T11:43:33.500Z"
}

// 10. 心跳（可选）
data: {
  "event": "ping",
  "created_at": "2026-03-18T11:43:45.000Z"
}
```

A2A 调用与 HIL 透传模式示例：

```
// ===== A2A 子智能体调用（苏格拉底引导） =====
// 1. A2A 流式开始
data: {
  "event": "a2a_stream_start",
  "tool_name": "agent__teach_socratic",
  "created_at": "2026-03-18T11:44:00.000Z"
}

// 2. 进入 HIL 透传模式
data: {
  "event": "hil_mode_start",
  "agent_name": "苏格拉底",
  "skill_id": "socratic_tutoring",
  "message": "已进入苏格拉底引导模式",
  "step_current": 1,
  "step_total": 5,
  "created_at": "2026-03-18T11:44:00.100Z"
}

// 3. 流式透传子智能体的引导消息
data: {
  "event": "message",
  "sub_type": "a2a_delta",
  "answer": "很好的问题！",
  "created_at": "2026-03-18T11:44:00.200Z"
}

data: {
  "event": "message",
  "sub_type": "a2a_delta",
  "answer": "你认为第一步应该做什么？",
  "created_at": "2026-03-18T11:44:00.300Z"
}

// 4. A2A 流式结束
data: {
  "event": "a2a_stream_end",
  "tool_name": "agent__teach_socratic",
  "created_at": "2026-03-18T11:44:00.400Z"
}

// 5. 回复完成
data: {
  "event": "message_end",
  "full_answer": "很好的问题！你认为第一步应该做什么？",
  "created_at": "2026-03-18T11:44:00.500Z"
}

// ===== 用户回复后，继续透传 =====
// 用户输入: "移项"
// 1. 开始透传
data: {
  "event": "a2a_proxy_start",
  "agent_name": "苏格拉底",
  "skill_id": "socratic_tutoring",
  "turn": 2,
  "max_turns": 6,
  "created_at": "2026-03-18T11:44:15.000Z"
}

// 2. 流式透传响应
data: {
  "event": "message",
  "sub_type": "a2a_delta",
  "answer": "非常好！",
  "created_at": "2026-03-18T11:44:15.500Z"
}

data: {
  "event": "message",
  "sub_type": "a2a_delta",
  "answer": "移项后方程是什么？",
  "created_at": "2026-03-18T11:44:15.600Z"
}

// ===== 如果用户请求跳过引导 =====
// 用户输入: "直接告诉我答案"
// 1. 强制接管通知
data: {
  "event": "hil_force_summary",
  "reason": "user_override",
  "message": "检测到 user_override，主智能体强制接管，正在生成总结...",
  "created_at": "2026-03-18T11:44:30.000Z"
}

// 2. 生成总结
data: {
  "event": "message",
  "sub_type": "a2a_delta",
  "answer": "好的，直接告诉你答案：x=2",
  "created_at": "2026-03-18T11:44:30.500Z"
}

// 3. 退出 HIL 模式
data: {
  "event": "message_end",
  "full_answer": "好的，直接告诉你答案：x=2",
  "created_at": "2026-03-18T11:44:31.000Z"
}
```

前端处理示例代码：

```
// React + EventSource 处理 SSE 事件
import { useEffect, useState } from 'react'

function ChatComponent() {
  const [messages, setMessages] = useState([])
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [isHilMode, setIsHilMode] = useState(false)
  const [hilInfo, setHilInfo] = useState(null)
  const [loading, setLoading] = useState(false)

  const sendMessage = async (query) => {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        user: 'user_123',
        conversation_id: conversationId,
        namespace_id: 'namespace_001'
      })
    })

    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const chunk = decoder.decode(value)
      const lines = chunk.split('\n')

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = JSON.parse(line.slice(6))
          handleSSEEvent(data)
        }
      }
    }
  }

  const handleSSEEvent = (data) => {
    const { event, sub_type } = data

    switch (event) {
      case 'message':
        if (sub_type === 'start') {
          // 创建新消息容器
          setCurrentAnswer('')
          setLoading(false)
        } else if (sub_type === 'delta' || sub_type === 'a2a_delta') {
          // 追加文本片段
          setCurrentAnswer(prev => prev + data.answer)
        } else if (sub_type === 'a2a_progress_with_parts') {
          // 处理包含多媒体内容的进度消息
          if (data.parts && Array.isArray(data.parts)) {
            data.parts.forEach(part => {
              if (part.type === 'text') {
                // 追加文本
                setCurrentAnswer(prev => prev + part.text)
              } else if (part.type === 'image' && part.base64) {
                // 解析并显示 base64 图片
                const imageElement = {
                  type: 'image',
                  src: `data:image/png;base64,${part.base64}`,
                  timestamp: data.created_at
                }
                // 将图片添加到消息中
                setMessages(prev => [...prev, imageElement])
              }
            })
          }
          // answer 字段也同时包含纯文本版本
          if (data.answer) {
            setCurrentAnswer(prev => prev + data.answer)
          }
        }
        break

      case 'message_end':
        // 回复完成，保存完整答案
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: data.full_answer,
          timestamp: data.created_at
        }])
        setCurrentAnswer('')
        break

      case 'thinking':
      case 'agent_thinking':
        // 显示思考状态
        setLoading(true)
        break

      case 'memory_loading':
      case 'mcp_loading':
        // 显示加载提示
        console.log(data.message)
        break

      case 'mcp_loaded':
        // MCP 工具加载完成
        console.log(`Loaded ${data.tool_count} MCP tools`)
        break

      case 'a2a_loaded':
        // A2A Agent 加载完成
        console.log(`Loaded ${data.agent_count} A2A agents`)
        break

      case 'hil_mode_start':
        // 进入 HIL 引导模式
        setIsHilMode(true)
        setHilInfo({
          agentName: data.agent_name,
          stepCurrent: data.step_current,
          stepTotal: data.step_total
        })
        break

      case 'a2a_proxy_start':
        // 透传用户输入
        setHilInfo(prev => ({
          ...prev,
          turn: data.turn,
          maxTurns: data.max_turns
        }))
        break

      case 'hil_force_summary':
        // 强制接管通知
        alert(`引导模式结束：${data.message}`)
        setIsHilMode(false)
        setHilInfo(null)
        break

      case 'mcp_error':
        // MCP 错误处理
        console.error('MCP Error:', data.message)
        break

      case 'ping':
        // 心跳，保持连接
        break

      default:
        console.log('Unknown event:', event, data)
    }
  }

  return (
    <div>
      {/* 消息列表 */}
      {messages.map((msg, idx) => (
        <div key={idx} className={msg.role}>
          {msg.content}
        </div>
      ))}

      {/* 当前流式输出 */}
      {currentAnswer && (
        <div className="assistant streaming">
          {currentAnswer}
        </div>
      )}

      {/* HIL 模式提示 */}
      {isHilMode && hilInfo && (
        <div className="hil-indicator">
          <span>🎓 {hilInfo.agentName} 引导中</span>
          <span>步骤: {hilInfo.stepCurrent}/{hilInfo.stepTotal}</span>
          {hilInfo.turn && (
            <span>轮次: {hilInfo.turn}/{hilInfo.maxTurns}</span>
          )}
          <button onClick={() => sendMessage('直接告诉我答案')}>
            跳过引导
          </button>
        </div>
      )}

      {/* 加载状态 */}
      {loading && <div className="thinking">正在思考...</div>}
    </div>
  )
}
```

SSE 事件说明（event 字段）：

- message：AI 回复的消息流事件；sub_type=start 表示开始一条回复，sub_type=delta 表示增量文本片段，sub_type=a2a_delta 表示 A2A 子智能体的流式响应，message_end 为该条回复结束。
- message_end：当前回复结束，full_answer 给出完整文本，metadata 可能包含用量与耗时。
- ping：心跳事件，用于保持 SSE 连接，前端可忽略。
- thinking：模型进入思考阶段的提示，通常用于前端展示"正在思考"。
- agent_thinking：更细粒度的思考状态，包含 step 序号，适合分步展示。
- agent_thought：模型完整思考结果（非必有），通常包含 thought 字段用于调试或日志。
- agent_start：智能体开始执行。
- memory_loading：加载用户画像/记忆中，message 字段给出提示文案。
- mcp_loading：加载 MCP 工具中，message 字段给出提示文案。
- mcp_loaded：MCP 工具加载完成，包含 tool_count 与 tool_names。
- mcp_error：MCP 服务器连接或调用失败，message 给出错误原因。
- mcp_calling：正在调用 MCP 工具。
- tool_call_start：工具调用开始。
- tool_calling：工具调用中。
- tool_call_end：工具调用结束。
- tool_completed：工具执行完成。
- a2a_loaded：A2A agent 工具加载完成，包含 agent_count 与 tool_names。
- a2a_stream_start：A2A 子智能体开始流式输出，包含 tool_name 字段。
- a2a_stream_end：A2A 子智能体流式输出结束，包含 tool_name 字段。
- a2a_result：A2A 子智能体执行完成，包含执行结果摘要（用于追踪面板）。

事件字段详细说明：

| 事件类型 | 关键字段 | 字段说明 | 使用场景 |
| --- | --- | --- | --- |
| message | sub_type, answer | 消息内容片段流或控制标识 | 流式回复阶段 |
| message_end | full_answer, metadata | 完整回答文本，token 用量，响应耗时 | 每次对话结束 |
| ping | - | 心跳保活，前端可忽略 | 长时间无输出 |
| thinking | message, step | 思考阶段提示，可展示"正在思考..."加载状态 | 智能体推理中 |
| agent_thinking | message, step | 细粒度的节点思考状态 | 执行步骤拆解 |
| agent_thought | thought | 工具或模型的内部思考过程详情 | 调试或思维链日志 |
| agent_start | agent_name | 智能体开始工作 | 智能体任务起点 |
| memory_loading | message | 加载用户画像提示 | 对话初始化 |
| mcp_loading | message | 加载 MCP 工具提示 | 工具初始化 |
| mcp_loaded | tool_count, tool_names | MCP 工具数量和名称列表 | 工具加载完成 |
| mcp_error | message | MCP 连接或调用错误信息 | 工具加载失败或运行错误 |
| mcp_calling | tool_name, arguments | 正在调用指定的 MCP 工具 | 工具执行阶段 |
| tool_call_start | tool_name | 工具调用开始通知 | 进入外部调用前 |
| tool_calling | tool_name, parameters | 工具调用过程参数和状态 | 正在外部调用中 |
| tool_call_end | tool_name | 工具调用结束 | 外部调用返回 |
| tool_completed | result | 工具执行结果 | 调用完成状态 |
| a2a_loaded | agent_count, tool_names | A2A Agent 数量和工具名称列表 | A2A 初始化完成 |
| a2a_stream_start | tool_name | 开始调用 A2A 子智能体，tool_name 为工具标识 | A2A 调用开始 |
| a2a_stream_end | tool_name | A2A 子智能体调用结束 | A2A 调用完成 |
| a2a_result | result_summary | A2A 子智能体的最终执行摘要 | A2A 返回追踪 |

事件处理最佳实践：

- 使用 EventSource 或 fetch + ReadableStream 处理 SSE 流。
- 监听 message.sub_type="start" 时清空当前消息缓冲区。
- 监听 delta/a2a_delta 时逐步追加文本，实现打字机效果。
- 监听 a2a_progress_with_parts 时遍历 parts 数组，分别处理文本和图片：text 类型追加文本，image 类型使用 data:image/png;base64,{base64} 格式显示图片。
- 监听 message_end 时保存完整答案到消息列表。
- 在 HIL 模式下，显示步骤进度和轮次信息，提供"跳过引导"按钮。
- 处理 mcp_error 时向用户展示友好的错误提示。
- 使用 task_id/message_id 关联同一次对话的多个事件。
- 在长时间无响应时依赖 ping 事件判断连接状态。

# Conversation API 会话管理

用于管理用户与 AI 的历史会话，包括会话列表、消息详情、删除 / 重命名会话以及停止当前会话响应。不同场景（namespace_id）的会话完全隔离，各场景只能看到自己场景内的历史会话。

- GET /conversations：按 user 查询历史会话列表，支持 limit / offset 分页；传入 namespace_id 则严格过滤该场景会话。
- GET /conversations/{conversation_id}/messages：获取指定会话下的消息列表。
- DELETE /conversations/{conversation_id}：软删除会话。
- PUT /conversations/{conversation_id}/rename：重命名会话标题。
- POST /conversations/{conversation_id}/stop：停止当前会话正在执行的 AI 任务。

```
GET /api/conversations?user=user_123&limit=20&offset=0&namespace_id=namespace_001

// 响应示例
{
  "total": 100,
  "conversations": [
    {
      "conversation_id": "conv_abc",
      "title": "一次物理作业讲解",
      "created_at": "2024-01-01T00:00:00",
      "updated_at": "2024-01-01T00:00:00",
      "message_count": 10
    }
  ]
}
```

# HIL 透传模式（Human-in-the-Loop）

HIL（Human-in-the-Loop）透传模式是一种特殊的交互模式，当主智能体调用子智能体（如苏格拉底解题引导）时，如果子智能体需要逐步引导用户解题，主智能体会进入透传模式，原样转发子智能体的引导消息给用户，并在用户回复后继续透传给子智能体，实现多轮交互。

HIL 模式下的事件序列：

```
// 1. 用户发起请求
POST /api/chat
{ "query": "帮我解答这道数学题：2x+3=7", ... }

// 2. 主智能体调用苏格拉底子智能体
data: {"event":"a2a_stream_start","tool_name":"agent__socrates"}

// 3. 子智能体请求用户参与
data: {"event":"a2a_hil_request","hil_request":{...}}

// 4. 进入 HIL 透传模式
data: {"event":"hil_mode_start","agent_name":"苏格拉底","skill_id":"socratic_tutoring","step_current":1,"step_total":5}

// 5. 透传子智能体的引导消息
data: {"event":"message","sub_type":"a2a_delta","answer":"你认为第一步应该做什么？"}

// 6. 结束第一轮引导
data: {"event":"message_end","full_answer":"你认为第一步应该做什么？"}

// ===== 用户回复 "移项" =====

// 7. 开始透传用户输入给子智能体
data: {"event":"a2a_proxy_start","agent_name":"苏格拉底","turn":2,"max_turns":6}

// 8. 流式透传子智能体的响应
data: {"event":"message","sub_type":"a2a_delta","answer":"很好！移项后是什么？"}

// 9. 继续多轮交互...

// ===== 如果用户请求跳过引导 =====

// 10. 观察者检测到跳过请求
data: {"event":"hil_force_summary","reason":"user_override","message":"检测到 user_override，主智能体强制接管，正在生成总结..."}

// 11. 生成总结并结束 HIL 模式
data: {"event":"message","sub_type":"a2a_delta","answer":"好的，直接告诉你答案：x=2"}
data: {"event":"message_end","full_answer":"好的，直接告诉你答案：x=2"}
```

HIL 观察者保护机制：

- 轮次配额：限制最大引导轮次（默认 6 轮），超过后自动触发强制总结。
- 语义围栏：检测用户是否有"直接告诉我答案"、"不用引导"、"跳过"、"烦"等跳过或拒绝意图，触发强制总结。
- 停滞检测：检测子智能体的引导步骤是否前进，连续 3 轮未前进则触发强制总结。
- 强制接管：当达到任何限制时，主智能体发送 FORCE_SUMMARY 指令给子智能体，生成总结并结束引导。

HIL 模式的状态标识（由子智能体返回）：

- WAIT_FOR_HUMAN：等待用户输入，主智能体进入透传模式。
- TASK_COMPLETE：任务完成，结束引导。
- INTERNAL_STATE_UPDATE：内部状态更新，同步引导进度。

前端处理建议：

- 收到 hil_mode_start 事件时，UI 可显示"已进入引导模式"提示，展示当前步骤进度（step_current/step_total）。
- 收到 a2a_proxy_start 事件时，UI 可显示当前轮次（turn/max_turns），提示用户引导即将结束或可随时跳过。
- 收到 hil_force_summary 事件时，UI 可显示"主智能体接管"提示，告知用户原因（如"达到轮次限制"、"检测到跳过请求"等）。
- 在 HIL 模式下，用户输入框可添加"跳过引导"快捷按钮，直接发送"直接告诉我答案"触发强制总结。

# 生图响应示例（包含 base64 图片）

当调用生图类 A2A Agent（如数学出题）时，响应中会包含 a2a_progress_with_parts 事件，其中包含文本和 base64 编码的图片数据。

完整生图响应事件序列：

```
// ===== 1. 初始化阶段 =====
data: {"event":"message","sub_type":"start","task_id":"uuid-1","message_id":"uuid-2","conversation_id":"conv-123","answer":"","created_at":"2026-03-24T15:39:53.168855"}
data: {"event":"memory_loading","task_id":"uuid-1","message":"正在加载用户学习画像...","created_at":"2026-03-24T15:39:53.178189"}
data: {"event":"mcp_loading","task_id":"uuid-1","message":"正在加载 MCP 工具...","created_at":"2026-03-24T15:39:53.182229"}
data: {"event":"mcp_loaded","task_id":"uuid-1","message":"MCP 工具加载完成","tool_count":8,"tool_names":["paddle_OCR__parse_document_to_md","tool__web","python_execute"],"created_at":"2026-03-24T15:39:53.318149"}
data: {"event":"a2a_loaded","task_id":"uuid-1","message":"A2A Agent 工具加载完成","agent_count":4,"tool_names":["agent__generate_math_questions","agent__solve_math"],"created_at":"2026-03-24T15:39:53.454544"}

// ===== 2. 思考与工具调用 =====
data: {"event":"thinking","task_id":"uuid-1","message":"正在思考...","step":1,"created_at":"2026-03-24T15:39:53.456502"}
data: {"event":"agent_thinking","task_id":"uuid-1","message":"AI 正在思考...","step":1,"created_at":"2026-03-24T15:39:53.456554"}

// ===== 3. 流式回复（主智能体的说明） =====
data: {"event":"message","sub_type":"delta","answer":"我来","created_at":"2026-03-24T15:39:54.677901"}
data: {"event":"message","sub_type":"delta","answer":"为您","created_at":"2026-03-24T15:39:54.984880"}
data: {"event":"message","sub_type":"delta","answer":"生成","created_at":"2026-03-24T15:39:55.041113"}
data: {"event":"message","sub_type":"delta","answer":"一道","created_at":"2026-03-24T15:39:55.041268"}
data: {"event":"message","sub_type":"delta","answer":"三角形","created_at":"2026-03-24T15:39:55.096632"}
data: {"event":"message","sub_type":"delta","answer":"全等","created_at":"2026-03-24T15:39:55.096778"}
data: {"event":"message","sub_type":"delta","answer":"的题目。","created_at":"2026-03-24T15:39:55.153936"}

// ===== 4. A2A 子智能体调用开始 =====
data: {"event":"tool_calling","message":"正在调用工具: agent__generate_math_questions","tools":["agent__generate_math_questions"],"created_at":"2026-03-24T15:39:58.691516"}
data: {"event":"a2a_stream_start","tool_name":"agent__generate_math_questions","created_at":"2026-03-24T15:39:58.691561"}
data: {"event":"tool_call_start","tool_call_id":"call_00_xxx","tool_name":"agent__generate_math_questions","arguments":{"query":"三角形全等","question_count":1},"step":1,"created_at":"2026-03-24T15:39:58.691596"}

// ===== 5. A2A 生成过程进度通知（纯文本） =====
data: {"event":"message","sub_type":"a2a_delta","answer":"任务已开始","created_at":"2026-03-24T15:39:58.725043"}
data: {"event":"message","sub_type":"a2a_progress","answer":"任务已开始","created_at":"2026-03-24T15:39:58.725095"}
data: {"event":"message","sub_type":"a2a_delta","answer":"正在理解你的出题需求...","created_at":"2026-03-24T15:39:58.725246"}
data: {"event":"message","sub_type":"a2a_progress","answer":"正在理解你的出题需求...","created_at":"2026-03-24T15:39:58.725274"}
data: {"event":"message","sub_type":"a2a_delta","answer":"正在规划"三角形全等"的训练焦点...","created_at":"2026-03-24T15:40:01.194927"}
data: {"event":"message","sub_type":"a2a_progress","answer":"正在规划"三角形全等"的训练焦点...","created_at":"2026-03-24T15:40:01.194996"}
data: {"event":"message","sub_type":"a2a_delta","answer":"正在并行生成 1 道题目...","created_at":"2026-03-24T15:40:07.030798"}
data: {"event":"message","sub_type":"a2a_progress","answer":"正在并行生成 1 道题目...","created_at":"2026-03-24T15:40:07.030867"}

// ===== 6. 题目文本生成（纯文本） =====
data: {"event":"message","sub_type":"a2a_delta","answer":"题目1: 如图，在四边形ABCD中...（省略题目内容）","created_at":"2026-03-24T15:40:14.083018"}
data: {"event":"message","sub_type":"a2a_progress","answer":"题目1: 如图，在四边形ABCD中...（省略题目内容）","created_at":"2026-03-24T15:40:14.083143"}

// ===== 7. 配图生成进度通知 =====
data: {"event":"message","sub_type":"a2a_delta","answer":"共生成1道题目，其中1道需要配图","created_at":"2026-03-24T15:40:14.084837"}
data: {"event":"message","sub_type":"a2a_progress","answer":"共生成1道题目，其中1道需要配图","created_at":"2026-03-24T15:40:14.084989"}
data: {"event":"message","sub_type":"a2a_delta","answer":"正在异步生成 1 张配图，完成后将自动显示...","created_at":"2026-03-24T15:40:14.085426"}
data: {"event":"message","sub_type":"a2a_progress","answer":"正在异步生成 1 张配图，完成后将自动显示...","created_at":"2026-03-24T15:40:14.085465"}

// ===== 8. 配图生成中的进度更新（每15秒） =====
data: {"event":"message","sub_type":"a2a_delta","answer":"配图生成中，已完成 0%... (0/1)","created_at":"2026-03-24T15:40:29.082434"}
data: {"event":"message","sub_type":"a2a_progress","answer":"配图生成中，已完成 0%... (0/1)","created_at":"2026-03-24T15:40:29.082504"}
data: {"event":"ping","created_at":"2026-03-24T15:40:44.083373"}

// ===== 9. 配图生成完成（包含 base64 图片） =====
data: {
  "event": "message",
  "sub_type": "a2a_delta",
  "answer": "题目1配图已生成",
  "created_at": "2026-03-24T15:41:39.780304"
}

// **重点：包含多媒体内容的事件**
data: {
  "event": "message",
  "task_id": "uuid-1",
  "message_id": "uuid-2",
  "conversation_id": "conv-123",
  "sub_type": "a2a_progress_with_parts",
  "parts": [
    {
      "type": "text",
      "text": "题目1配图已生成"
    },
    {
      "type": "image",
      "base64": "iVBORw0KGgoAAAANSUhEUgAAAjsAAAETCAYAAADQwcedAAAAOnRFWHRTb2Z0d2FyZQB..."
    }
  ],
  "answer": "题目1配图已生成",
  "created_at": "2026-03-24T15:41:39.780570"
}

// ===== 10. 工具调用结束 =====
data: {"event":"tool_call_end","tool_call_id":"call_00_xxx","tool_name":"agent__generate_math_questions","result_preview":"共生成1道题目...","success":true,"step":1,"created_at":"2026-03-24T15:41:39.781573"}
data: {"event":"a2a_stream_end","tool_name":"agent__generate_math_questions","created_at":"2026-03-24T15:41:39.781668"}
data: {"event":"a2a_result","tool_name":"agent__generate_math_questions","result":"共生成1道题目...","message":"A2A Agent 执行完成","created_at":"2026-03-24T15:41:39.781693"}
data: {"event":"tool_completed","message":"工具执行完成","created_at":"2026-03-24T15:41:39.781925"}

// ===== 11. 主智能体继续回复 =====
data: {"event":"thinking","message":"正在思考下一步行动...","step":2,"created_at":"2026-03-24T15:41:39.781983"}
data: {"event":"message","sub_type":"delta","answer":"我已经","created_at":"2026-03-24T15:41:41.263658"}
data: {"event":"message","sub_type":"delta","answer":"为您","created_at":"2026-03-24T15:41:41.745837"}
data: {"event":"message","sub_type":"delta","answer":"生成了","created_at":"2026-03-24T15:41:41.863519"}
data: {"event":"message","sub_type":"delta","answer":"一道题目","created_at":"2026-03-24T15:41:41.863799"}

// ===== 12. 回复完成 =====
data: {"event":"message_end","full_answer":"我已经为您生成了一道关于三角形全等的综合题目...","metadata":{"usage":{"input":239,"output":120,"total":359},"response_time":2500},"created_at":"2026-03-24T15:41:42.500000"}
```

前端处理 a2a_progress_with_parts 事件示例：

```
// 完整的图片处理示例
function handleImageEvent(data) {
  if (data.sub_type === 'a2a_progress_with_parts' && data.parts) {
    const images = []
    let textContent = ''

    // 遍历 parts 数组
    data.parts.forEach(part => {
      if (part.type === 'text') {
        textContent += part.text
      } else if (part.type === 'image' && part.base64) {
        // 构造 data URL
        const dataUrl = `data:image/png;base64,${part.base64}`
        images.push({
          src: dataUrl,
          alt: textContent || '生成的图片',
          timestamp: data.created_at
        })
      }
    })

    // 更新 UI
    if (textContent) {
      appendText(textContent)
    }

    images.forEach(img => {
      appendImage(img)
    })

    return { textContent, images }
  }
}

// React 组件示例
function ChatMessage({ message }) {
  if (message.type === 'image') {
    return (
      <div className="message-image">
        <img 
          src={message.src} 
          alt={message.alt}
          style={{ maxWidth: '100%', borderRadius: '8px' }}
        />
      </div>
    )
  }
  
  return <div className="message-text">{message.content}</div>
}

// 使用示例
const [messages, setMessages] = useState([])

// 处理 SSE 事件
if (data.sub_type === 'a2a_progress_with_parts') {
  const { textContent, images } = handleImageEvent(data)
  
  // 添加文本消息
  if (textContent) {
    setMessages(prev => [...prev, {
      type: 'text',
      content: textContent,
      timestamp: data.created_at
    }])
  }
  
  // 添加图片消息
  images.forEach(img => {
    setMessages(prev => [...prev, {
      type: 'image',
      ...img
    }])
  })
}
```

关键要点：

- parts 数组：包含多个 part 对象，每个 part 的 type 字段标识内容类型（"text" 或 "image"）。
- text 类型：包含 text 字段，直接追加到消息文本中。
- image 类型：包含 base64 字段，是 PNG 格式图片的 base64 编码（不含 data:image/png;base64, 前缀）。
- answer 字段：同时包含纯文本版本的进度消息，供不支持 parts 解析的客户端使用。
- base64 图片渲染：使用 <img src="data:image/png;base64,{base64}" /> 即可直接显示。
- 性能优化：base64 字符串较长（通常 10KB-500KB），建议使用虚拟滚动或懒加载优化大量图片的渲染。

# File API 文件上传与下载

用于上传教学相关文件（图片、PDF、Word、PPT 等）并通过统一的文件 URL 进行预览或下载。

- 支持类型：image / pdf / txt / docx / pptx 等，单文件最大 10MB。
- POST /files/upload：multipart/form-data 批量上传文件，返回 file_id 与 remote_url。
- GET /files/{file_id}：按 file_id 下载或预览文件，返回二进制流。

```
POST /api/files/upload
Content-Type: multipart/form-data

// FormData 字段
files: File[]   // 必填，可多文件
user:  string   // 必填，用户 ID

// 返回示例
[
  {
    "file_id": "uuid",
    "filename": "example.jpg",
    "file_type": "image",
    "remote_url": "/api/files/uuid",
    "size_bytes": 204800,
    "created_at": "2024-01-01T00:00:00"
  }
]
```

# MCP API 工具与服务器查询

与 MCP 服务编排相关的 HTTP 接口，用于查询已配置的 MCP 服务器及其实时工具列表。

- GET /mcp/tools：实时拉取所有启用 MCP 服务器的工具列表及参数（可能稍耗时）。
- GET /mcp/servers：查看配置文件中的 MCP 服务器与注册中心配置（不实时连服务器）。

```
GET /api/mcp/tools

// 返回示例
[
  {
    "server_name": "math_server",
    "connection_type": "stdio",
    "enabled": true,
    "tools": [
      {
        "name": "calculator",
        "description": "执行数学计算",
        "parameters": {
          "type": "object",
          "properties": {
            "expression": {
              "type": "string",
              "description": "数学表达式"
            }
          },
          "required": ["expression"]
        }
      }
    ]
  }
]
```

# Recommendation API 推荐与日常

提供个性化推荐问题、全平台热门问题、“懂你的日常”事项推荐，以及高频词云统计的接口。支持 namespace_id 场景隔离，推荐及日常功能兼具“用户中长期专属记忆”与“近期行为、会话上下文”的协同预测。

- GET /recommendations/questions：获取个性化问题推荐，支持参数 user, namespace_id, conversation_id (传入会话ID将结合50%记忆与50%上下文推理)。
- GET /recommendations/routines：获取“懂你的日常”事项标签推荐，返回如“复习、长跑”的极简独立词汇。支持 user(必填), limit(返回数量, 默认5), namespace_id 过滤。
- GET /quick-questions：返回全量大盘热门快捷问题，传 namespace_id 限定场景过滤。
- GET /wordcloud：返回近 N 天高频词云数据。

```
// 1. 个性化联想提问（记忆与上下文协同）
GET /api/recommendations/questions?user=user_123&namespace_id=namespace_001&conversation_id=conv_888

// 响应示例
{
  "questions": [
    "我们继续深挖一下刚才的考点",
    "帮我分析下错题考的知识点",
    "英语阅读的新题型怎么做",
    "这道题的解题思路是什么"
  ]
}

// 2. 懂你的日常事项推荐
GET /api/recommendations/routines?user=user_123&limit=4&namespace_id=namespace_001

// 响应示例
{
  "routines": [
    "数学复习",
    "背单词",
    "钢琴考级",
    "跑步"
  ]
}

// 3. 热门问题（带场景过滤）
GET /api/quick-questions?namespace_id=namespace_001

// 4. 词云（带场景过滤）
GET /api/wordcloud?days=7&namespace_id=namespace_001
```

# Schedule API 日程管理

提供基于单个用户或家庭/设备组（group_id）的统一的日程管理与提醒查询接口。

- GET /schedules：根据 user_id 或 group_id 查询相关的日程提醒列表。如果传 user_id，则返回该用户的日程；如果传 group_id，则返回该组内所有用户的日程。

```
// 根据组 ID 查询组成员日程
GET /api/schedules?group_id=MAC_A1_B2_C3

// 或者根据用户 ID 查询单人日程
GET /api/schedules?user_id=user_123

// 响应示例
{
  "schedules": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "去看牙医",
      "reminder_date": "2026-04-15",
      "reminder_time": "14:00:00",
      "creator_id": "user_123",
      "creator_name": "张三"
    },
    {
      "id": "11ab3400-c29b-41d4-a716-446655440123",
      "title": "购买日用品",
      "reminder_date": "2026-04-16",
      "reminder_time": "18:30:00",
      "creator_id": "user_456",
      "creator_name": "李四"
    }
  ]
}
```

# Agents API 智能体注册与调用

调用中心可获取并调用注册中心的智能体信息，支持注册、启用/禁用、测试连接及同步/流式调用。

- GET /agents：查询智能体列表，支持 enabled / keyword / agent_type 等过滤。
- POST /agents/{agent_id}/invoke：同步调用智能体，自动记录调用日志。
- POST /agents/{agent_id}/invoke/stream：流式调用智能体，按行输出 JSON。

```
GET /api/agents?enabled=true&keyword=math

POST /api/agents/agent_123/invoke
Content-Type: application/json

{
  "query": "请讲解勾股定理",
  "context": { "grade": "8" },
  "user_id": "user_123"
}
```

# Skills API 技能中心

技能中心用于查询/安装/启用技能包。调用中心主要使用查询和启用/禁用接口。

- GET /skills：查询技能列表，支持 installed / enabled / keyword。
- POST /skills/{skill_id}/enable：启用技能。
- POST /skills/{skill_id}/disable：禁用技能。

```
GET /api/skills?installed=true&enabled=true

POST /api/skills/skill_abc/enable
```

# Namespaces API 场景配置

场景（命名空间）用于区分不同业务域配置。调用中心在切换场景时拉取可用场景与完整配置。教育:80b576bf-eb41-44dd-ad5a-e3d8cfd3409d。超级电视:f671e4d4-6345-48ff-a547-fae9bb198032

- GET /namespaces：查询场景列表，支持 enabled / keyword。
- GET /namespaces/{namespace_id}/full-config：获取场景完整配置（agents、mcp、skills）。

```
GET /api/namespaces?enabled=true

GET /api/namespaces/namespace_001/full-config
```

# Personas API 用户画像

用户画像用于指导对话风格或教学定位，适合运营端或后台管理使用。调用中心可按需查询。

- GET /personas/user/{user_id}：查询用户当前激活画像。
- GET /personas/user/{user_id}/history：查询用户画像版本历史。

```
GET /api/personas/user/user_123?active_only=true
```

# Tags API 标签管理

标签用于技能、画像等资源的归类筛选，适合管理端使用。

- GET /tags：查询标签列表，支持 category / keyword。
- POST /tags：创建标签。

```
GET /api/tags?category=subject&keyword=math
```

# Call Logs API 调用日志

调用日志用于统计智能体与 MCP 调用情况，支持分页、统计和趋势分析。

- GET /call-logs：分页查询调用日志，支持 caller_type / status / user_id 等过滤。
- GET /call-logs/stats：调用统计指标（成功率、平均耗时等）。
- GET /call-logs/daily：按天统计调用趋势。

```
GET /api/call-logs?caller_type=agent&status=success&page=1&page_size=20

GET /api/call-logs/stats?caller_type=mcp
```

# Skills Gateway 文件与流式执行

Skills Gateway 提供文件上传与 Agent 流式执行能力（/upload 与 /agent/stream）。这些接口不在 /api 前缀下。

- POST /upload：上传文件并创建会话，返回 session_id。
- POST /agent/stream：基于 messages 进行流式执行，支持 session_id 复用。

```
POST /upload
Content-Type: multipart/form-data

files: File[]

POST /agent/stream
Content-Type: application/json

{
  "messages": [
    { "role": "user", "content": "请总结上传文件" }
  ],
  "session_id": "session_123"
}
```

# 统一路由优先级说明

统一后端将多个服务合并为单入口，路由匹配优先级如下，避免接口冲突时理解错误来源。

```
1) /health, /docs, /openapi.json
2) /upload, /agent/stream, /outputs/*
3) /api/agents, /api/mcp, /api/skills, /api/namespaces, /api/personas, /api/tags, /api/call-logs
4) /api/chat, /api/conversations, /api/files, /api/messages, /api/recommendations, /api/mcp/tools, /api/mcp/servers
5) SPA 静态资源与前端路由
```

# Memory API 记忆引擎接口

独立的三层汇聚记忆引擎服务接口，用于处理从短期的行为流水反馈(Hot)、提取的习惯偏好(Warm)，到固化的核心规则(Cold)。

- POST /api/memory/perceive：异步摄入用户最新的微小反馈或日志（不阻碍主代理）。
- POST /api/memory/recall：供主代理在任务前组装私有的偏好和背景补丁。
- GET /api/memory/dashboard/{user_id}：控制台面板专用，返回结构化的三层记忆状态。

1. 摄入用户的反馈流水 (Perceive)

```
POST /api/memory/perceive
Content-Type: application/json

{
  "user_id": "user_001",
  "source": "chat",
  "event_type": "feedback",
  "content": "请深色模式渲染",
  "metadata": {}
}
```

2. 提取三层补丁 Context (Recall)

```
POST /api/memory/recall
Content-Type: application/json

{
  "user_id": "user_001",
  "task_description": "帮我设计一下前端UI页面",
  "max_tokens": 500
}

// 响应示例
{
  "prompt_patch": "### AI长期记忆参考...
[核心原则]...
[近期流水]...",
  "relevant_tags": ["UI"]
}
```

3. 获取记忆引擎控制台结构化数据 (Dashboard)

```
GET /api/memory/dashboard/{user_id}

// 响应示例
{
  "stats": {
    "hotCount": 20,
    "warmHits": 10,
    "coldRules": 3,
    "totalTokens": 530,
    "domainDistribution": [{"name": "UI设计", "value": 60}]
  },
  "hot": [{"id": 0, "time": "2026-04-07 15:30", "verb": "feedback", "content": "按钮文字再大一点"}],
  "warm": [{"id": 0, "domain": "UI设计", "content": "偏好蓝色调", "weight": 85}],
  "cold": [{"id": 1, "domain": "全局", "content": "必须注意数据脱敏"}]
}
```

# Memory API 记忆引擎接口

独立的三层汇聚记忆引擎服务接口，用于处理从短期的行为流水反馈(Hot)、提取的习惯偏好(Warm)，到固化的核心规则(Cold)。

- POST /api/memory/perceive：异步摄入用户最新的微小反馈或日志（不阻碍主代理）。
- POST /api/memory/recall：供主代理在任务前组装私有的偏好和背景补丁。
- GET /api/memory/dashboard/{user_id}：控制台面板专用，返回结构化的三层记忆状态。

1. 摄入用户的反馈流水 (Perceive)

```
POST /api/memory/perceive
Content-Type: application/json

{
  "user_id": "user_001",
  "source": "chat",
  "event_type": "feedback",
  "content": "请深色模式渲染",
  "metadata": {}
}
```

2. 提取三层补丁 Context (Recall)

```
POST /api/memory/recall
Content-Type: application/json

{
  "user_id": "user_001",
  "task_description": "帮我设计一下前端UI页面",
  "max_tokens": 500
}

// 响应示例
{
  "prompt_patch": "### AI长期记忆参考...
[核心原则]...
[近期流水]...",
  "relevant_tags": ["UI"]
}
```

3. 获取记忆引擎控制台结构化数据 (Dashboard)

```
GET /api/memory/dashboard/{user_id}

// 响应示例
{
  "stats": {
    "hotCount": 20,
    "warmHits": 10,
    "coldRules": 3,
    "totalTokens": 530,
    "domainDistribution": [{"name": "UI设计", "value": 60}]
  },
  "hot": [{"id": 0, "time": "2026-04-07 15:30", "verb": "feedback", "content": "按钮文字再大一点"}],
  "warm": [{"id": 0, "domain": "UI设计", "content": "偏好蓝色调", "weight": 85}],
  "cold": [{"id": 1, "domain": "全局", "content": "必须注意数据脱敏"}]
}
```

