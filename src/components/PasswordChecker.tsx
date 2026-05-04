import { useState } from 'react'
import { getPasswordStrength, validatePassword } from '../utils/password'
import StrengthMeter from './StrengthMeter'

export default function PasswordChecker() {
  const [inputPassword, setInputPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const strength = inputPassword ? getPasswordStrength(inputPassword) : null
  const validation = inputPassword ? validatePassword(inputPassword) : null

  return (
    <div className="w-full max-w-lg mx-auto p-6 pt-0">
      <div className="border border-gray-200 rounded-lg p-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3">手动检测密码</h2>

        {/* 密码输入框 */}
        <div className="relative mb-4">
          <input
            type={showPassword ? 'text' : 'password'}
            value={inputPassword}
            onChange={(e) => setInputPassword(e.target.value)}
            placeholder="在此输入密码进行检测..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            {showPassword ? '隐藏' : '显示'}
          </button>
        </div>

        {/* 强度检测结果 */}
        {strength && (
          <div className="mb-4">
            <StrengthMeter strength={strength} />
          </div>
        )}

        {/* 条件校验结果 */}
        {validation && (
          <div className="space-y-1.5">
            <p className="text-xs text-gray-500 mb-2">密码条件检查：</p>
            {validation.checks.map((check, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <span
                  className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-xs font-bold ${
                    check.passed
                      ? 'bg-green-100 text-green-600'
                      : 'bg-red-100 text-red-500'
                  }`}
                >
                  {check.passed ? '✓' : '✗'}
                </span>
                <span className={check.passed ? 'text-gray-600' : 'text-red-500'}>
                  {check.label}
                </span>
              </div>
            ))}
            {validation.valid && (
              <p className="text-xs text-green-600 mt-2 font-medium">
                ✓ 该密码符合所有安全条件
              </p>
            )}
            {!validation.valid && (
              <p className="text-xs text-red-500 mt-2 font-medium">
                ✗ 该密码未通过部分条件检查
              </p>
            )}
          </div>
        )}

        {/* 空状态提示 */}
        {!inputPassword && (
          <p className="text-xs text-gray-400 text-center py-4">
            输入密码后自动检测强度和条件
          </p>
        )}
      </div>
    </div>
  )
}
