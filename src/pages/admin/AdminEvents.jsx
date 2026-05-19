import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useEvents } from '../../context/EventContext'
import { useToast } from '../../context/ToastContext'
import EventTable from '../../components/admin/EventTable'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import Button from '../../components/common/Button'

export default function AdminEvents() {
  const { events, deleteEvent, togglePublish, getAvailableSeats } = useEvents()
  const { showToast } = useToast()
  const [deleteTarget, setDeleteTarget] = useState(null)

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteEvent(deleteTarget.id)
    showToast('Event deleted')
    setDeleteTarget(null)
  }

  const handleToggle = (id) => {
    togglePublish(id)
    showToast('Event status updated')
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Events</h1>
        <Link to="/admin/events/new">
          <Button>Add Event</Button>
        </Link>
      </div>

      <EventTable
        events={events}
        onDelete={setDeleteTarget}
        onTogglePublish={handleToggle}
        getSeats={(event) => getAvailableSeats(event)}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Event"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This will also remove all registrations.`}
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
