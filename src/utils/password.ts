import type { PasswordOptions, StrengthInfo, ValidationResult, ValidationCheck } from '../types'

/** 易混淆字符集合 */
const AMBIGUOUS_CHARS = '0O1lI'

/** 大写字母 */
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
/** 小写字母 */
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
/** 数字 */
const NUMBERS = '0123456789'
/** 特殊符号 */
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'

/**
 * 根据配置生成随机密码
 */
export function generatePassword(options: PasswordOptions): string {
  let chars = ''
  if (options.uppercase) chars += UPPERCASE
  if (options.lowercase) chars += LOWERCASE
  if (options.numbers) chars += NUMBERS
  if (options.symbols) chars += SYMBOLS

  // 至少选择一种字符类型
  if (chars.length === 0) {
    chars = LOWERCASE + NUMBERS
  }

  // 排除易混淆字符
  if (options.excludeAmbiguous) {
    chars = chars.split('').filter((c) => !AMBIGUOUS_CHARS.includes(c)).join('')
  }

  let password = ''
  for (let i = 0; i < options.length; i++) {
    const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0] % chars.length
    password += chars[randomIndex]
  }

  return password
}

/**
 * 生成包含指定关键词的密码
 * @param keyword 必须包含的关键词
 * @param totalLength 密码总长度
 * @param options 字符类型配置
 */
export function generatePasswordWithKeyword(
  keyword: string,
  totalLength: number,
  options: Pick<PasswordOptions, 'uppercase' | 'lowercase' | 'numbers' | 'symbols' | 'excludeAmbiguous'>
): string {
  // 如果关键词长度超过总长度，直接返回关键词
  if (keyword.length >= totalLength) {
    return keyword
  }

  // 构建可用字符集
  let chars = ''
  if (options.uppercase) chars += UPPERCASE
  if (options.lowercase) chars += LOWERCASE
  if (options.numbers) chars += NUMBERS
  if (options.symbols) chars += SYMBOLS

  if (chars.length === 0) {
    chars = LOWERCASE + NUMBERS
  }

  if (options.excludeAmbiguous) {
    chars = chars.split('').filter((c) => !AMBIGUOUS_CHARS.includes(c)).join('')
  }

  // 计算需要填充的字符数
  const fillCount = totalLength - keyword.length

  // 生成填充字符
  let fill = ''
  for (let i = 0; i < fillCount; i++) {
    const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0] % chars.length
    fill += chars[randomIndex]
  }

  // 将关键词随机插入到填充字符串中
  const insertPos = crypto.getRandomValues(new Uint32Array(1))[0] % (fill.length + 1)
  return fill.slice(0, insertPos) + keyword + fill.slice(insertPos)
}

/**
 * 校验密码是否符合条件
 */
export function validatePassword(password: string): ValidationResult {
  const checks: ValidationCheck[] = [
    { label: '长度至少 8 位', passed: password.length >= 8 },
    { label: '包含大写字母 (A-Z)', passed: /[A-Z]/.test(password) },
    { label: '包含小写字母 (a-z)', passed: /[a-z]/.test(password) },
    { label: '包含数字 (0-9)', passed: /[0-9]/.test(password) },
    { label: '包含特殊符号 (!@#$%...)', passed: /[^A-Za-z0-9]/.test(password) },
    { label: '不包含空格', passed: !/\s/.test(password) },
  ]

  return {
    valid: checks.every((c) => c.passed),
    checks,
  }
}

/**
 * 检测密码强度
 */
export function getPasswordStrength(password: string): StrengthInfo {
  const length = password.length
  let score = 0

  // 长度评分（最高 40 分）
  score += Math.min(length * 4, 40)

  // 字符类型评分（最高 60 分）
  const hasUpper = /[A-Z]/.test(password)
  const hasLower = /[a-z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const hasSymbol = /[^A-Za-z0-9]/.test(password)

  const typeCount = [hasUpper, hasLower, hasNumber, hasSymbol].filter(Boolean).length
  score += typeCount * 15

  // 根据分数确定等级
  if (score < 30) {
    return { level: 'weak', label: '弱', score, color: '#ef4444' }
  } else if (score < 50) {
    return { level: 'medium', label: '中', score, color: '#f59e0b' }
  } else if (score < 75) {
    return { level: 'strong', label: '强', score, color: '#10b981' }
  } else {
    return { level: 'very-strong', label: '极强', score, color: '#6366f1' }
  }
}
