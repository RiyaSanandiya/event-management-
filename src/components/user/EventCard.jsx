import { Link } from 'react-router-dom'
import Badge from '../common/Badge'
import { formatEventDateRange } from '../../utils/helpers'

export default function EventCard({ event, availableSeats }) {
  return (
    <Link
      to={`/events/${event.id}`}
      className="bg-white rounded-xl border overflow-hidden hover:shadow-md transition group"
    >
      <div className="h-44 bg-slate-200 overflow-hidden">
        {event.image ? (
          <img src={event.image} alt={event.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-slate-800 line-clamp-1">{event.name}</h3>
          <Badge label={event.category} />
        </div>
        <p className="text-sm text-slate-500 mb-1">{formatEventDateRange(event.date, event.endDate)}</p>
        <p className="text-sm text-slate-500 mb-3 line-clamp-1">{event.location}</p>
        <p className="text-xs font-medium text-indigo-600">
          {availableSeats} seats available
        </p>
      </div>
    </Link>
  )
}
