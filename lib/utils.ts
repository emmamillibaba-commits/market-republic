import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// Commission calculation
export function calculateCommission(amount: number): { commission: number; sellerEarnings: number } {
  const commissionRate = amount < 10000 ? 0.1 : 0.15
  const commission = amount * commissionRate
  const sellerEarnings = amount - commission
  return { commission, sellerEarnings }
}

// Format currency to NGN
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(amount)
}

// Format date
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(typeof date === 'string' ? new Date(date) : date)
}

// Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate phone number (Nigerian)
export function isValidNigerianPhone(phone: string): boolean {
  const phoneRegex = /^(\+234|0)[789]\d{9}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

// Generate order tracking number
export function generateTrackingNumber(): string {
  const prefix = 'MR'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `${prefix}-${timestamp}-${random}`
}

// Subscription pricing
export const SUBSCRIPTION_PRICING = {
  seller: {
    monthly: 1667,
    yearly: 5000,
  },
  affiliate: {
    monthly: 833,
    yearly: 2500,
  },
  international_seller: {
    monthly: 2500,
    yearly: 7500,
  },
  job_seeker: {
    monthly: 1000,
    yearly: 3000,
  },
} as const

// Platform constants
export const PLATFORM_CONSTANTS = {
  MAX_EBOOK_PRICE: 3000,
  MIN_WITHDRAWAL: 5000,
  SELLER_COMMISSION_THRESHOLD: 10000,
  SELLER_COMMISSION_LOW: 0.1, // 10%
  SELLER_COMMISSION_HIGH: 0.15, // 15%
  AFFILIATE_COMMISSION: 0.05, // 5%
  ADMIN_FEE: 0.02, // 2%
} as const

// Order status colors
export const ORDER_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

// Truncate text
export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}
