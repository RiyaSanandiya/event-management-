import { Link, useParams } from 'react-router-dom'
import { format } from 'date-fns'
import { useEvents } from '../../context/EventContext'
import { getFromStorage, KEYS } from '../../utils/storage'
import Button from '../../components/common/Button'

export default function AdminRegistrations() {
  const { id } = useParams()
  const { getEventById, getRegistrationsForEvent } = useEvents()
  const event = getEventById(id)
  const registrations = getRegistrationsForEvent(id)
  const users = getFromStorage(KEYS.users) || []

  if (!event) {
    return <p className="text-slate-500">Event not found.</p>
  }

  const rows = registrations.map((reg) => {
    const user = users.find((u) => u.id === reg.userId)
    return {
      ...reg,
      name: user?.name || 'Unknown',
      email: user?.email || '-',
    }
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Registrations</h1>
          <p className="text-sm text-slate-500 mt-1">{event.name}</p>
        </div>
        <Link to="/admin/events">
          <Button variant="secondary">Back to Events</Button>
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="bg-white rounded-xl border p-10 text-center text-slate-500">
          No one has registered for this event yet.
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Registered On</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3">{row.name}</td>
                  <td className="px-4 py-3">{row.email}</td>
                  <td className="px-4 py-3">
                    {format(new Date(row.registeredAt), 'MMM dd, yyyy hh:mm a')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
