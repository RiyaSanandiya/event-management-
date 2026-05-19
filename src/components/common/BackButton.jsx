import { Link } from 'react-router-dom'
import Button from './Button'

export default function BackButton({ to, children = 'Back to Events' }) {
  return (
    <Link to={to} className="inline-block mb-4">
      <Button variant="secondary" size="sm" type="button" className="gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {children}
      </Button>
    </Link>
  )
}
