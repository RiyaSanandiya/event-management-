import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from '../common/Input'
import Select from '../common/Select'
import Button from '../common/Button'
import {
  CATEGORIES,
  isEndDateOnOrAfter,
  isFutureDate,
  readFileAsBase64,
} from '../../utils/helpers'

export default function EventForm({ initialData, onSubmit, onCancel }) {
  const fileInputRef = useRef(null)
  const [imagePreview, setImagePreview] = useState(initialData?.image || '')
  const [fileName, setFileName] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: initialData?.name || '',
      description: initialData?.description || '',
      category: initialData?.category || 'Conference',
      date: initialData?.date || '',
      endDate: initialData?.endDate || initialData?.date || '',
      time: initialData?.time || '',
      location: initialData?.location || '',
      totalSeats: initialData?.totalSeats || '',
      status: initialData?.status || 'unpublished',
      image: initialData?.image || '',
    },
  })

  const status = watch('status')
  const startDate = watch('date')

  useEffect(() => {
    if (initialData?.image) {
      setImagePreview(initialData.image)
    }
  }, [initialData])

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 2 * 1024 * 1024) {
      alert('Image should be under 2MB')
      return
    }

    const base64 = await readFileAsBase64(file)
    setImagePreview(base64)
    setFileName(file.name)
    setValue('image', base64)
  }

  const removeImage = () => {
    setImagePreview('')
    setFileName('')
    setValue('image', '')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const submitHandler = (data) => {
    onSubmit({
      ...data,
      endDate: data.endDate || data.date,
      totalSeats: Number(data.totalSeats),
      image: data.image || imagePreview,
    })
  }

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Event Name"
          {...register('name', {
            required: 'Name is required',
            minLength: { value: 3, message: 'Minimum 3 characters' },
          })}
          error={errors.name?.message}
        />

        <Select
          label="Category"
          {...register('category', { required: 'Category is required' })}
          error={errors.category?.message}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
        <textarea
          rows={4}
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${
            errors.description ? 'border-red-400' : 'border-slate-300'
          }`}
          {...register('description', {
            required: 'Description is required',
            minLength: { value: 20, message: 'Minimum 20 characters' },
          })}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="From Date"
          type="date"
          {...register('date', {
            required: 'From date is required',
            validate: (val) => isFutureDate(val) || 'Date must be today or in the future',
          })}
          error={errors.date?.message}
        />

        <Input
          label="To Date"
          type="date"
          {...register('endDate', {
            required: 'To date is required',
            validate: (val) => {
              if (!isFutureDate(val)) return 'Date must be today or in the future'
              if (startDate && !isEndDateOnOrAfter(startDate, val)) {
                return 'To date cannot be before from date'
              }
              return true
            },
          })}
          error={errors.endDate?.message}
        />

        <Input
          label="Time"
          type="time"
          {...register('time', { required: 'Time is required' })}
          error={errors.time?.message}
        />
      </div>

      <Input
        label="Location"
        {...register('location', { required: 'Location is required' })}
        error={errors.location?.message}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Total Seats"
          type="number"
          min="1"
          {...register('totalSeats', {
            required: 'Seats required',
            min: { value: 1, message: 'Must be greater than 0' },
          })}
          error={errors.totalSeats?.message}
        />

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
          <div className="flex gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                value="published"
                checked={status === 'published'}
                onChange={() => setValue('status', 'published')}
              />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                value="unpublished"
                checked={status === 'unpublished'}
                onChange={() => setValue('status', 'unpublished')}
              />
              Unpublished
            </label>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Event Image</label>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />

        {!imagePreview ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 transition"
          >
            <div className="mx-auto w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-slate-700">Click to upload image</p>
            <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 2MB</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                fileInputRef.current?.click()
              }}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Choose Image
            </button>
          </div>
        ) : (
          <div className="relative rounded-xl border overflow-hidden group">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 text-sm font-medium text-slate-800 bg-white rounded-lg hover:bg-slate-100 transition"
              >
                Change
              </button>
              <button
                type="button"
                onClick={removeImage}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition"
              >
                Remove
              </button>
            </div>
            {fileName && (
              <div className="px-3 py-2 bg-slate-50 border-t text-xs text-slate-500 truncate">
                {fileName}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        )}
        <Button type="submit">{initialData ? 'Update Event' : 'Create Event'}</Button>
      </div>
    </form>
  )
}
