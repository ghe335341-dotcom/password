import { useState, useCallback } from 'react'
import { generatePasswordWithKeyword, getPasswordStrength } from '../utils/password'
import { addHistory } from '../utils/storage'
import StrengthMeter from './StrengthMeter'

export default function KeywordPassword() {
  const [keyword, setKeyword] = useState('')
  const [totalLength, setTotalLength] = useState(16)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(false)
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = useCallback(() => {
    if (!keyword.trim()) return
    const pwd = generatePasswordWithKeyword(keyword.trim(), totalLength, {
      uppercase: includeUppercase,
      lowercase: includeLowercase,
      numbers: includeNumbers,
      symbols: includeSymbols,
      excludeAmbiguous,
    })
    setPassword(pwd)
  }, [keyword, totalLength, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeAmbiguous])

  const handleCopy = async () => {
    if (!password) return
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      addHistory(password)
    } catch {
      // 复制失败时静默处理
    }
  }

  const handleGenerateAndSave = () => {
    generate()
    if (password) {
      addHistory(password)
    }
  }

  const strength = password ? getPasswordStrength(password) : null

  return (
    <div className="w-full max-w-lg mx-auto p-6 pt-0">
      <div className="border border-gray-200 rounded-lg p-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3">包含关键词的密码</h2>

        {/* 关键词输入 */}
        <div className="mb-4">
          <label className="block text-xs text-gray-500 mb-1">输入关键词</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="例如：公司名、账号名..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
        </div>

        {/* 密码长度 */}
        <div className="mb-4">
          <label className="block text-xs text-gray-500 mb-1">
            密码总长度: {totalLength}
          </label>
          <input
            type="range"
            min={Math.max(keyword.length || 4, 4)}
            max={32}
            value={totalLength}
            onChange={(e) => setTotalLength(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>{Math.max(keyword.length || 4, 4)}</span>
            <span>32</span>
          </div>
        </div>

        {/* 字符类型选项 */}
        <div className="mb-4 space-y-2">
          <p className="text-xs text-gray-500">填充字符类型：</p>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">大写字母 (A-Z)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">小写字母 (a-z)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">数字 (0-9)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">特殊符号 (!@#$%...)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={excludeAmbiguous}
              onChange={(e) => setExcludeAmbiguous(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">排除易混淆字符 (0/O/1/l/I)</span>
          </label>
        </div>

        {/* 生成按钮 */}
        <button
          onClick={handleGenerateAndSave}
          disabled={!keyword.trim()}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors cursor-pointer mb-4"
        >
          生成包含关键词的密码
        </button>

        {/* 密码结果 */}
        {password && (
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-lg font-mono break-all select-all text-center mb-3">
              {password}
            </div>
            {strength && (
              <div className="mb-3">
                <StrengthMeter strength={strength} />
              </div>
            )}
            <button
              onClick={handleCopy}
              className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
            >
              {copied ? '已复制 ✓' : '复制密码'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
