import { format, parseISO, isAfter, startOfDay } from 'date-fns'

export const CATEGORIES = [
  'Conference',
  'Workshop',
  'Webinar',
  'Meetup',
  'Concert',
  'Sports',
  'Other',
]

export function formatEventDate(dateStr) {
  if (!dateStr) return '-'
  return format(parseISO(dateStr), 'MMM dd, yyyy')
}

export function formatEventDateRange(startStr, endStr) {
  if (!startStr) return '-'
  const end = endStr || startStr
  if (end === startStr) return formatEventDate(startStr)
  return `${formatEventDate(startStr)} – ${formatEventDate(end)}`
}

export function formatDateTime(dateStr, timeStr, endStr) {
  if (!dateStr) return '-'
  const datePart = endStr && endStr !== dateStr
    ? formatEventDateRange(dateStr, endStr)
    : formatEventDate(dateStr)
  return timeStr ? `${datePart} at ${timeStr}` : datePart
}

export function isEndDateOnOrAfter(startStr, endStr) {
  if (!startStr || !endStr) return true
  const start = startOfDay(parseISO(startStr))
  const end = startOfDay(parseISO(endStr))
  return isAfter(end, start) || end.getTime() === start.getTime()
}

export function isFutureDate(dateStr) {
  const selected = startOfDay(parseISO(dateStr))
  const today = startOfDay(new Date())
  return isAfter(selected, today) || selected.getTime() === today.getTime()
}

export function isEventUpcoming(eventOrDateStr) {
  const endStr = typeof eventOrDateStr === 'string'
    ? eventOrDateStr
    : (eventOrDateStr.endDate || eventOrDateStr.date)
  const eventDate = startOfDay(parseISO(endStr))
  const today = startOfDay(new Date())
  return isAfter(eventDate, today) || eventDate.getTime() === today.getTime()
}

/** True when event date range overlaps the filter from/to range (inclusive). */
export function eventOverlapsDateFilter(event, from, to) {
  if (!from && !to) return true

  const eventStart = startOfDay(parseISO(event.date))
  const eventEnd = startOfDay(parseISO(event.endDate || event.date))

  if (from && to) {
    const filterStart = startOfDay(parseISO(from))
    const filterEnd = startOfDay(parseISO(to))
    return eventStart <= filterEnd && eventEnd >= filterStart
  }

  if (from) {
    const filterStart = startOfDay(parseISO(from))
    return eventEnd >= filterStart
  }

  const filterEnd = startOfDay(parseISO(to))
  return eventStart <= filterEnd
}

export function isFilterDateRangeValid(from, to) {
  if (!from || !to) return true
  return isEndDateOnOrAfter(from, to)
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function getAvailableSeats(event, registrations) {
  const booked = registrations.filter((r) => r.eventId === event.id).length
  return Math.max(event.totalSeats - booked, 0)
}

export function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
