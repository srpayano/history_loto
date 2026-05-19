import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date, options: Intl.DateTimeFormatOptions = {}): string {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  }
  
  return new Date(date).toLocaleDateString('es-DO', defaultOptions)
}

export function formatTime(date: string | Date): string {
  return new Date(date).toLocaleTimeString('es-DO', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-DO', {
    style: 'currency',
    currency: 'DOP',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function generateLotteryNumbers(count: number = 3): string[] {
  const numbers: string[] = []
  for (let i = 0; i < count; i++) {
    numbers.push(Math.floor(Math.random() * 10000).toString().padStart(4, '0'))
  }
  return numbers
}

export function getLotteryColor(lotteryId: string): string {
  const colors: Record<string, string> = {
    loterianacional: '#3B82F6',
    leidsa: '#8B5CF6',
    loteka: '#10B981',
    laprimera: '#EF4444',
    real: '#F59E0B',
    anguila: '#EC4899',
  }
  
  return colors[lotteryId] || '#6B7280'
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  }
  
  return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function formatNumber(number: number): string {
  return new Intl.NumberFormat('es-DO').format(number)
}

export function calculateDaysBetween(startDate: Date, endDate: Date = new Date()): number {
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export function isValidDate(date: string): boolean {
  return !isNaN(Date.parse(date))
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}