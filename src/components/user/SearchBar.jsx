import Input from '../common/Input'

export default function SearchBar({ value, onChange }) {
  return (
    <Input
      placeholder="Search by name or location..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
