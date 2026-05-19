import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import Input from '../../components/common/Input'
import { EMAIL_PATTERN } from '../../utils/helpers'
import Button from '../../components/common/Button'

export default function Login() {
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    const result = login(data.email, data.password)
    if (!result.ok) {
      showToast(result.message, 'error')
      return
    }

    showToast('Logged in successfully')
    navigate(result.user.role === 'admin' ? '/admin' : '/events')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl border p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">Welcome back</h1>
        <p className="text-sm text-slate-500 mb-6">Sign in to manage or browse events</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: EMAIL_PATTERN, message: 'Enter a valid email address' },
            })}
            error={errors.email?.message}
          />
          <Input
            label="Password"
            type="password"
            {...register('password', { required: 'Password is required' })}
            error={errors.password?.message}
          />
          <Button type="submit" className="w-full">Login</Button>
        </form>

        <p className="text-sm text-slate-500 mt-4 text-center">
          New here?{' '}
          <Link to="/register" className="text-indigo-600 font-medium hover:underline">
            Create account
          </Link>
        </p>

        <div className="mt-6 p-3 bg-slate-50 rounded-lg text-xs text-slate-500">
          <p className="font-medium text-slate-600 mb-1">Demo admin login</p>
          <p>admin@events.com / admin123</p>
        </div>
      </div>
    </div>
  )
}
