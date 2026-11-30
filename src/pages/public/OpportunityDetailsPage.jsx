import { Bookmark, CalendarDays, ExternalLink, Flag, MapPin, Share2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import OpportunityCard from '../../components/cards/OpportunityCard'
import { useApp } from '../../context/AppContext'
import { opportunityApi } from '../../services/api'

export default function OpportunityDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { savedIds, toggleSaved, setToast, accountRole, opportunities, opportunitiesLoading } = useApp()
  const [reported, setReported] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const [reportReason, setReportReason] = useState('')
  const opportunity = opportunities.find((item) => item.id === id)
  if (opportunitiesLoading) return <div className="mx-auto max-w-7xl px-5 py-16 text-center text-slate-500">Loading opportunity…</div>
  if (!opportunity || !['Published', 'Expired'].includes(opportunity.status)) return <div className="mx-auto max-w-7xl px-5 py-16 text-center text-slate-500">This opportunity could not be found.</div>
  const saved = savedIds.includes(opportunity.id)
  const expired = opportunity.status === 'Expired'
  const related = opportunities.filter((item) => item.status === 'Published' && item.id !== opportunity.id).slice(0, 3)
  const handleSave = () => {
    if (!['student', 'user'].includes(accountRole)) {
      setToast({ type: 'neutral', message: 'Sign in to save opportunities' })
      navigate('/login')
      return
    }
    toggleSaved(opportunity.id)
  }
  const submitReport = async (event) => {
    event.preventDefault()
    try {
      await opportunityApi.report(opportunity.id, reportReason)
      setReported(true)
      setReportOpen(false)
      setToast({ type: 'success', message: 'Report submitted for review' })
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }
  const share = async () => {
    if (navigator.share) await navigator.share({ title: opportunity.title, url: window.location.href })
    else { await navigator.clipboard?.writeText(window.location.href); setToast({ type: 'success', message: 'Link copied' }) }
  }
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Link to="/opportunities" className="text-sm font-bold text-slate-500 hover:text-navy">← Back to opportunities</Link>
      {expired && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">This opportunity has expired and is no longer accepting applications.</div>}
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4"><div className="flex items-center gap-4"><div className="grid size-14 place-items-center rounded-2xl bg-navy text-xl font-black text-white">{opportunity.organisation.charAt(0)}</div><div><p className="font-bold text-navy">{opportunity.organisation}</p><p className="mt-1 text-sm text-slate-500">{opportunity.category}</p></div></div><button onClick={share} className="grid size-10 place-items-center rounded-lg border border-slate-200 text-slate-500"><Share2 size={18} /></button></div>
            <h1 className="mt-7 text-3xl font-black leading-tight text-navy sm:text-4xl">{opportunity.title}</h1>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-slate-500"><span className="flex items-center gap-1.5"><MapPin size={16} /> {opportunity.location} · {opportunity.workMode}</span><span className="flex items-center gap-1.5"><CalendarDays size={16} /> Deadline: {opportunity.noDeadline || !opportunity.deadline ? 'No deadline' : opportunity.deadline}</span></div>
            <div className="mt-8 border-t border-slate-100 pt-8"><h2 className="text-xl font-black text-navy">Description</h2><p className="mt-3 leading-7 text-slate-600">{opportunity.description}</p></div>
            <div className="mt-8"><h2 className="text-xl font-black text-navy">Eligibility</h2><p className="mt-3 leading-7 text-slate-600">{opportunity.eligibility}</p></div>
            <div className="mt-8"><h2 className="text-xl font-black text-navy">Required skills</h2><div className="mt-3 flex flex-wrap gap-2">{opportunity.skills.map((skill) => <span key={skill} className="rounded-full bg-cloud px-3 py-1.5 text-sm font-bold text-navy">{skill}</span>)}</div></div>
            {opportunity.applicationInstructions && <div className="mt-8"><h2 className="text-xl font-black text-navy">Application instructions</h2><p className="mt-3 whitespace-pre-line leading-7 text-slate-600">{opportunity.applicationInstructions}</p></div>}
            <div className="mt-8 grid gap-4 rounded-xl bg-cloud p-5 text-sm sm:grid-cols-3"><div><p className="text-slate-500">Target audience</p><p className="mt-1 font-bold text-navy">{opportunity.audience === 'Both' ? 'Students & Employers' : opportunity.audience || 'Students'}</p></div><div><p className="text-slate-500">Publication date</p><p className="mt-1 font-bold text-navy">{opportunity.publishedAt}</p></div><div><p className="text-slate-500">Source</p><p className="mt-1 font-bold text-navy">{opportunity.sourceType}</p></div></div>
          </div>
        </article>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <button type="button" onClick={() => !expired && handleSave()} className={`flex w-full items-center justify-center gap-2 rounded-xl border py-3 font-bold ${saved ? 'border-growth/30 bg-growth/10 text-growth' : 'border-slate-200 text-navy'}`}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save opportunity'}</button>
            {expired || opportunity.status !== 'Published' ? <button disabled className="mt-3 w-full rounded-xl bg-slate-200 py-3 font-bold text-slate-500">Application closed</button> : <a href={opportunityApi.applyUrl(opportunity.id)} target="_blank" rel="noopener noreferrer" className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3 font-bold text-white">Apply now <ExternalLink size={17} /></a>}
            <button type="button" onClick={() => setReportOpen(true)} className="mt-4 flex w-full items-center justify-center gap-2 text-sm font-bold text-slate-500"><Flag size={16} /> {reported ? 'Reported for review' : 'Report this listing'}</button>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Source</p><a href={opportunity.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 font-bold text-navy hover:text-electric">Official organisation page <ExternalLink size={15} /></a></div>
        </aside>
      </div>
      <section className="mt-14"><h2 className="text-2xl font-black text-navy">Related opportunities</h2><div className="mt-6 grid gap-5 md:grid-cols-3">{related.map((item) => <OpportunityCard key={item.id} opportunity={item} />)}</div></section>
      {reportOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy/50 px-5" role="dialog" aria-modal="true" aria-labelledby="report-title">
          <form onSubmit={submitReport} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2 id="report-title" className="text-xl font-black text-navy">Report this listing</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Select the reason that best describes the issue.</p>
            <select value={reportReason} onChange={(event)=>setReportReason(event.target.value)} required className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none"><option value="">Choose a reason</option><option>Expired or inaccurate deadline</option><option>Suspicious or misleading listing</option><option>Incorrect eligibility or application route</option><option>Other issue</option></select>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={()=>setReportOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-navy">Cancel</button><button className="rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white">Submit report</button></div>
          </form>
        </div>
      )}
    </div>
  )
}
