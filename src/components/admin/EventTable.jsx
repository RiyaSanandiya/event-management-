import { Link } from 'react-router-dom'
import Badge from '../common/Badge'
import Button from '../common/Button'
import { formatEventDateRange } from '../../utils/helpers'

export default function EventTable({ events, onDelete, onTogglePublish, getSeats }) {
  if (!events.length) {
    return (
      <div className="text-center py-12 text-slate-500 bg-white rounded-xl border">
        No events yet. Click "Add Event" to create one.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Seats</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {events.map((event) => (
              <tr key={event.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-800">{event.name}</td>
                <td className="px-4 py-3"><Badge label={event.category} /></td>
                <td className="px-4 py-3">{formatEventDateRange(event.date, event.endDate)}</td>
                <td className="px-4 py-3">{event.location}</td>
                <td className="px-4 py-3">{getSeats(event)}/{event.totalSeats}</td>
                <td className="px-4 py-3"><Badge label={event.status} type={event.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/admin/events/${event.id}/edit`}>
                      <Button variant="secondary" size="sm">Edit</Button>
                    </Link>
                    <Button variant="secondary" size="sm" onClick={() => onTogglePublish(event.id)}>
                      {event.status === 'published' ? 'Unpublish' : 'Publish'}
                    </Button>
                    <Link to={`/admin/events/${event.id}/registrations`}>
                      <Button variant="ghost" size="sm">Registrations</Button>
                    </Link>
                    <Button variant="danger" size="sm" onClick={() => onDelete(event)}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
