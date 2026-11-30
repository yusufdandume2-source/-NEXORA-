import { Bell, ChevronDown, LifeBuoy, LogOut, Menu, Search, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import Toast from '../components/common/Toast'
import { useApp } from '../context/AppContext'

export default function DashboardLayout({ role = 'student', links, title }) {
  const [open, setOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { accountRole, accountUser, accountAuthReady, adminUser, adminAuthReady, logoutAccount, logoutAdmin, setToast } = useApp()
  const navigate = useNavigate()
  const normalizedRole = role.toLowerCase()
  if (!['student', 'employer', 'user', 'administrator'].includes(normalizedRole)) return null
  if (normalizedRole === 'administrator' && !adminAuthReady) {
    return <div className="grid min-h-screen place-items-center bg-cloud text-sm font-semibold text-slate-500">Checking administrator access…</div>
  }
  if (normalizedRole !== 'administrator' && !accountAuthReady) {
    return <div className="grid min-h-screen place-items-center bg-cloud text-sm font-semibold text-slate-500">Checking account access…</div>
  }
  const isAccountRole = ['student', 'employer', 'user'].includes(accountRole)
  if ((normalizedRole === 'administrator' && !adminUser) || (normalizedRole !== 'administrator' && !isAccountRole)) {
    const loginPath = normalizedRole === 'administrator' ? '/admin/login' : '/login'
    return <Navigate to={loginPath} replace />
  }
  const dashboardPath = normalizedRole === 'administrator'
    ? '/admin/dashboard'
    : '/dashboard'
  const displayName = normalizedRole === 'administrator' ? adminUser?.name : accountUser?.name
  const profilePath = normalizedRole === 'administrator' ? '/admin/settings' : '/student/profile'
  const initials = displayName?.trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'U'
  const search = (event) => {
    event.preventDefault()
    const trimmedQuery = query.trim()
    navigate(`/opportunities${trimmedQuery ? `?q=${encodeURIComponent(trimmedQuery)}` : ''}`)
    setSearchOpen(false)
  }
  const signOut = async () => {
    try {
      if (normalizedRole === 'administrator') {
        await logoutAdmin()
        navigate('/admin/login')
      } else {
        await logoutAccount()
        navigate('/login')
      }
    } catch (error) {
      setToast({ type: 'neutral', message: `Could not sign out: ${error.message}` })
    }
  }
  if (normalizedRole === 'administrator') {
    return (
      <div className="min-h-screen bg-cloud">
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-navy text-white transition lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex h-20 items-center border-b border-white/10 px-6"><NavLink to="/opportunities" className="flex items-center gap-2" aria-label="Nexora opportunity search"><span className="grid size-9 place-items-center rounded-xl bg-electric font-black text-navy">N</span><span className="font-black">NEXORA</span></NavLink></div>
          <div className="border-b border-white/10 px-6 py-4"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-electric">Workspace</p><p className="mt-1 text-sm font-bold text-white">Admin console</p><p className="mt-1 text-xs text-slate-400">{adminUser.name}</p></div>
          <nav className="space-y-1 p-4">{links.map((item) => { const Icon = item.icon; return <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}><Icon size={18} />{item.label}</NavLink> })}</nav>
          <button type="button" onClick={signOut} className="absolute bottom-5 left-4 right-4 flex items-center gap-3 rounded-xl border border-white/10 px-3 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/5 hover:text-white"><LogOut size={18} />Sign out</button>
        </aside>
        {open && <button className="fixed inset-0 z-40 bg-navy/40 lg:hidden" onClick={() => setOpen(false)} aria-label="Close sidebar" />}
        <div className="lg:pl-64">
          <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8">
            <div className="flex items-center gap-3"><button onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-lg border border-slate-200 lg:hidden"><Menu size={20} /></button><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Administrator</p><p className="font-black text-navy">{title}</p></div></div>
            <div className="flex items-center gap-3"><button className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 sm:flex"><Search size={16} /> Search</button><button className="relative grid size-10 place-items-center rounded-lg border border-slate-200 text-navy" aria-label="Notifications"><Bell size={18} /></button><div className="flex items-center gap-2"><div className="grid size-9 place-items-center rounded-full bg-navy text-xs font-bold text-white">{adminUser.name?.slice(0, 1).toUpperCase() || 'A'}</div><span className="hidden text-sm font-semibold text-navy sm:block">{adminUser.name}</span></div></div>
          </header>
          <main className="p-5 lg:p-8"><Outlet /></main>
        </div>
        <Toast />
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-cloud">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col bg-navy text-white transition-transform duration-200 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="border-b border-white/10 px-6 py-5">
          <NavLink to="/opportunities" className="flex items-center gap-2" aria-label="Nexora opportunity search">
            <span className="grid size-9 place-items-center rounded-xl bg-electric font-black text-navy">N</span>
            <span className="text-lg font-black tracking-wide">NEXORA</span>
          </NavLink>
          <p className="mt-2 pl-11 text-[11px] text-slate-400">Your future starts with an opportunity.</p>
        </div>
        {normalizedRole === 'administrator' && (
          <div className="border-b border-white/10 px-6 py-4">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-electric">Shared workspace</p>
            <p className="mt-1 text-sm font-bold text-white">Admin console</p>
            <p className="mt-1 truncate text-xs text-slate-400">{adminUser.name}</p>
          </div>
        )}
        <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto p-4" aria-label="Workspace navigation">
          {links.reduce((groups, item) => {
            const group = item.group || 'Workspace'
            const lastGroup = groups[groups.length - 1]
            if (!lastGroup || lastGroup.name !== group) groups.push({ name: group, items: [item] })
            else lastGroup.items.push(item)
            return groups
          }, []).map((group) => (
            <div key={group.name}>
              <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{group.name}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === dashboardPath}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-white/10 text-white ring-1 ring-inset ring-white/10' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                    >
                      <Icon size={17} />{item.label}
                    </NavLink>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>
        <button type="button" onClick={signOut} className="m-4 flex shrink-0 items-center gap-3 rounded-xl border border-white/10 px-3 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white">
          <LogOut size={17} /> Sign out
        </button>
      </aside>
      {open && <button className="fixed inset-0 z-40 bg-navy/40 lg:hidden" onClick={() => setOpen(false)} aria-label="Close sidebar" />}
      <div className="min-h-screen lg:pl-[250px]">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" onClick={() => setOpen(true)} className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-navy lg:hidden" aria-label="Open workspace navigation"><Menu size={19} /></button>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{normalizedRole === 'administrator' ? 'Platform operations' : 'Your workspace'}</p>
                <p className="truncate text-sm font-black text-navy sm:text-base">{title}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <form onSubmit={search} className={`items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 ${searchOpen ? 'absolute left-4 right-4 top-[76px] z-40 flex shadow-lg lg:static lg:w-auto lg:shadow-none' : 'hidden lg:flex'}`}>
                <Search size={16} className="ml-2 shrink-0 text-slate-400" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search opportunities" placeholder="Search opportunities" className={`min-w-0 flex-1 bg-transparent py-1 text-xs outline-none placeholder:text-slate-400 ${searchOpen ? 'lg:w-48 lg:flex-none' : 'w-36 sm:w-48'}`} />
                {searchOpen && <button type="button" onClick={() => setSearchOpen(false)} className="grid size-7 place-items-center rounded-lg text-slate-400 hover:bg-cloud lg:hidden" aria-label="Close search"><X size={15} /></button>}
              </form>
              <button type="button" onClick={() => setSearchOpen((value) => !value)} className={`size-10 place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-cloud lg:hidden ${searchOpen ? 'hidden' : 'grid'}`} aria-label="Open search"><Search size={17} /></button>
              <Link to="/contact" className="hidden size-10 place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-cloud sm:grid" aria-label="Help and support"><LifeBuoy size={17} /></Link>
              <div className="relative">
                <button type="button" onClick={() => { setNotificationOpen((value) => !value); setProfileOpen(false) }} className="relative grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-cloud" aria-label="Open notifications" aria-expanded={notificationOpen}>
                  <Bell size={17} />
                </button>
                {notificationOpen && (
                  <div className="absolute right-0 top-12 z-50 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                    <p className="font-bold text-navy">{normalizedRole === 'administrator' ? 'Moderation queue' : 'Your opportunities'}</p>
                    <p className="mt-1 text-sm leading-5 text-slate-500">{normalizedRole === 'administrator' ? 'Review new organisation submissions and reported listings.' : 'Keep track of saved listings and your opportunity submissions.'}</p>
                    <Link to={normalizedRole === 'administrator' ? '/admin/pending' : '/student/saved'} onClick={() => setNotificationOpen(false)} className="mt-3 inline-flex text-sm font-bold text-electric">{normalizedRole === 'administrator' ? 'Open review queue' : 'View saved opportunities'}</Link>
                  </div>
                )}
              </div>
              <div className="relative">
                <button type="button" onClick={() => { setProfileOpen((value) => !value); setNotificationOpen(false) }} className="flex items-center gap-2 rounded-xl p-1.5 text-left hover:bg-cloud" aria-expanded={profileOpen}>
                  <span className="grid size-9 place-items-center rounded-full bg-navy text-xs font-black text-white">{initials}</span>
                  <span className="hidden max-w-36 truncate text-sm font-bold text-navy md:block">{displayName}</span>
                  <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-12 z-50 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    <p className="truncate px-3 py-2 text-xs font-semibold text-slate-500">{displayName}</p>
                    <Link to={profilePath} onClick={() => setProfileOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-cloud"><UserRound size={16} /> {normalizedRole === 'administrator' ? 'Account settings' : 'My profile'}</Link>
                    <Link to="/contact" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-cloud"><LifeBuoy size={16} /> Help centre</Link>
                    <button type="button" onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50"><LogOut size={16} /> Sign out</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>
        <main className="p-5 lg:p-8 xl:px-10"><Outlet /></main>
      </div>
      <Toast />
    </div>
  )
}
