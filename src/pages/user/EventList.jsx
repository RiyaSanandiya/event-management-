import { useMemo, useState } from 'react'
import { useEvents } from '../../context/EventContext'
import { useDebounce } from '../../hooks/useDebounce'
import { eventOverlapsDateFilter, isFilterDateRangeValid } from '../../utils/helpers'
import EventCard from '../../components/user/EventCard'
import EventFilters from '../../components/user/EventFilters'
import SearchBar from '../../components/user/SearchBar'
import Pagination from '../../components/common/Pagination'

const PAGE_SIZE = 6

export default function EventList() {
  const { events, getAvailableSeats } = useEvents()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({
    category: '',
    dateFrom: '',
    dateTo: '',
    availableOnly: false,
  })

  const debouncedSearch = useDebounce(search, 300)

  const filterDateError = !isFilterDateRangeValid(filters.dateFrom, filters.dateTo)
    ? 'To date cannot be before from date'
    : ''

  const filtered = useMemo(() => {
    if (!isFilterDateRangeValid(filters.dateFrom, filters.dateTo)) return []

    return events
      .filter((e) => e.status === 'published')
      .filter((e) => {
        if (!debouncedSearch) return true
        const q = debouncedSearch.toLowerCase()
        return e.name.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)
      })
      .filter((e) => !filters.category || e.category === filters.category)
      .filter((e) => eventOverlapsDateFilter(e, filters.dateFrom, filters.dateTo))
      .filter((e) => !filters.availableOnly || getAvailableSeats(e) > 0)
  }, [events, debouncedSearch, filters, getAvailableSeats])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const handleSearch = (val) => {
    setSearch(val)
    setPage(1)
  }

  const handleFilters = (val) => {
    setFilters(val)
    setPage(1)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Browse Events</h1>

      <div className="space-y-4 mb-6">
        <SearchBar value={search} onChange={handleSearch} />
        <EventFilters filters={filters} onChange={handleFilters} dateRangeError={filterDateError} />
      </div>

      {paginated.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border">
          <p className="text-slate-500">No events found. Try changing your filters.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginated.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                availableSeats={getAvailableSeats(event)}
              />
            ))}
          </div>
          <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
