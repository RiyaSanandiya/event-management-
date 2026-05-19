import Select from '../common/Select'
import Input from '../common/Input'
import { CATEGORIES } from '../../utils/helpers'

export default function EventFilters({ filters, onChange, dateRangeError }) {
  const update = (key, value) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <div className="bg-white rounded-xl border p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Select
        label="Category"
        value={filters.category}
        onChange={(e) => update('category', e.target.value)}
      >
        <option value="">All categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </Select>

      <Input
        label="From Date"
        type="date"
        value={filters.dateFrom}
        onChange={(e) => update('dateFrom', e.target.value)}
      />

      <Input
        label="To Date"
        type="date"
        value={filters.dateTo}
        onChange={(e) => update('dateTo', e.target.value)}
        error={dateRangeError}
      />

      <div className="flex items-end">
        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer pb-2">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => update('availableOnly', e.target.checked)}
            className="rounded"
          />
          Available seats only
        </label>
      </div>
    </div>
  )
}
