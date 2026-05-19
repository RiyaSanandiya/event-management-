const colors = {
  Conference: 'bg-blue-100 text-blue-700',
  Workshop: 'bg-purple-100 text-purple-700',
  Webinar: 'bg-cyan-100 text-cyan-700',
  Meetup: 'bg-green-100 text-green-700',
  Concert: 'bg-pink-100 text-pink-700',
  Sports: 'bg-orange-100 text-orange-700',
  Other: 'bg-slate-100 text-slate-700',
  published: 'bg-green-100 text-green-700',
  unpublished: 'bg-yellow-100 text-yellow-700',
  Upcoming: 'bg-indigo-100 text-indigo-700',
  Past: 'bg-slate-100 text-slate-600',
}

export default function Badge({ label, type }) {
  const style = colors[type || label] || 'bg-slate-100 text-slate-700'

  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${style}`}>
      {label}
    </span>
  )
}
