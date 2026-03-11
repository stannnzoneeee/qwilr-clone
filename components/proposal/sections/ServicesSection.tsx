import type { ServicesSection as ServicesSectionType } from '@/types/proposal'

export default function ServicesSection({ section }: { section: ServicesSectionType }) {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">{section.heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {section.items.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <span className="text-3xl">{item.icon}</span>
              <h3 className="text-lg font-semibold text-gray-900 mt-3 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
