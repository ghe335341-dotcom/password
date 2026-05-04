import { useState, useEffect } from 'react'
import type { HistoryItem } from '../types'
import { getHistory, removeHistory, clearHistory } from '../utils/storage'

export default function HistoryList() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    setHistory(getHistory())
  }, [])

  // 复制密码
  const handleCopy = async (item: HistoryItem) => {
    try {
      await navigator.clipboard.writeText(item.password)
      setCopiedId(item.id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      // 复制失败时静默处理
    }
  }

  // 删除单条记录
  const handleRemove = (id: string) => {
    const updated = removeHistory(id)
    setHistory(updated)
  }

  // 清空全部
  const handleClear = () => {
    clearHistory()
    setHistory([])
  }

  if (history.length === 0) {
    return null
  }

  return (
    <div className="w-full max-w-lg mx-auto p-6 pt-0">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-sm font-medium text-gray-700">历史记录</h2>
        <button
          onClick={handleClear}
          className="text-xs text-red-500 hover:text-red-700 transition-colors cursor-pointer"
        >
          清空全部
        </button>
      </div>
      <div className="space-y-2">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 gap-2"
          >
            <span className="font-mono text-sm truncate flex-1">{item.password}</span>
            <div className="flex gap-1 shrink-0">
              <button
                onClick={() => handleCopy(item)}
                className="text-xs px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors cursor-pointer"
              >
                {copiedId === item.id ? '已复制' : '复制'}
              </button>
              <button
                onClick={() => handleRemove(item.id)}
                className="text-xs px-2 py-1 bg-gray-200 rounded hover:bg-red-200 transition-colors cursor-pointer"
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
