import { customAlphabet } from 'nanoid'
import { format } from 'date-fns'
import type { PricingItem } from '@/types/proposal'

const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 10)

export function generateSlug(): string {
  return nanoid()
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy')
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function calcTotal(items: PricingItem[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0)
}

export function getShareUrl(slug: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'
  return `${base}/p/${slug}`
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    draft:    'bg-gray-100 text-gray-600',
    sent:     'bg-blue-100 text-blue-600',
    accepted: 'bg-green-100 text-green-700',
    declined: 'bg-red-100 text-red-600',
  }
  return map[status] ?? 'bg-gray-100 text-gray-600'
}
