import { Bookmark, CalendarDays, MapPin } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function OpportunityCard({ opportunity, compact = false }) {
  const { savedIds, toggleSaved, accountRole, setToast } = useApp()
  const navigate = useNavigate()
  const saved = savedIds.includes(opportunity.id)
  const expired = opportunity.status === 'Expired'
  const handleSave = () => {
    if (!['student', 'user'].includes(accountRole)) {
      setToast({ type: 'neutral', message: 'Sign in to save opportunities' })
      navigate('/login')
      return
    }
    toggleSaved(opportunity.id)
  }
  return (
    <article className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-electric/50 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-base font-black text-white">{opportunity.organisation.charAt(0)}</div>
          <div><p className="text-sm font-bold text-navy">{opportunity.organisation}</p><p className="mt-0.5 text-xs text-slate-500">{opportunity.category}</p></div>
        </div>
        <button type="button" onClick={handleSave} className={`grid size-9 shrink-0 place-items-center rounded-lg border transition ${saved ? 'border-growth/30 bg-growth/10 text-growth' : 'border-slate-200 text-slate-500 hover:border-electric hover:text-electric'}`} aria-label={saved ? 'Remove saved opportunity' : 'Save opportunity'}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <Link to={`/opportunities/${opportunity.id}`}><h3 className="mt-5 text-lg font-bold leading-snug text-navy group-hover:text-electric">{opportunity.title}</h3></Link>
      <p className="mt-2 text-xs font-semibold text-electric">For: {opportunity.audience === 'Both' ? 'Students & Employers' : opportunity.audience || 'Students'}</p>
      {!compact && <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{opportunity.description}</p>}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-500">
        <span className="flex items-center gap-1.5"><MapPin size={14} /> {opportunity.location} · {opportunity.workMode}</span>
        <span className={`flex items-center gap-1.5 ${expired ? 'text-red-600' : ''}`}><CalendarDays size={14} /> {expired ? 'Expired' : opportunity.noDeadline || !opportunity.deadline ? 'No deadline' : `Deadline ${opportunity.deadline}`}</span>
      </div>
      {expired && <span className="mt-4 inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">Expired</span>}
    </article>
  )
}
