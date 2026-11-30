import { useState } from 'react'
import {
  Activity, Bell, BriefcaseBusiness, Building2, ChartNoAxesCombined, ChevronDown,
  CircleHelp, ClipboardCheck, FileClock, FilePlus2, LayoutDashboard, LogOut,
  Menu, Settings, ShieldCheck, X,
} from 'lucide-react'
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Toast from '../components/common/Toast'
import { useApp } from '../context/AppContext'
import {
  demoOrganisation, demoOrganisationActivity, demoOrganisationNotifications,
  demoOrganisationOpportunities,
} from '../data/mockOrganisationWorkspace'

const navigation = [
  { heading: 'Overview', items: [{ label: 'Dashboard', path: '/organisation', icon: LayoutDashboard, end: true }] },
  { heading: 'Organisation', items: [
    { label: 'Organisation Profile', path: '/organisation/profile', icon: Building2 },
    { label: 'Verification Status', path: '/organisation/verification', icon: ShieldCheck },
  ] },
  { heading: 'Opportunity Management', items: [
    { label: 'Submit Opportunity', path: '/organisation/opportunities/new', icon: FilePlus2 },
    { label: 'All Opportunities', path: '/organisation/opportunities', icon: BriefcaseBusiness, end: true },
    { label: 'Published Opportunities', path: '/organisation/published', icon: ClipboardCheck },
    { label: 'Pending Submissions', path: '/organisation/pending', icon: FileClock },
    { label: 'Rejected Submissions', path: '/organisation/rejected', icon: X },
  ] },
  { heading: 'Insights', items: [
    { label: 'Opportunity Analytics', path: '/organisation/analytics', icon: ChartNoAxesCombined },
    { label: 'Activity History', path: '/organisation/activity', icon: Activity },
  ] },
  { heading: 'Support', items: [
    { label: 'Help Centre', path: '/contact', icon: CircleHelp },
    { label: 'Notifications', path: '/organisation/notifications', icon: Bell },
  ] },
]

const titles = Object.fromEntries(navigation.flatMap((group) => group.items.map((item) => [item.path, item.label])))
titles['/organisation/opportunities/new'] = 'Submit Opportunity'

export default function OrganisationLayout() {
  const { accountRole, accountUser, accountAuthReady, logoutAccount, setToast } = useApp()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const [workspace, setWorkspace] = useState(() => ({
    organisation: { ...demoOrganisation },
    opportunities: demoOrganisationOpportunities.map((item) => ({ ...item })),
    activity: demoOrganisationActivity.map((item) => ({ ...item })),
    notifications: demoOrganisationNotifications.map((item) => ({ ...item })),
  }))

  const recordActivity = (activity, related, status) => {
    const now = new Date()
    const entry = {
      id: `activity-${Date.now()}`,
      activity,
      related,
      status,
      date: now.toISOString().slice(0, 10),
      time: now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    }
    setWorkspace((current) => ({ ...current, activity: [entry, ...current.activity] }))
  }

  const updateOrganisation = (updates) => {
    setWorkspace((current) => ({ ...current, organisation: { ...current.organisation, ...updates } }))
    recordActivity('Organisation profile was updated', 'Organisation profile', 'Updated')
  }

  const saveOpportunity = (opportunity) => {
    const exists = workspace.opportunities.some((item) => item.id === opportunity.id)
    const saved = { ...opportunity, id: opportunity.id || `demo-${Date.now()}` }
    setWorkspace((current) => ({
      ...current,
      opportunities: exists
        ? current.opportunities.map((item) => item.id === saved.id ? saved : item)
        : [saved, ...current.opportunities],
    }))
    recordActivity(
      exists ? 'Opportunity correction was submitted for review' : 'Opportunity was submitted for review',
      saved.title,
      'Pending',
    )
    return saved
  }

  const markNotificationRead = (id) => {
    setWorkspace((current) => ({
      ...current,
      notifications: current.notifications.map((item) => item.id === id ? { ...item, read: true } : item),
    }))
  }

  const context = {
    ...workspace,
    updateOrganisation,
    saveOpportunity,
    recordActivity,
    markNotificationRead,
    setToast,
  }

  const activeTitle = titles[location.pathname] || (
    location.pathname.startsWith('/organisation/opportunities/') ? 'Opportunity Details' : 'Organisation Overview'
  )
  const initials = workspace.organisation.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const unreadCount = workspace.notifications.filter((item) => !item.read).length
  const isAccount = ['student', 'employer', 'user'].includes(accountRole)

  if (!accountAuthReady) {
    return <div className="grid min-h-screen place-items-center bg-cloud text-sm font-semibold text-slate-500">Checking account access…</div>
  }
  if (!isAccount) return <Navigate to="/login" replace />

  const signOut = async () => {
    try {
      await logoutAccount()
      navigate('/login')
    } catch (error) {
      setToast({ type: 'neutral', message: `Could not sign out: ${error.message}` })
    }
  }

  return (
    <div className="min-h-screen bg-cloud">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col bg-navy text-white transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="border-b border-white/10 px-5 py-5">
          <Link to="/opportunities" className="flex items-center gap-2" aria-label="Nexora opportunity search">
            <span className="grid size-9 place-items-center rounded-xl bg-electric font-black text-navy">N</span>
            <span className="text-lg font-black tracking-wide">NEXORA</span>
          </Link>
          <p className="mt-4 text-[10px] font-black uppercase tracking-[0.18em] text-electric">Organisation workspace</p>
        </div>
        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto p-3" aria-label="Organisation workspace navigation">
          {navigation.map((group) => (
            <div key={group.heading}>
              <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{group.heading}</p>
              <div className="space-y-1">
                {group.items.map(({ label, path, icon: Icon, end }) => (
                  <NavLink
                    key={path}
                    to={path}
                    end={end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${isActive ? 'bg-electric/15 text-white ring-1 ring-inset ring-electric/20' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                  >
                    <Icon size={16} />{label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
          <div className="border-t border-white/10 pt-4">
            <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">Account</p>
            <Link to="/student/profile" onClick={() => setSidebarOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-slate-300 hover:bg-white/5 hover:text-white"><Settings size={16} />Account Settings</Link>
            <button type="button" onClick={signOut} className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold text-slate-300 hover:bg-white/5 hover:text-white"><LogOut size={16} />Logout</button>
          </div>
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-white text-xs font-black text-navy">
              {workspace.organisation.logo ? <img src={workspace.organisation.logo} alt="" className="size-full object-cover" /> : initials}
            </span>
            <span className="min-w-0"><span className="block truncate text-xs font-bold">{workspace.organisation.name}</span><span className="mt-1 block text-[10px] text-slate-400">Organisation account</span></span>
          </div>
        </div>
      </aside>
      {sidebarOpen && <button type="button" className="fixed inset-0 z-40 bg-navy/50 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar" />}

      <div className="min-h-screen lg:pl-[250px]">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex h-[72px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" onClick={() => setSidebarOpen(true)} className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-navy lg:hidden" aria-label="Open organisation navigation"><Menu size={19} /></button>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">Organisation workspace / {activeTitle}</p>
                <h1 className="truncate text-sm font-black text-navy sm:text-base">{activeTitle}</h1>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link to="/contact" className="hidden size-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:bg-cloud sm:grid" aria-label="Help centre"><CircleHelp size={17} /></Link>
              <div className="relative">
                <button type="button" onClick={() => { setNotificationsOpen((value) => !value); setProfileOpen(false) }} className="relative grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-cloud" aria-label="Open notifications" aria-expanded={notificationsOpen}>
                  <Bell size={17} />
                  {unreadCount > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-electric ring-2 ring-white" />}
                </button>
                {notificationsOpen && (
                  <div className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                    <div className="flex items-center justify-between px-2 py-1"><p className="font-bold text-navy">Notifications</p><Link to="/organisation/notifications" onClick={() => setNotificationsOpen(false)} className="text-xs font-bold text-sky-700">View all</Link></div>
                    {workspace.notifications.slice(0, 3).map((item) => (
                      <button key={item.id} type="button" onClick={() => markNotificationRead(item.id)} className="mt-1 flex w-full gap-2 rounded-xl p-2 text-left hover:bg-cloud">
                        <span className={`mt-1.5 size-2 shrink-0 rounded-full ${item.read ? 'bg-slate-200' : 'bg-electric'}`} />
                        <span className="text-xs leading-5 text-slate-600">{item.message}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative">
                <button type="button" onClick={() => { setProfileOpen((value) => !value); setNotificationsOpen(false) }} className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-cloud" aria-expanded={profileOpen}>
                  <span className="grid size-9 place-items-center overflow-hidden rounded-full bg-navy text-[11px] font-black text-white">
                    {workspace.organisation.logo ? <img src={workspace.organisation.logo} alt="" className="size-full object-cover" /> : initials}
                  </span>
                  <span className="hidden max-w-36 truncate text-sm font-bold text-navy md:block">{workspace.organisation.name}</span>
                  <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-12 z-50 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    <p className="truncate px-3 py-2 text-xs font-semibold text-slate-500">{accountUser?.email || workspace.organisation.name}</p>
                    <Link to="/organisation/profile" onClick={() => setProfileOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-cloud">View Organisation Profile</Link>
                    <Link to="/student/profile" onClick={() => setProfileOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-cloud">Account Settings</Link>
                    <Link to="/organisation/security" onClick={() => setProfileOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-cloud">Security</Link>
                    <Link to="/contact" onClick={() => setProfileOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-cloud">Help Centre</Link>
                    <button type="button" onClick={signOut} className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50">Logout</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8 xl:px-10"><Outlet context={context} /></main>
      </div>
      <Toast />
    </div>
  )
}
