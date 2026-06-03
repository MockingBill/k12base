import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'

interface MarkdownRendererProps {
  content: string
  className?: string
}

export default function MarkdownRenderer({
  content,
  className = '',
}: MarkdownRendererProps) {
  return (
    <div className={`markdown-content text-sm ${className}`}>
      <style>{`
        .markdown-content .katex-display {
          margin: 0.5rem 0;
          overflow-x: auto;
        }
        .markdown-content .katex {
          font-size: 0.9em;
        }
        .markdown-content code {
          word-break: break-word;
        }
        .markdown-content pre {
          max-height: 200px;
          overflow: auto;
        }
      `}</style>
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          // 自定义 Markdown 渲染样式
          p: ({ children }) => <p className="mb-1 leading-relaxed">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-3 mb-1 text-xs">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-3 mb-1 text-xs">{children}</ol>,
          li: ({ children }) => <li className="mb-0.5">{children}</li>,
          code: (props: any) => {
            const { inline, children } = props
            return inline ? (
              <code className="bg-opacity-50 px-1 py-0.5 rounded text-xs font-mono break-all">
                {children}
              </code>
            ) : (
              <pre className="bg-opacity-70 p-2 rounded text-xs font-mono overflow-x-auto my-1 max-w-full">
                <code>{children}</code>
              </pre>
            )
          },
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-opacity-50 pl-2 py-1 my-1 text-xs opacity-90">
              {children}
            </blockquote>
          ),
          h1: ({ children }) => <h1 className="text-sm font-bold mb-1">{children}</h1>,
          h2: ({ children }) => <h2 className="text-xs font-bold mb-1">{children}</h2>,
          h3: ({ children }) => <h3 className="text-xs font-bold mb-1">{children}</h3>,
          hr: () => <hr className="my-1 opacity-50" />,
          a: ({ href, children }) => (
            <a
              href={href}
              className="underline opacity-80 hover:opacity-100"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          table: ({ children }) => (
            <table className="border-collapse w-full my-1 text-xs border-opacity-50">
              {children}
            </table>
          ),
          th: ({ children }) => (
            <th className="border px-1 py-0.5 text-left font-semibold opacity-75">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border px-1 py-0.5">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
