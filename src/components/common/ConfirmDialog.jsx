import Modal from './Modal'
import Button from './Button'

export default function ConfirmDialog({ open, title, message, onConfirm, onCancel, confirmText = 'Confirm' }) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="sm">
      <p className="text-sm text-slate-600 mb-5">{message}</p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm}>{confirmText}</Button>
      </div>
    </Modal>
  )
}
