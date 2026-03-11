import type { PricingSection as PricingSectionType } from '@/types/proposal'
import { formatCurrency, calcTotal } from '@/lib/utils'

export default function PricingSection({ section }: { section: PricingSectionType }) {
  const total = calcTotal(section.items)

  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">{section.heading}</h2>
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left text-sm font-medium text-gray-500 px-6 py-4">Service</th>
                <th className="text-left text-sm font-medium text-gray-500 px-6 py-4">Details</th>
                <th className="text-right text-sm font-medium text-gray-500 px-6 py-4">Price</th>
              </tr>
            </thead>
            <tbody>
              {section.items.map((item, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="px-6 py-4 text-gray-900 font-medium text-sm">{item.label}</td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{item.description}</td>
                  <td className="px-6 py-4 text-gray-900 font-medium text-sm text-right">{formatCurrency(item.amount)}</td>
                </tr>
              ))}
              <tr className="bg-brand-50">
                <td colSpan={2} className="px-6 py-4 text-brand-700 font-semibold">Total</td>
                <td className="px-6 py-4 text-brand-700 font-bold text-right text-lg">{formatCurrency(total)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        {section.note && (
          <p className="text-center text-sm text-gray-400 mt-4">{section.note}</p>
        )}
      </div>
    </section>
  )
}
