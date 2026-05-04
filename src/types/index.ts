/** 密码配置选项 */
export interface PasswordOptions {
  /** 密码长度（4-32） */
  length: number
  /** 是否包含大写字母 */
  uppercase: boolean
  /** 是否包含小写字母 */
  lowercase: boolean
  /** 是否包含数字 */
  numbers: boolean
  /** 是否包含特殊符号 */
  symbols: boolean
  /** 是否排除易混淆字符 */
  excludeAmbiguous: boolean
}

/** 密码强度等级 */
export type StrengthLevel = 'weak' | 'medium' | 'strong' | 'very-strong'

/** 密码强度信息 */
export interface StrengthInfo {
  level: StrengthLevel
  label: string
  score: number // 0-100
  color: string
}

/** 历史记录条目 */
export interface HistoryItem {
  id: string
  password: string
  createdAt: number
}

/** 密码校验结果 */
export interface ValidationResult {
  /** 是否通过所有校验 */
  valid: boolean
  /** 校验项列表 */
  checks: ValidationCheck[]
}

/** 单项校验结果 */
export interface ValidationCheck {
  label: string
  passed: boolean
}
