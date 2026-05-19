import { useNavigate, useParams } from 'react-router-dom'
import { useEvents } from '../../context/EventContext'
import { useToast } from '../../context/ToastContext'
import EventForm from '../../components/admin/EventForm'

export default function AdminEventForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getEventById, addEvent, updateEvent } = useEvents()
  const { showToast } = useToast()

  const isEdit = Boolean(id)
  const event = isEdit ? getEventById(id) : null

  if (isEdit && !event) {
    return <p className="text-slate-500">Event not found.</p>
  }

  const handleSubmit = (data) => {
    if (isEdit) {
      updateEvent(id, data)
      showToast('Event updated')
    } else {
      addEvent(data)
      showToast('Event created')
    }
    navigate('/admin/events')
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        {isEdit ? 'Edit Event' : 'Add Event'}
      </h1>
      <div className="bg-white rounded-xl border p-5">
        <EventForm
          initialData={event}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/admin/events')}
        />
      </div>
    </div>
  )
}
