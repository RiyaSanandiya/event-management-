import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useEvents } from '../../context/EventContext'
import { useToast } from '../../context/ToastContext'
import Badge from '../../components/common/Badge'
import BackButton from '../../components/common/BackButton'
import Button from '../../components/common/Button'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { formatDateTime } from '../../utils/helpers'

export default function EventDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { showToast } = useToast()
  const {
    getEventById,
    getAvailableSeats,
    isUserRegistered,
    registerForEvent,
    cancelRegistration,
  } = useEvents()

  const [showCancel, setShowCancel] = useState(false)
  const event = getEventById(id)

  if (!event || event.status !== 'published') {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500 mb-4">Event not found or unavailable.</p>
        <BackButton to="/events" />
      </div>
    )
  }

  const seatsLeft = getAvailableSeats(event)
  const registered = isUserRegistered(event.id, user.id)
  const isFull = seatsLeft <= 0

  const handleRegister = () => {
    const result = registerForEvent(event.id, user.id)
    if (!result.ok) {
      showToast(result.message, 'error')
      return
    }
    showToast('Registered successfully!')
  }

  const handleCancel = () => {
    cancelRegistration(event.id, user.id)
    showToast('Registration cancelled')
    setShowCancel(false)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <BackButton to="/events" />

      <div className="bg-white rounded-xl border overflow-hidden">
        {event.image && (
          <img src={event.image} alt={event.name} className="w-full h-64 object-cover" />
        )}
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h1 className="text-2xl font-bold text-slate-800">{event.name}</h1>
            <Badge label={event.category} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600 mb-5">
            <p><span className="font-medium">Date:</span> {formatDateTime(event.date, event.time, event.endDate)}</p>
            <p><span className="font-medium">Location:</span> {event.location}</p>
            <p><span className="font-medium">Seats:</span> {seatsLeft} of {event.totalSeats} available</p>
          </div>

          <p className="text-slate-700 leading-relaxed mb-6">{event.description}</p>

          {registered ? (
            <Button variant="danger" onClick={() => setShowCancel(true)}>
              Cancel Registration
            </Button>
          ) : (
            <Button disabled={isFull} onClick={handleRegister}>
              {isFull ? 'Event Full' : 'Register'}
            </Button>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={showCancel}
        title="Cancel Registration"
        message="Are you sure you want to cancel your registration for this event?"
        confirmText="Yes, cancel"
        onConfirm={handleCancel}
        onCancel={() => setShowCancel(false)}
      />
    </div>
  )
}
