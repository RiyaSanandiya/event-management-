import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useEvents } from '../../context/EventContext'
import { useToast } from '../../context/ToastContext'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { formatEventDateRange, isEventUpcoming } from '../../utils/helpers'

export default function MyEvents() {
  const { user } = useAuth()
  const { events, getUserRegistrations, cancelRegistration } = useEvents()
  const { showToast } = useToast()
  const [cancelTarget, setCancelTarget] = useState(null)

  const myRegs = getUserRegistrations(user.id)

  const myEvents = myRegs
    .map((reg) => {
      const event = events.find((e) => e.id === reg.eventId)
      if (!event) return null
      return { ...event, registeredAt: reg.registeredAt }
    })
    .filter(Boolean)

  const handleCancel = () => {
    if (!cancelTarget) return
    cancelRegistration(cancelTarget.id, user.id)
    showToast('Registration cancelled')
    setCancelTarget(null)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">My Events</h1>

      {myEvents.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border">
          <p className="text-slate-500 mb-4">You haven't registered for any events yet.</p>
          <Link to="/events"><Button>Browse Events</Button></Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myEvents.map((event) => {
            const upcoming = isEventUpcoming(event)
            return (
              <div key={event.id} className="bg-white rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Link to={`/events/${event.id}`} className="font-semibold text-slate-800 hover:text-indigo-600">
                      {event.name}
                    </Link>
                    <Badge label={upcoming ? 'Upcoming' : 'Past'} type={upcoming ? 'Upcoming' : 'Past'} />
                  </div>
                  <p className="text-sm text-slate-500">{formatEventDateRange(event.date, event.endDate)} · {event.location}</p>
                </div>
                {upcoming && (
                  <Button variant="danger" size="sm" onClick={() => setCancelTarget(event)}>
                    Cancel
                  </Button>
                )}
              </div>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={!!cancelTarget}
        title="Cancel Registration"
        message={`Cancel registration for "${cancelTarget?.name}"?`}
        confirmText="Cancel Registration"
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </div>
  )
}
