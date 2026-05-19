import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { KEYS, getFromStorage, saveToStorage } from '../utils/storage'
import { getAvailableSeats } from '../utils/helpers'

const EventContext = createContext(null)

export function EventProvider({ children }) {
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])

  useEffect(() => {
    setEvents(getFromStorage(KEYS.events) || [])
    setRegistrations(getFromStorage(KEYS.registrations) || [])
  }, [])

  const persistEvents = useCallback((updated) => {
    setEvents(updated)
    saveToStorage(KEYS.events, updated)
  }, [])

  const persistRegistrations = useCallback((updated) => {
    setRegistrations(updated)
    saveToStorage(KEYS.registrations, updated)
  }, [])

  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    const updated = [...events, newEvent]
    persistEvents(updated)
    return newEvent
  }

  const updateEvent = (id, eventData) => {
    const updated = events.map((e) => (e.id === id ? { ...e, ...eventData } : e))
    persistEvents(updated)
  }

  const deleteEvent = (id) => {
    persistEvents(events.filter((e) => e.id !== id))
    persistRegistrations(registrations.filter((r) => r.eventId !== id))
  }

  const togglePublish = (id) => {
    const updated = events.map((e) => {
      if (e.id !== id) return e
      return { ...e, status: e.status === 'published' ? 'unpublished' : 'published' }
    })
    persistEvents(updated)
  }

  const registerForEvent = (eventId, userId) => {
    const event = events.find((e) => e.id === eventId)
    if (!event) return { ok: false, message: 'Event not found' }
    if (event.status !== 'published') return { ok: false, message: 'Event is not available' }

    const already = registrations.some((r) => r.eventId === eventId && r.userId === userId)
    if (already) return { ok: false, message: 'Already registered' }

    const seats = getAvailableSeats(event, registrations)
    if (seats <= 0) return { ok: false, message: 'No seats left' }

    const reg = {
      id: crypto.randomUUID(),
      eventId,
      userId,
      registeredAt: new Date().toISOString(),
    }
    persistRegistrations([...registrations, reg])
    return { ok: true }
  }

  const cancelRegistration = (eventId, userId) => {
    persistRegistrations(
      registrations.filter((r) => !(r.eventId === eventId && r.userId === userId))
    )
    return { ok: true }
  }

  const getEventById = (id) => events.find((e) => e.id === id)

  const getRegistrationsForEvent = (eventId) => {
    return registrations.filter((r) => r.eventId === eventId)
  }

  const isUserRegistered = (eventId, userId) => {
    return registrations.some((r) => r.eventId === eventId && r.userId === userId)
  }

  const getUserRegistrations = (userId) => {
    return registrations.filter((r) => r.userId === userId)
  }

  const stats = {
    totalEvents: events.length,
    publishedEvents: events.filter((e) => e.status === 'published').length,
    totalRegistrations: registrations.length,
  }

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        stats,
        addEvent,
        updateEvent,
        deleteEvent,
        togglePublish,
        registerForEvent,
        cancelRegistration,
        getEventById,
        getRegistrationsForEvent,
        isUserRegistered,
        getUserRegistrations,
        getAvailableSeats: (event) => getAvailableSeats(event, registrations),
      }}
    >
      {children}
    </EventContext.Provider>
  )
}

export function useEvents() {
  const ctx = useContext(EventContext)
  if (!ctx) throw new Error('useEvents must be used inside EventProvider')
  return ctx
}
