import { useEvents } from '../../context/EventContext'

export default function AdminDashboard() {
  const { stats } = useEvents()

  const cards = [
    { label: 'Total Events', value: stats.totalEvents, color: 'bg-indigo-50 text-indigo-700' },
    { label: 'Published Events', value: stats.publishedEvents, color: 'bg-emerald-50 text-emerald-700' },
    { label: 'Total Registrations', value: stats.totalRegistrations, color: 'bg-amber-50 text-amber-700' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl border p-5">
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className={`text-3xl font-bold mt-2 inline-block px-3 py-1 rounded-lg ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
