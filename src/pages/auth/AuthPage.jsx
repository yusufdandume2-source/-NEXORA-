import { ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useApp } from '../../context/AppContext'
import { accountApi, adminApi } from '../../services/api'

export default function AuthPage({ role = 'user', mode = 'login' }) {
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const navigate = useNavigate()
  const { setToast, setAccountRole, setAccountUser, setAdminUser, refreshAdminOpportunities } = useApp()
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const rolePath = role === 'administrator' ? 'admin' : role
  const label = role === 'user' ? 'General' : role === 'employer' ? 'Employer' : role === 'administrator' ? 'Administrator' : 'Student'
  const pageTitle = role === 'administrator' && mode === 'login'
    ? 'Administrator sign in'
    : role === 'user' ? mode === 'login' ? 'Sign in' : 'Create your account'
      : mode === 'login' ? 'Welcome back' : `Create ${role} account`

  const onSubmit = (values) => {
    setAuthError('')
    if (mode === 'forgot' || mode === 'reset') {
      setToast({ type: 'neutral', message: 'Password recovery is unavailable in the frontend demo.' })
      return
    }
    if (role === 'administrator') {
      const request = mode === 'register' ? adminApi.register(values) : adminApi.login(values)
      request
        .then(async ({ admin }) => {
          setAdminUser(admin)
          setAccountRole('administrator')
          await refreshAdminOpportunities()
          setToast({ type: 'success', message: 'Demo administrator session started' })
          navigate('/admin/dashboard')
        })
        .catch((error) => setAuthError(error.message))
      return
    }
    if (role === 'user' && ['login', 'register'].includes(mode)) {
      const request = mode === 'register' ? accountApi.registerGeneral(values) : accountApi.loginGeneral(values)
      request
        .then(({ account }) => {
          setAccountUser(account)
          setAccountRole(account.role)
          setToast({ type: 'success', message: 'Demo session started; refreshing will clear it' })
          navigate('/dashboard')
        })
        .catch((error) => setAuthError(error.message))
      return
    }
    if (['student', 'employer'].includes(role) && ['login', 'register'].includes(mode)) {
      const request = mode === 'register' ? accountApi.register(role, values) : accountApi.login(role, values)
      request
        .then(({ account }) => {
          setAccountUser(account)
          setAccountRole(account.role)
          setToast({ type: 'success', message: 'Demo session started; refreshing will clear it' })
          navigate(role === 'employer' ? '/employer/dashboard' : '/student/dashboard')
        })
        .catch((error) => setAuthError(error.message))
      return
    }
    setAccountRole(role)
    setToast({ type: 'success', message: mode === 'login' ? 'Demo sign-in successful' : 'Demo account created' })
    navigate(role === 'employer' ? '/employer/dashboard' : role === 'administrator' ? '/admin/dashboard' : '/student/dashboard')
  }
  const password = watch('password')
  if (mode === 'forgot' || mode === 'reset') return <AuthShell title={mode === 'forgot' ? 'Reset your password' : 'Create a new password'}><form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">{mode === 'forgot' ? <Field label="Email address" name="email" type="email" register={register} required /> : <><PasswordField label="New password" name="password" register={register} showPassword={showPassword} setShowPassword={setShowPassword} /><PasswordField label="Confirm new password" name="confirmPassword" register={register} showPassword={showPassword} setShowPassword={setShowPassword} validate={(value) => value === password || 'Passwords do not match'} /></>}<button className="w-full rounded-xl bg-navy py-3.5 font-bold text-white">{mode === 'forgot' ? 'Send reset link' : 'Update password'}</button></form></AuthShell>
  return (
    <AuthShell title={pageTitle}>
      {role === 'administrator' && mode === 'login' ? (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200 bg-cloud p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-navy text-electric"><ShieldCheck size={20} /></span>
          <span><span className="block text-sm font-bold text-navy">Nexora Admin Demo</span><span className="mt-0.5 block text-xs text-slate-500">Administrator access is simulated in this frontend-only demo</span></span>
        </div>
      ) : <p className="mt-2 text-sm text-slate-500">{role === 'user' ? 'One account for all Nexora features' : `${label} account`}</p>}
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        {mode === 'register' && role === 'administrator' && <Field label="Full name" name="name" register={register} required />}
        {mode === 'register' && role === 'student' && <Field label="Full name" name="name" register={register} required />}
        {mode === 'register' && role === 'employer' && <Field label="Organisation name" name="organisation" register={register} required />}
        {mode === 'register' && role === 'user' && <Field label="Full name" name="name" register={register} required />}
        <Field label="Email address" name="email" type="email" register={register} required />
        <PasswordField label="Password" name="password" register={register} showPassword={showPassword} setShowPassword={setShowPassword} minLength={mode === 'register' ? 12 : undefined} />
        {mode === 'register' && <PasswordField label="Confirm password" name="confirmPassword" register={register} showPassword={showPassword} setShowPassword={setShowPassword} minLength={12} validate={(value) => value === password || 'Passwords do not match'} />}
        {mode === 'login' && <div className="flex justify-end"><Link to="/forgot-password" className="text-sm font-bold text-electric">Forgot password?</Link></div>}
        {authError && <p role="alert" className="text-sm font-semibold text-red-600">{authError}</p>}
        {Object.values(errors).length > 0 && <p className="text-sm font-semibold text-red-600">Please complete the required fields correctly.</p>}
        <button className="w-full rounded-xl bg-navy py-3.5 font-bold text-white">{role === 'administrator' ? mode === 'register' ? 'Create admin account' : 'Enter admin console' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">{mode === 'login' ? 'Need an account?' : 'Already have an account?'} <Link to={role === 'user' ? mode === 'login' ? '/register' : '/login' : mode === 'login' ? `/${rolePath}/register` : `/${rolePath}/login`} className="font-bold text-navy">{mode === 'login' ? 'Create account' : 'Sign in'}</Link></p>
    </AuthShell>
  )
}
function AuthShell({ title, children }) {
  return <div className="grid min-h-[calc(100vh-72px)] place-items-center px-5 py-12"><div className="w-full max-w-md rounded-[24px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9"><Link to="/opportunities" className="mb-7 inline-flex items-center gap-2" aria-label="Nexora opportunity search"><span className="grid size-9 place-items-center rounded-xl bg-navy font-black text-white">N</span><span className="font-black text-navy">NEXORA</span></Link><button type="button" onClick={() => window.history.back()} className="mb-5 flex items-center gap-2 text-sm font-bold text-slate-500"><ArrowLeft size={16} /> Back</button><h1 className="text-3xl font-black text-navy">{title}</h1><p className="mt-3 rounded-xl bg-sky-50 px-3 py-2 text-xs leading-5 text-sky-800">Demo mode: credentials are simulated, and sessions and changes reset when you refresh.</p>{children}</div></div>
}
function Field({ label, name, type = 'text', register }) {
  return <label className="block text-sm font-bold text-navy">{label}<input type={type} {...register(name, { required: true })} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-electric" /></label>
}
function PasswordField({ label, name, register, showPassword, setShowPassword, minLength, validate }) {
  return <label className="block text-sm font-bold text-navy">{label}<div className="mt-2 flex items-center rounded-xl border border-slate-200 pr-3 focus-within:border-electric"><input type={showPassword ? 'text' : 'password'} {...register(name, { required: true, minLength, validate })} className="w-full px-4 py-3 outline-none" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="text-slate-400">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{minLength && <span className="mt-1 block text-xs font-normal text-slate-500">Use at least {minLength} characters.</span>}</label>
}
