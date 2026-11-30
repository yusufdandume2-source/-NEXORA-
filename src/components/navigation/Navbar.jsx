import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LayoutDashboard, Menu, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { accountRole, accountUser, adminUser, logoutAccount, logoutAdmin, setToast } = useApp()
  const nav = [['Opportunities', '/opportunities'], ['About', '/about'], ['Contact', '/contact']]
  const isSignedIn = accountRole === 'administrator' || ['user', 'student', 'employer'].includes(accountRole)
  const dashboardPath = accountRole === 'administrator'
    ? '/admin/dashboard'
    : isSignedIn ? '/dashboard' : '/'
  const signedInName = accountRole === 'administrator' ? adminUser?.name : accountUser?.name
  const signOut = async () => {
    try {
      if (accountRole === 'administrator') await logoutAdmin()
      else await logoutAccount()
      setOpen(false)
    } catch (error) {
      setToast({ type: 'neutral', message: `Could not sign out: ${error.message}` })
    }
  }
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          to="/opportunities"
          className="flex items-center gap-2"
          aria-label="Nexora opportunity search"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-navy text-lg font-black text-white">N</span>
          <span className="text-xl font-black tracking-tight text-navy">NEXORA</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          <Link to={dashboardPath} className="flex items-center gap-2 text-sm font-bold text-navy hover:text-electric">
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          {nav.map(([label, path]) => (
            <NavLink key={path} to={path} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-navy' : 'text-slate-600 hover:text-navy'}`}>{label}</NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {isSignedIn ? (
            <>
              <button type="button" onClick={signOut} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-bold text-navy hover:bg-cloud">
                Sign out
              </button>
              {signedInName && <span className="hidden max-w-32 truncate text-sm font-bold text-navy lg:block">{signedInName}</span>}
            </>
          ) : (
            <>
              <Link to={dashboardPath} className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-navy hover:bg-cloud"><LayoutDashboard size={16} /> Dashboard</Link>
              <Link to="/login" className="rounded-lg px-4 py-2.5 text-sm font-bold text-navy">Sign in</Link>
              <Link to="/register" className="rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800">Create account</Link>
              <Link to="/admin/login" className="rounded-lg px-3 py-2.5 text-xs font-bold text-slate-500">Admin</Link>
            </>
          )}
        </div>
        <button type="button" onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-lg border border-slate-200 text-navy lg:hidden" aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            <Link to={dashboardPath} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white">
              <LayoutDashboard size={17} /> Dashboard
            </Link>
            {nav.map(([label, path]) => <Link key={path} to={path} onClick={() => setOpen(false)} className="font-semibold text-navy">{label}</Link>)}
            {isSignedIn ? (
              <button type="button" onClick={signOut} className="rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-bold text-navy">
                Sign out
              </button>
            ) : (
              <div className="border-t border-slate-100 pt-4">
                <Link to="/login" onClick={() => setOpen(false)} className="mb-2 block rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-navy">Sign in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="block rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white">Create account</Link>
                <Link to="/admin/login" onClick={() => setOpen(false)} className="mt-2 block rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600">Administrator sign in</Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
