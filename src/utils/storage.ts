import type { HistoryItem, PasswordOptions } from '../types'

/** localStorage 键名 */
const KEYS = {
  HISTORY: 'password_history',
  CONFIG: 'password_config',
} as const

/** 最大历史记录条数 */
const MAX_HISTORY = 10

/** 默认密码配置 */
export const DEFAULT_OPTIONS: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: false,
  excludeAmbiguous: false,
}

/**
 * 获取历史记录
 */
export function getHistory(): HistoryItem[] {
  try {
    const data = localStorage.getItem(KEYS.HISTORY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

/**
 * 保存历史记录
 */
export function saveHistory(history: HistoryItem[]): void {
  try {
    localStorage.setItem(KEYS.HISTORY, JSON.stringify(history.slice(0, MAX_HISTORY)))
  } catch {
    // localStorage 写入失败时静默处理
  }
}

/**
 * 添加一条历史记录
 */
export function addHistory(password: string): HistoryItem[] {
  const history = getHistory()
  const newItem: HistoryItem = {
    id: crypto.randomUUID(),
    password,
    createdAt: Date.now(),
  }
  const updated = [newItem, ...history].slice(0, MAX_HISTORY)
  saveHistory(updated)
  return updated
}

/**
 * 删除单条历史记录
 */
export function removeHistory(id: string): HistoryItem[] {
  const history = getHistory()
  const updated = history.filter((item) => item.id !== id)
  saveHistory(updated)
  return updated
}

/**
 * 清空历史记录
 */
export function clearHistory(): void {
  localStorage.removeItem(KEYS.HISTORY)
}

/**
 * 获取保存的配置
 */
export function getSavedOptions(): PasswordOptions {
  try {
    const data = localStorage.getItem(KEYS.CONFIG)
    return data ? { ...DEFAULT_OPTIONS, ...JSON.parse(data) } : DEFAULT_OPTIONS
  } catch {
    return DEFAULT_OPTIONS
  }
}

/**
 * 保存配置
 */
export function saveOptions(options: PasswordOptions): void {
  try {
    localStorage.setItem(KEYS.CONFIG, JSON.stringify(options))
  } catch {
    // localStorage 写入失败时静默处理
  }
}
