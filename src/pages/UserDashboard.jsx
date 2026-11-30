import { ArrowRight, Bookmark, BriefcaseBusiness, Building2, CalendarClock, CheckCircle2, Clock3, Plus, Search, UserRound } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import OpportunityCard from '../components/cards/OpportunityCard'
import { useApp } from '../context/AppContext'
import { employerApi, profileApi } from '../services/api'
import { StatusBadge } from './employer/SubmissionManagement'

const isWithinDays = (date, days, now) => {
  if (!date) return false
  const timestamp = new Date(`${date}T23:59:59`).getTime()
  const remaining = timestamp - now
  return remaining >= 0 && remaining <= days * 24 * 60 * 60 * 1000
}

function StatCard({ label, value, note, Icon, tone }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-black tracking-tight text-navy">{value}</p>
        </div>
        <span className={`grid size-10 place-items-center rounded-xl ${tone}`}><Icon size={19} /></span>
      </div>
      <p className="mt-3 text-xs font-medium text-slate-500">{note}</p>
    </article>
  )
}

export default function UserDashboard() {
  const { accountRole, accountUser, savedIds, opportunities, setToast } = useApp()
  const hasStudentFeatures = ['student', 'user'].includes(accountRole)
  const hasEmployerFeatures = ['employer', 'user'].includes(accountRole)
  const [profile, setProfile] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [organisation, setOrganisation] = useState(null)
  const [loadingSubmissions, setLoadingSubmissions] = useState(true)
  const [loadingOrganisation, setLoadingOrganisation] = useState(true)
  const [now] = useState(() => Date.now())
  const saved = useMemo(() => opportunities.filter((item) => savedIds.includes(item.id)), [opportunities, savedIds])
  const published = useMemo(() => opportunities
    .filter((item) => item.status === 'Published')
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)), [opportunities])
  const recentCutoff = now - 7 * 24 * 60 * 60 * 1000
  const newOpportunities = published.filter((item) => new Date(item.publishedAt).getTime() >= recentCutoff).length
  const closingSoon = saved.filter((item) => !item.noDeadline && isWithinDays(item.deadline, 7, now)).length
  const profileCompletion = profile?.profileCompletion || 0
  const submissionCounts = {
    submitted: submissions.length,
    published: submissions.filter((item) => item.status === 'Published').length,
    pending: submissions.filter((item) => item.status === 'Pending').length,
    rejected: submissions.filter((item) => item.status === 'Rejected').length,
  }
  const hour = new Date(now).getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  useEffect(() => {
    let active = true
    if (hasStudentFeatures) {
      profileApi.getStudent()
        .then(({ profile: value }) => { if (active) setProfile(value) })
        .catch((error) => { if (active) setToast({ type: 'neutral', message: `Could not load your profile: ${error.message}` }) })
    }
    if (hasEmployerFeatures) {
      employerApi.listOpportunities()
        .then((items) => { if (active) setSubmissions(items) })
        .catch((error) => { if (active) setToast({ type: 'neutral', message: `Could not load your submissions: ${error.message}` }) })
        .finally(() => { if (active) setLoadingSubmissions(false) })
      employerApi.getOrganisation()
        .then(({ organisation: value }) => { if (active) setOrganisation(value) })
        .catch((error) => { if (active) setToast({ type: 'neutral', message: `Could not load your organisation: ${error.message}` }) })
        .finally(() => { if (active) setLoadingOrganisation(false) })
    }
    return () => { active = false }
  }, [accountRole, hasEmployerFeatures, hasStudentFeatures, setToast])

  const stats = [
    { label: 'Saved opportunities', value: saved.length, note: 'Listings you have bookmarked', Icon: Bookmark, tone: 'bg-sky-50 text-sky-700' },
    { label: 'New opportunities', value: newOpportunities, note: 'Published in the last seven days', Icon: Search, tone: 'bg-blue-50 text-blue-700' },
    { label: 'Profile completion', value: `${profileCompletion}%`, note: profile?.discipline || 'Add your education and skills', Icon: UserRound, tone: 'bg-emerald-50 text-emerald-700' },
    { label: 'Closing soon', value: closingSoon, note: 'Saved listings closing within a week', Icon: CalendarClock, tone: 'bg-amber-50 text-amber-700' },
  ]

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:flex-row lg:items-end lg:p-7">
        <div>
          <p className="text-sm font-bold text-growth">Your private workspace</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-navy sm:text-4xl">{greeting}, {accountUser?.name || 'there'}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Discover opportunities that move your technology career forward, and manage your organisation submissions in one place.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link to="/opportunities" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-navy transition hover:border-electric hover:bg-sky-50"><Search size={16} /> Explore opportunities</Link>
          <Link to="/employer/submissions/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800"><Plus size={17} /> Submit opportunity</Link>
        </div>
      </div>
      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Your dashboard statistics">
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </section>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.8fr)]">
        <section className="min-w-0">
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-wider text-growth">For you</p><h2 className="mt-1 text-xl font-black text-navy">Recommended opportunities</h2></div>
            <Link to="/opportunities" className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-navy hover:text-electric">View all <ArrowRight size={15} /></Link>
          </div>
          {published.length ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {published.slice(0, 4).map((item) => (
                <div key={item.id}>
                  <OpportunityCard opportunity={item} compact />
                  <Link to={`/opportunities/${item.id}`} className="mt-2 inline-flex items-center gap-1 px-2 text-xs font-bold text-electric">View details <ArrowRight size={13} /></Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <BriefcaseBusiness className="mx-auto text-slate-400" size={24} />
              <p className="mt-3 font-bold text-navy">New opportunities are on the way</p>
              <p className="mt-1 text-sm text-slate-500">Check back soon or browse all listings.</p>
            </div>
          )}
        </section>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">My account</p><h2 className="mt-1 font-black text-navy">Complete your profile</h2></div>
              <div className="grid size-12 shrink-0 place-items-center rounded-full text-xs font-black text-navy" style={{ background: `conic-gradient(#19B88A ${profileCompletion}%, #E5EAF0 0)` }}>
                <span className="grid size-9 place-items-center rounded-full bg-white">{profileCompletion}%</span>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-500">Add your skills, academic information, and experience to present yourself professionally.</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-growth transition-all" style={{ width: `${profileCompletion}%` }} /></div>
            <Link to="/student/profile" className="mt-5 inline-flex w-full justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-navy transition hover:bg-cloud">Complete profile</Link>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-sky-50 text-sky-700"><Building2 size={19} /></span>
                <div><p className="text-xs font-semibold text-slate-400">Organisation</p><h2 className="font-black text-navy">{loadingOrganisation ? 'Loading…' : organisation?.name || 'Set up your profile'}</h2></div>
              </div>
              {organisation && <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${organisation.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{organisation.status || 'Pending'}</span>}
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-500">{organisation ? `${organisation.location} · ${organisation.officialEmail}` : 'Create an organisation profile to submit opportunities for review.'}</p>
            <Link to="/employer/organisation" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-electric">{organisation ? 'Edit organisation profile' : 'Create organisation profile'} <ArrowRight size={15} /></Link>
          </section>
        </aside>
      </div>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]">
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 p-5">
            <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Opportunity management</p><h2 className="mt-1 font-black text-navy">Recent submissions</h2></div>
            <Link to="/employer/submissions" className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-electric">View all <ArrowRight size={15} /></Link>
          </div>
          {loadingSubmissions ? <p className="p-8 text-center text-sm text-slate-500">Loading your submissions…</p> : submissions.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Opportunity</th><th className="px-5 py-3">Submitted</th><th className="px-5 py-3">Deadline</th><th className="px-5 py-3">Status</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {submissions.slice(0, 5).map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-4 font-bold text-navy">{item.title}<span className="mt-1 block text-xs font-medium text-slate-500">{item.category}</span></td>
                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">{item.publishedAt}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">{item.noDeadline || !item.deadline ? 'No deadline' : item.deadline}</td>
                      <td className="px-5 py-4"><StatusBadge status={item.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="font-bold text-navy">No submissions yet</p>
              <p className="mt-1 text-sm text-slate-500">Create an organisation profile, then submit an opportunity for review.</p>
              <Link to="/employer/submissions/new" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white"><Plus size={15} /> Submit opportunity</Link>
            </div>
          )}
          {submissions.length > 0 && <div className="flex flex-wrap gap-4 border-t border-slate-100 px-5 py-4 text-xs font-semibold text-slate-500"><span>{submissionCounts.submitted} total submissions</span><span className="text-emerald-700">{submissionCounts.published} published</span><span className="text-amber-700">{submissionCounts.pending} pending review</span><span className="text-red-700">{submissionCounts.rejected} rejected</span></div>}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Your shortlist</p><h2 className="mt-1 font-black text-navy">Recently saved</h2></div>
            <Link to="/student/saved" className="text-sm font-bold text-electric">View all</Link>
          </div>
          {saved.slice(0, 4).map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 border-b border-slate-100 p-4 last:border-0">
              <div className="min-w-0"><Link to={`/opportunities/${item.id}`} className="block truncate text-sm font-bold text-navy hover:text-electric">{item.title}</Link><p className="mt-1 truncate text-xs text-slate-500">{item.organisation} · {item.noDeadline || !item.deadline ? 'No deadline' : `Closes ${item.deadline}`}</p></div>
              <Bookmark size={16} className="shrink-0 text-electric" />
            </div>
          ))}
          {!saved.length && <div className="p-7 text-center"><Clock3 className="mx-auto text-slate-400" size={22} /><p className="mt-3 text-sm font-bold text-navy">Nothing saved yet</p><p className="mt-1 text-xs text-slate-500">Bookmark an opportunity to keep it close.</p></div>}
          <div className="border-t border-slate-100 p-4"><Link to="/opportunities" className="inline-flex items-center gap-1 text-sm font-bold text-electric"><CheckCircle2 size={15} /> Browse opportunities</Link></div>
        </section>
      </div>
    </div>
  )
}
