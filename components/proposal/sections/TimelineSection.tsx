import type { TimelineSection as TimelineSectionType } from '@/types/proposal'

export default function TimelineSection({ section }: { section: TimelineSectionType }) {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">{section.heading}</h2>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-brand-100" />
          <div className="space-y-8">
            {section.phases.map((phase, i) => (
              <div key={i} className="flex gap-6 relative">
                <div className="w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 z-10">
                  {phase.phase}
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5 flex-1 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{phase.title}</h3>
                    <span className="text-xs text-brand-500 font-medium bg-brand-50 px-2 py-1 rounded-full">{phase.duration}</span>
                  </div>
                  <p className="text-sm text-gray-500">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
