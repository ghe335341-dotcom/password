import { useState, useEffect, useCallback } from 'react'
import type { PasswordOptions } from '../types'
import { generatePassword, getPasswordStrength } from '../utils/password'
import { getSavedOptions, saveOptions, addHistory } from '../utils/storage'
import StrengthMeter from './StrengthMeter'

export default function PasswordGenerator() {
  const [options, setOptions] = useState<PasswordOptions>(getSavedOptions)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  // 生成密码
  const generate = useCallback(() => {
    const pwd = generatePassword(options)
    setPassword(pwd)
  }, [options])

  // 配置变化时自动刷新密码
  useEffect(() => {
    generate()
  }, [generate])

  // 保存配置
  useEffect(() => {
    saveOptions(options)
  }, [options])

  // 复制到剪贴板
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      addHistory(password)
    } catch {
      // 复制失败时静默处理
    }
  }

  // 一键生成（重新生成并保存历史）
  const handleGenerate = () => {
    generate()
    addHistory(password)
  }

  const strength = getPasswordStrength(password)

  return (
    <div className="w-full max-w-lg mx-auto p-6">
      {/* 密码展示区域 */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
        <div className="text-2xl font-mono break-all select-all mb-3">
          {password || '点击生成密码'}
        </div>
        <StrengthMeter strength={strength} />
      </div>

      {/* 操作按钮 */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={handleGenerate}
          className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer"
        >
          生成密码
        </button>
        <button
          onClick={handleCopy}
          className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
        >
          {copied ? '已复制 ✓' : '复制密码'}
        </button>
      </div>

      {/* 配置选项 */}
      <div className="space-y-4">
        {/* 密码长度 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            密码长度: {options.length}
          </label>
          <input
            type="range"
            min={4}
            max={32}
            value={options.length}
            onChange={(e) => setOptions({ ...options, length: Number(e.target.value) })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>4</span>
            <span>32</span>
          </div>
        </div>

        {/* 字符类型 */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.uppercase}
              onChange={(e) => setOptions({ ...options, uppercase: e.target.checked })}
              className="rounded"
            />
            <span className="text-sm text-gray-700">大写字母 (A-Z)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.lowercase}
              onChange={(e) => setOptions({ ...options, lowercase: e.target.checked })}
              className="rounded"
            />
            <span className="text-sm text-gray-700">小写字母 (a-z)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.numbers}
              onChange={(e) => setOptions({ ...options, numbers: e.target.checked })}
              className="rounded"
            />
            <span className="text-sm text-gray-700">数字 (0-9)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.symbols}
              onChange={(e) => setOptions({ ...options, symbols: e.target.checked })}
              className="rounded"
            />
            <span className="text-sm text-gray-700">特殊符号 (!@#$%...)</span>
          </label>
        </div>

        {/* 排除易混淆字符 */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={options.excludeAmbiguous}
            onChange={(e) => setOptions({ ...options, excludeAmbiguous: e.target.checked })}
            className="rounded"
          />
          <span className="text-sm text-gray-700">排除易混淆字符 (0/O/1/l/I)</span>
        </label>
      </div>
    </div>
  )
}
