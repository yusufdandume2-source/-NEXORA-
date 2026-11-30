import { useMemo, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, CheckCircle2,
  Clock3, Eye, FilePlus2, Globe2, MapPin, Search, ShieldCheck, Sparkles, XCircle,
} from 'lucide-react'
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { demoOpportunityTrend } from '../../data/mockOrganisationWorkspace'

const categories = ['Internship', 'SIWES / Industrial Training', 'Graduate Programme', 'Entry-level Job', 'Scholarship', 'Technology Programme']
const opportunityStatuses = ['Draft', 'Pending', 'Published', 'Rejected', 'Correction Requested', 'Expired']
const cardClass = 'rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.02]'
const inputClass = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-normal text-navy outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100'

function OpportunityInput({ name, label, type = 'text', required = false, value, onChange, ...props }) {
  return <label className="block text-xs font-bold text-navy">{label}{required && ' *'}<input name={name} type={type} required={required} value={value || ''} onChange={(event) => onChange(event.target.value)} className={inputClass} {...props} /></label>
}

function OpportunityTextarea({ name, label, required = false, value, onChange, ...props }) {
  return <label className="block text-xs font-bold text-navy">{label}{required && ' *'}<textarea name={name} required={required} rows="4" value={value || ''} onChange={(event) => onChange(event.target.value)} className={inputClass} {...props} /></label>
}

function useOrganisation() {
  return useOutletContext()
}

function PageIntro({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">Organisation workspace</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-navy sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  )
}

function ActionLink({ to, children, secondary = false }) {
  return <Link to={to} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${secondary ? 'border border-slate-200 bg-white text-navy hover:bg-cloud' : 'bg-navy text-white hover:bg-slate-800'}`}>{children}</Link>
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function statusOf(item) {
  if (item.status === 'Published' && item.deadline && item.deadline < new Date().toISOString().slice(0, 10)) return 'Expired'
  return item.status
}

function StatusBadge({ status }) {
  const classes = {
    Published: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
    Pending: 'bg-amber-50 text-amber-800 ring-amber-600/10',
    Draft: 'bg-slate-100 text-slate-600 ring-slate-500/10',
    Rejected: 'bg-rose-50 text-rose-700 ring-rose-600/10',
    'Correction Requested': 'bg-violet-50 text-violet-700 ring-violet-600/10',
    Expired: 'bg-slate-100 text-slate-600 ring-slate-500/10',
    'Pending Verification': 'bg-amber-50 text-amber-800 ring-amber-600/10',
    Verified: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
    'Not Submitted': 'bg-slate-100 text-slate-600 ring-slate-500/10',
    RejectedVerification: 'bg-rose-50 text-rose-700 ring-rose-600/10',
    Updated: 'bg-sky-50 text-sky-700 ring-sky-600/10',
  }
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${classes[status] || classes.Draft}`}>{status}</span>
}

function VerificationBadge({ status }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white"><ShieldCheck size={14} />{status}</span>
}

function SectionHeading({ title, detail, action }) {
  return <div className="mb-4 flex items-center justify-between gap-3"><div><h3 className="font-black text-navy">{title}</h3>{detail && <p className="mt-1 text-xs text-slate-500">{detail}</p>}</div>{action}</div>
}

function ProfileCompletion({ organisation }) {
  const fields = [
    ['Organisation name', Boolean(organisation.name)],
    ['Official email', Boolean(organisation.officialEmail)],
    ['Description', Boolean(organisation.description)],
    ['Website', Boolean(organisation.website)],
    ['Location', Boolean(organisation.location)],
    ['Logo', Boolean(organisation.logo)],
  ]
  const complete = fields.filter(([, done]) => done).length
  const progress = Math.round((complete / fields.length) * 100)
  return (
    <section className={`${cardClass} p-5`}>
      <div className="flex items-start justify-between gap-3"><div><h3 className="font-black text-navy">Complete your organisation profile</h3><p className="mt-1 text-xs text-slate-500">A complete profile helps candidates trust your listings.</p></div><span className="text-sm font-black text-sky-700">{progress}%</span></div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-growth transition-all" style={{ width: `${progress}%` }} /></div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {fields.map(([label, done]) => <p key={label} className={`flex items-center gap-2 text-xs ${done ? 'text-slate-500' : 'font-semibold text-navy'}`}><span className={`grid size-4 place-items-center rounded-full ${done ? 'bg-emerald-100 text-emerald-700' : 'border border-slate-300 text-transparent'}`}>{done && <Check size={11} />}</span>{label}</p>)}
      </div>
      <Link to="/organisation/profile" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:text-sky-800">Complete profile <ArrowRight size={15} /></Link>
    </section>
  )
}

function ActivityTimeline({ entries, compact = false }) {
  const shown = compact ? entries.slice(0, 4) : entries
  if (!shown.length) return <p className="py-6 text-center text-sm text-slate-500">No activity to show yet.</p>
  return <div className="space-y-4">
    {shown.map((item, index) => <div key={item.id} className="flex gap-3">
      <div className="flex flex-col items-center"><span className={`mt-1 size-2.5 rounded-full ${index === 0 ? 'bg-electric' : 'bg-slate-300'}`} />{index < shown.length - 1 && <span className="mt-1 h-full min-h-6 w-px bg-slate-200" />}</div>
      <div className="min-w-0 flex-1 pb-1"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-navy">{item.activity}</p><time className="text-[11px] text-slate-400">{formatDate(item.date)}{item.time ? ` · ${item.time}` : ''}</time></div><div className="mt-1 flex flex-wrap items-center gap-2"><p className="text-xs text-slate-500">{item.related}</p>{item.status && <StatusBadge status={item.status} />}</div></div>
    </div>)}
  </div>
}

function OpportunityTable({ items }) {
  const [feedbackId, setFeedbackId] = useState('')
  const [previewItem, setPreviewItem] = useState(null)
  const navigate = useNavigate()
  if (!items.length) return <div className="p-10 text-center"><BriefcaseBusiness className="mx-auto text-slate-300" size={28} /><p className="mt-3 font-bold text-navy">No opportunities found</p><p className="mt-1 text-sm text-slate-500">Try another filter or submit your first opportunity.</p></div>
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left">
        <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
          <tr>{['Opportunity', 'Category', 'Date submitted', 'Deadline', 'Status', 'Actions'].map((label) => <th key={label} className="px-5 py-3.5">{label}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((item) => {
            const status = statusOf(item)
            const canEdit = ['Pending', 'Rejected', 'Correction Requested', 'Draft'].includes(status)
            return <tr key={item.id} className="align-top">
              <td className="px-5 py-4"><p className="max-w-56 font-bold text-navy">{item.title}</p>{feedbackId === item.id && <p className="mt-2 max-w-64 text-xs leading-5 text-rose-700">{item.feedback || 'No administrator feedback was provided.'}</p>}</td>
              <td className="px-5 py-4 text-sm text-slate-600">{item.category}</td>
              <td className="px-5 py-4 text-sm text-slate-600">{formatDate(item.submittedAt)}</td>
              <td className="px-5 py-4 text-sm text-slate-600">{item.noDeadline ? 'No deadline' : formatDate(item.deadline)}</td>
              <td className="px-5 py-4"><StatusBadge status={status} /></td>
              <td className="px-5 py-4"><div className="flex items-center gap-3 text-xs font-bold">
                {canEdit && <button type="button" onClick={() => navigate(`/organisation/opportunities/${item.id}/edit`)} className="text-sky-700 hover:underline">Edit</button>}
                {item.feedback && <button type="button" onClick={() => setFeedbackId((current) => current === item.id ? '' : item.id)} className="text-slate-600 hover:underline">{feedbackId === item.id ? 'Hide feedback' : 'Feedback'}</button>}
                {status === 'Published' && <button type="button" onClick={() => setPreviewItem(item)} className="text-sky-700 hover:underline">View</button>}
              </div></td>
            </tr>
          })}
        </tbody>
      </table>
      {previewItem && <div className="fixed inset-0 z-[70] grid place-items-center bg-navy/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreviewItem(null) }}>
        <section role="dialog" aria-modal="true" aria-labelledby="opportunity-preview-title" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-4"><div><StatusBadge status="Published" /><h2 id="opportunity-preview-title" className="mt-3 text-xl font-black text-navy">{previewItem.title}</h2><p className="mt-1 text-sm text-slate-500">{previewItem.category} · {previewItem.location || 'Location not specified'}</p></div><button type="button" onClick={() => setPreviewItem(null)} className="grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-500" aria-label="Close opportunity preview"><XCircle size={17} /></button></div>
          <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-cloud p-4 text-sm"><div><dt className="text-xs text-slate-400">Published</dt><dd className="mt-1 font-semibold text-navy">{formatDate(previewItem.publishedAt || previewItem.submittedAt)}</dd></div><div><dt className="text-xs text-slate-400">Deadline</dt><dd className="mt-1 font-semibold text-navy">{previewItem.noDeadline ? 'No deadline' : formatDate(previewItem.deadline)}</dd></div></dl>
          <p className="mt-5 text-xs font-bold text-slate-500">External application destination</p>
          {previewItem.applicationUrl ? <a href={previewItem.applicationUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex max-w-full items-center gap-2 break-all text-sm font-bold text-sky-700 hover:underline">{previewItem.applicationUrl}<ArrowUpRight size={14} className="shrink-0" /></a> : <p className="mt-2 text-sm text-slate-500">No external application destination is available in this demo listing.</p>}
          <p className="mt-4 text-xs leading-5 text-slate-500">Nexora redirects applicants to the organisation’s external destination and does not process applications.</p>
        </section>
      </div>}
    </div>
  )
}

export function OrganisationDashboard() {
  const { organisation, opportunities, activity } = useOrganisation()
  const active = opportunities.map((item) => ({ ...item, status: statusOf(item) }))
  const counts = [
    { label: 'Total opportunities', value: opportunities.length, icon: BriefcaseBusiness, color: 'bg-sky-50 text-sky-700', note: 'Across all statuses' },
    { label: 'Published', value: active.filter((item) => item.status === 'Published').length, icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-700', note: 'Live on Nexora' },
    { label: 'Pending review', value: active.filter((item) => item.status === 'Pending').length, icon: Clock3, color: 'bg-amber-50 text-amber-700', note: 'Awaiting moderation' },
    { label: 'Rejected', value: active.filter((item) => item.status === 'Rejected').length, icon: XCircle, color: 'bg-rose-50 text-rose-700', note: 'Feedback available' },
  ]
  const maxSubmitted = Math.max(...demoOpportunityTrend.map((item) => item.submitted), 1)
  const views = opportunities.reduce((sum, item) => sum + (item.views || 0), 0)
  const clicks = opportunities.reduce((sum, item) => sum + (item.clicks || 0), 0)
  const initials = organisation.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return <div>
    <PageIntro title="Organisation Overview" description="Manage your organisation's presence, publish opportunities, and connect with emerging technology talent." action={<ActionLink to="/organisation/opportunities/new"><FilePlus2 size={16} />Submit Opportunity</ActionLink>} />
    <section className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
      <div className="absolute -right-12 -top-20 size-64 rounded-full border-[36px] border-white/[0.04]" />
      <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/15 bg-white text-xl font-black text-navy">{organisation.logo ? <img src={organisation.logo} alt={`${organisation.name} logo`} className="size-full object-cover" /> : initials}</span>
          <div><p className="text-sm text-slate-300">Welcome back,</p><h3 className="mt-1 text-xl font-black sm:text-2xl">{organisation.name}</h3><div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-300"><span>{organisation.category || 'Organisation'}</span><span>·</span><span className="inline-flex items-center gap-1"><MapPin size={12} />{organisation.location}</span></div></div>
        </div>
        <div className="flex flex-wrap items-center gap-3"><VerificationBadge status={organisation.verificationStatus} /><ActionLink to="/organisation/profile" secondary>Manage profile</ActionLink></div>
      </div>
      <p className="relative mt-6 max-w-2xl text-sm leading-6 text-slate-300">Build your organisation's visibility and connect with tomorrow's technology professionals.</p>
    </section>
    <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {counts.map(({ label, value, icon: Icon, color, note }) => <article key={label} className={`${cardClass} p-5`}><div className="flex items-start justify-between"><span className="text-sm font-semibold text-slate-500">{label}</span><span className={`grid size-10 place-items-center rounded-xl ${color}`}><Icon size={19} /></span></div><p className="mt-3 text-3xl font-black tracking-tight text-navy">{value}</p><p className="mt-1 text-xs text-slate-400">{note}</p></article>)}
    </section>
    <section className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
      <div className={`${cardClass} p-5 sm:p-6`}>
        <SectionHeading title="Opportunity Performance" detail="Demonstration data · detail views and outbound application clicks" />
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div><div className="mb-4 flex items-center gap-4 text-xs text-slate-500"><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-sky-500" />Submitted</span><span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-growth" />Published</span></div><div className="flex h-40 items-end justify-between gap-2 border-b border-l border-slate-100 px-2 pb-0">
            {demoOpportunityTrend.map((point) => <div key={point.label} className="flex h-full flex-1 items-end justify-center gap-1">
              <div title={`${point.submitted} submitted`} className="w-3 rounded-t bg-sky-400 sm:w-5" style={{ height: `${Math.max(8, point.submitted / maxSubmitted * 92)}%` }} />
              <div title={`${point.published} published`} className="w-3 rounded-t bg-growth sm:w-5" style={{ height: `${Math.max(8, point.published / maxSubmitted * 92)}%` }} />
            </div>)}
          </div><div className="mt-2 flex justify-between pl-2 text-[10px] font-semibold text-slate-400">{demoOpportunityTrend.map((point) => <span key={point.label}>{point.label}</span>)}</div></div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            <div className="rounded-xl bg-sky-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold text-sky-800"><Eye size={14} />Opportunity detail views</p><p className="mt-2 text-2xl font-black text-navy">{views.toLocaleString()}</p></div>
            <div className="rounded-xl bg-emerald-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold text-emerald-800"><ArrowUpRight size={14} />Outbound application clicks</p><p className="mt-2 text-2xl font-black text-navy">{clicks.toLocaleString()}</p></div>
          </div>
        </div>
        <p className="mt-4 text-[11px] text-slate-400">Application clicks count visits to external application destinations, not completed applications.</p>
      </div>
      <div className={`${cardClass} p-5 sm:p-6`}><SectionHeading title="Recent Activity" action={<Link to="/organisation/activity" className="text-xs font-bold text-sky-700">View all</Link>} /><ActivityTimeline entries={activity} compact /></div>
    </section>
    <section className={`${cardClass} mt-5 overflow-hidden`}>
      <div className="px-5 pt-5 sm:px-6"><SectionHeading title="Recent Opportunities" detail="Track submissions and administrator decisions" action={<Link to="/organisation/opportunities" className="hidden text-xs font-bold text-sky-700 sm:inline">All opportunities</Link>} /></div>
      <OpportunityTable items={opportunities.slice(0, 5)} showFeedback />
      <div className="border-t border-slate-100 p-4 text-center sm:hidden"><Link to="/organisation/opportunities" className="text-sm font-bold text-sky-700">View all opportunities</Link></div>
    </section>
    <section className="mt-5 grid gap-5 lg:grid-cols-2"><ProfileCompletion organisation={organisation} /><div className={`${cardClass} p-5`}><SectionHeading title="Quick insight" detail="Understand your listings' reach" /><div className="flex items-start gap-3 rounded-xl bg-cloud p-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700"><Sparkles size={18} /></span><div><p className="text-sm font-bold text-navy">Your published listings are getting noticed</p><p className="mt-1 text-xs leading-5 text-slate-500">{views.toLocaleString()} detail views and {clicks.toLocaleString()} outbound clicks in this demonstration workspace.</p><Link to="/organisation/analytics" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-700">Explore analytics <ArrowRight size={13} /></Link></div></div></div></section>
  </div>
}

export function OrganisationProfile() {
  const { organisation, opportunities, updateOrganisation, setToast } = useOrganisation()
  const [form, setForm] = useState(organisation)
  const [previewUrl, setPreviewUrl] = useState(organisation.logo || '')
  const published = opportunities.filter((item) => statusOf(item) === 'Published')
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  const submit = (event) => {
    event.preventDefault()
    updateOrganisation({ ...form, logo: previewUrl })
    setToast({ type: 'success', message: 'Demo organisation profile saved.' })
  }
  const uploadLogo = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setToast({ type: 'neutral', message: 'Choose an image file for the organisation logo.' })
      return
    }
    if (file.size > 1024 * 1024) {
      setToast({ type: 'neutral', message: 'Logo files must be 1 MB or smaller.' })
      return
    }
    const reader = new FileReader()
    reader.onload = () => setPreviewUrl(String(reader.result))
    reader.onerror = () => setToast({ type: 'neutral', message: 'Could not preview this logo file.' })
    reader.readAsDataURL(file)
  }
  const initials = form.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return <div>
    <PageIntro title="Organisation Profile" description="Manage the official identity candidates see alongside your published opportunities." />
    <div className="grid items-start gap-5 xl:grid-cols-[1.3fr_0.7fr]">
      <section className={`${cardClass} p-5 sm:p-7`}>
        <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-5"><span className="grid size-16 place-items-center overflow-hidden rounded-2xl bg-cloud text-lg font-black text-navy">{previewUrl ? <img src={previewUrl} alt="Organisation logo preview" className="size-full object-cover" /> : initials}</span><div><h3 className="text-lg font-black text-navy">{form.name}</h3><p className="mt-1 text-sm text-slate-500">{form.location} · {form.website}</p><div className="mt-2"><StatusBadge status={form.verificationStatus} /></div></div></div>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold text-navy">Organisation name *<input required maxLength={100} value={form.name} onChange={(event) => setField('name', event.target.value)} className={inputClass} /></label>
            <label className="text-xs font-bold text-navy">Official contact email *<input required type="email" value={form.officialEmail} onChange={(event) => setField('officialEmail', event.target.value)} className={inputClass} /></label>
            <label className="text-xs font-bold text-navy">Website<input type="url" value={form.website} onChange={(event) => setField('website', event.target.value)} className={inputClass} placeholder="https://" /></label>
            <label className="text-xs font-bold text-navy">Location *<input required value={form.location} onChange={(event) => setField('location', event.target.value)} className={inputClass} /></label>
            <label className="text-xs font-bold text-navy sm:col-span-2">Organisation category<select value={form.category} onChange={(event) => setField('category', event.target.value)} className={inputClass}><option>Technology</option><option>Education</option><option>Financial Services</option><option>Government</option><option>Non-profit</option><option>Other</option></select></label>
          </div>
          <label className="block text-xs font-bold text-navy">Organisation description *<textarea required minLength={30} maxLength={1000} rows="5" value={form.description} onChange={(event) => setField('description', event.target.value)} className={inputClass} /></label>
          <label className="block text-xs font-bold text-navy">Organisation logo <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={uploadLogo} className="mt-2 block w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-3 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-bold file:text-navy" /><span className="mt-1 block font-normal text-slate-400">PNG, JPG, WEBP or SVG · 1 MB max</span></label>
          <button type="submit" className="rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">Save profile</button>
        </form>
      </section>
      <section className={`${cardClass} overflow-hidden`}>
        <div className="border-b border-slate-100 p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Candidate preview</p><h3 className="mt-1 font-black text-navy">Public organisation profile</h3></div>
        <div className="p-5">
          <div className="flex items-center gap-3"><span className="grid size-12 place-items-center overflow-hidden rounded-xl bg-cloud font-black text-navy">{previewUrl ? <img src={previewUrl} alt="" className="size-full object-cover" /> : initials}</span><div><p className="font-black text-navy">{form.name}</p><p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><MapPin size={12} />{form.location}</p></div></div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{form.description || 'Add an organisation description to preview how candidates will see your profile.'}</p>
          {form.website && <a href={form.website} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-700"><Globe2 size={13} />Visit website</a>}
          <div className="mt-5 border-t border-slate-100 pt-4"><p className="text-xs font-bold text-navy">Published opportunities ({published.length})</p>{published.length ? published.map((item) => <p key={item.id} className="mt-3 text-sm text-slate-600">{item.title}</p>) : <p className="mt-2 text-xs text-slate-500">No published listings to display.</p>}</div>
          <p className="mt-4 text-[11px] text-slate-400">Private account details are not shown in this public preview.</p>
        </div>
      </section>
    </div>
  </div>
}

export function VerificationStatus() {
  const { organisation, updateOrganisation, setToast } = useOrganisation()
  const status = organisation.verificationStatus || 'Not Submitted'
  const [reference, setReference] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (reference.trim().length < 8) {
      setToast({ type: 'neutral', message: 'Enter a valid registration or verification reference (at least 8 characters).' })
      return
    }
    updateOrganisation({ verificationStatus: 'Pending Verification', verificationSubmittedAt: new Date().toISOString().slice(0, 10), verificationReference: reference.trim() })
    setToast({ type: 'success', message: 'Verification information submitted for administrator review.' })
  }
  const isPending = status === 'Pending Verification'
  return <div>
    <PageIntro title="Verification Status" description="Verification helps candidates identify legitimate organisations and trustworthy opportunities." />
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_0.85fr]">
      <section className={`${cardClass} p-5 sm:p-7`}>
        <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Current status</p><h3 className="mt-2 text-xl font-black text-navy">{status}</h3></div><StatusBadge status={status} /></div>
        <p className="mt-4 text-sm leading-6 text-slate-600">{isPending ? 'Your organisation details are with the Nexora review team. You will be notified after a decision.' : status === 'Verified' ? 'Your organisation has been reviewed by an administrator.' : 'Submit your organisation information to begin verification. An administrator will review your submission.'}</p>
        <div className="mt-5 grid gap-3 rounded-xl bg-cloud p-4 text-sm sm:grid-cols-2"><div><p className="text-xs font-semibold text-slate-400">Organisation</p><p className="mt-1 font-bold text-navy">{organisation.name}</p></div><div><p className="text-xs font-semibold text-slate-400">Submitted</p><p className="mt-1 font-bold text-navy">{formatDate(organisation.verificationSubmittedAt)}</p></div></div>
        {organisation.verificationFeedback && <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><p className="text-xs font-bold text-amber-900">Administrator feedback</p><p className="mt-1 text-sm text-amber-800">{organisation.verificationFeedback}</p></div>}
        {!isPending && status !== 'Verified' && <form onSubmit={submit} className="mt-5 border-t border-slate-100 pt-5"><label className="block text-xs font-bold text-navy">Business registration or verification reference<input required minLength={8} value={reference} onChange={(event) => setReference(event.target.value)} className={inputClass} placeholder="Enter your reference or registration number" /></label><p className="mt-2 text-xs leading-5 text-slate-500">For this frontend demonstration, do not enter sensitive personal or financial information.</p><button className="mt-4 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">Submit for verification</button></form>}
        {isPending && <div className="mt-5 flex items-center gap-2 rounded-xl bg-amber-50 p-4 text-sm font-semibold text-amber-900"><Clock3 size={17} />Awaiting administrator review — you cannot approve your own organisation.</div>}
      </section>
      <section className={`${cardClass} p-5 sm:p-7`}><h3 className="font-black text-navy">Why verification matters</h3><div className="mt-4 space-y-4">{[['Build trust', 'Candidates can identify established organisations and apply with confidence.'], ['Improve visibility', 'Verified identity information gives your published listings greater credibility.'], ['Keep listings authentic', 'Administrator review helps protect the Nexora community from misleading opportunities.']].map(([title, detail], i) => <div key={title} className="flex gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700">{i + 1}</span><div><p className="text-sm font-bold text-navy">{title}</p><p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p></div></div>)}</div></section>
    </div>
  </div>
}

const emptyOpportunity = {
  title: '', category: 'Internship', opportunityType: 'Internship', description: '',
  responsibilities: '', eligibility: '', skills: '', country: 'Nigeria', state: '',
  city: '', workMode: 'On-site', deadline: '', noDeadline: false, sourceUrl: '',
  applicationUrl: '', applicationInstructions: '',
}
const stepRequirements = {
  0: ['title', 'category', 'opportunityType'],
  1: ['description', 'responsibilities', 'eligibility', 'skills'],
  2: ['country', 'state', 'city', 'workMode'],
  3: ['sourceUrl', 'applicationUrl'],
}
const steps = ['Basic information', 'Description', 'Location', 'Deadline & application', 'Review']

export function SubmitOpportunity() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { organisation, opportunities, saveOpportunity, setToast } = useOrganisation()
  const existing = opportunities.find((item) => item.id === id)
  const canEdit = !id || (existing && ['Draft', 'Pending', 'Rejected', 'Correction Requested'].includes(statusOf(existing)))
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(() => existing ? { ...emptyOpportunity, ...existing } : emptyOpportunity)
  const [today] = useState(() => new Date().toISOString().slice(0, 10))
  if (id && !existing) return <div className={`${cardClass} p-8 text-center`}><h2 className="font-black text-navy">Opportunity not found</h2><ActionLink to="/organisation/opportunities">Back to opportunities</ActionLink></div>
  if (!canEdit) return <div className={`${cardClass} p-8 text-center`}><h2 className="font-black text-navy">This listing cannot be edited</h2><p className="mt-2 text-sm text-slate-500">Only drafts, pending submissions, rejected submissions, and correction requests can be edited.</p><div className="mt-4"><ActionLink to="/organisation/opportunities">Back to opportunities</ActionLink></div></div>
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  const validateStep = () => {
    const missing = (stepRequirements[step] || []).filter((field) => !String(form[field] || '').trim())
    if (!form.noDeadline && step === 3 && !form.deadline) missing.push('deadline')
    if (missing.length) {
      setToast({ type: 'neutral', message: 'Complete the required fields before continuing.' })
      return false
    }
    if (step === 3 && (!/^https?:\/\//i.test(form.applicationUrl) || !/^https?:\/\//i.test(form.sourceUrl))) {
      setToast({ type: 'neutral', message: 'Enter valid http or https source and application URLs.' })
      return false
    }
    return true
  }
  const submit = (event) => {
    event.preventDefault()
    if (step < steps.length - 1) {
      if (validateStep()) setStep((current) => current + 1)
      return
    }
    const saved = saveOpportunity({
      ...form,
      id: existing?.id,
      organisation: organisation.name,
      location: `${form.city}, ${form.state}, ${form.country}`,
      submittedAt: new Date().toISOString().slice(0, 10),
      deadline: form.noDeadline ? '' : form.deadline,
      status: 'Pending',
      views: existing?.views || 0,
      clicks: existing?.clicks || 0,
      feedback: '',
    })
    setToast({ type: 'success', message: `“${saved.title}” is awaiting administrator review.` })
    navigate('/organisation/pending')
  }
  const saveDraft = () => {
    const saved = saveOpportunity({ ...form, id: existing?.id, organisation: organisation.name, submittedAt: new Date().toISOString().slice(0, 10), status: 'Draft', deadline: form.noDeadline ? '' : form.deadline, views: 0, clicks: 0 })
    setToast({ type: 'success', message: `Draft “${saved.title || 'Untitled opportunity'}” saved in this browser.` })
    navigate('/organisation/opportunities')
  }
  return <div>
    <PageIntro title={id ? 'Edit Opportunity' : 'Submit Opportunity'} description="Share a genuine opportunity with emerging technology talent. Every submission is reviewed by an administrator before publication." />
    <section className={`${cardClass} mx-auto max-w-4xl p-5 sm:p-7`}>
      <ol className="mb-7 grid grid-cols-5 gap-2" aria-label="Submission steps">{steps.map((label, index) => <li key={label} className="min-w-0"><div className={`mb-2 h-1.5 rounded-full ${index <= step ? 'bg-electric' : 'bg-slate-100'}`} /><span className={`block truncate text-[10px] font-bold sm:text-xs ${index === step ? 'text-navy' : 'text-slate-400'}`}>{index + 1}. {label}</span></li>)}</ol>
      <form onSubmit={submit}>
        {step === 0 && <div className="space-y-4"><h3 className="mb-4 text-lg font-black text-navy">Basic information</h3><div className="grid gap-4 sm:grid-cols-2"><OpportunityInput name="title" label="Opportunity title" required maxLength={120} value={form.title} onChange={(value) => setField('title', value)} /><label className="block text-xs font-bold text-navy">Opportunity category *<select value={form.category} onChange={(event) => setField('category', event.target.value)} className={inputClass}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label><label className="block text-xs font-bold text-navy">Opportunity type *<select value={form.opportunityType} onChange={(event) => setField('opportunityType', event.target.value)} className={inputClass}><option>Internship</option><option>SIWES</option><option>Graduate trainee</option><option>Entry-level role</option><option>Scholarship</option><option>Technology programme</option></select></label><label className="block text-xs font-bold text-navy">Organisation<input readOnly value={organisation.name} className={`${inputClass} bg-slate-50`} /></label></div></div>}
        {step === 1 && <div className="space-y-4"><h3 className="mb-4 text-lg font-black text-navy">Description &amp; eligibility</h3><OpportunityTextarea name="description" label="Opportunity description" required minLength={30} maxLength={3000} value={form.description} onChange={(value) => setField('description', value)} /><OpportunityTextarea name="responsibilities" label="Responsibilities" required maxLength={2000} value={form.responsibilities} onChange={(value) => setField('responsibilities', value)} /><OpportunityTextarea name="eligibility" label="Eligibility requirements" required maxLength={2000} value={form.eligibility} onChange={(value) => setField('eligibility', value)} /><OpportunityInput name="skills" label="Required skills (separate with commas)" required placeholder="JavaScript, React, communication" value={form.skills} onChange={(value) => setField('skills', value)} /></div>}
        {step === 2 && <div className="space-y-4"><h3 className="mb-4 text-lg font-black text-navy">Location &amp; work arrangement</h3><div className="grid gap-4 sm:grid-cols-2"><OpportunityInput name="country" label="Country" required value={form.country} onChange={(value) => setField('country', value)} /><OpportunityInput name="state" label="State" required value={form.state} onChange={(value) => setField('state', value)} /><OpportunityInput name="city" label="City" required value={form.city} onChange={(value) => setField('city', value)} /><label className="block text-xs font-bold text-navy">Work arrangement *<select value={form.workMode} onChange={(event) => setField('workMode', event.target.value)} className={inputClass}><option>On-site</option><option>Hybrid</option><option>Remote</option></select></label></div></div>}
        {step === 3 && <div className="space-y-4"><h3 className="mb-4 text-lg font-black text-navy">Deadline &amp; application</h3><label className="flex items-center gap-2 text-sm font-semibold text-navy"><input type="checkbox" checked={form.noDeadline} onChange={(event) => setField('noDeadline', event.target.checked)} className="size-4 accent-sky-600" />This opportunity has no deadline</label><OpportunityInput name="deadline" label="Application deadline" type="date" required={!form.noDeadline} disabled={form.noDeadline} min={today} value={form.deadline} onChange={(value) => setField('deadline', value)} /><OpportunityInput name="sourceUrl" label="Official source URL" type="url" required placeholder="https://organisation.example/opportunity" value={form.sourceUrl} onChange={(value) => setField('sourceUrl', value)} /><OpportunityInput name="applicationUrl" label="External application URL" type="url" required placeholder="https://organisation.example/apply" value={form.applicationUrl} onChange={(value) => setField('applicationUrl', value)} /><OpportunityTextarea name="applicationInstructions" label="Application instructions (optional)" maxLength={1000} value={form.applicationInstructions} onChange={(value) => setField('applicationInstructions', value)} /><p className="rounded-xl bg-sky-50 p-3 text-xs leading-5 text-sky-900">Applicants will be redirected to your external application destination. Nexora does not process applications.</p></div>}
        {step === 4 && <div><h3 className="mb-4 text-lg font-black text-navy">Review your opportunity</h3><dl className="grid gap-3 rounded-xl bg-cloud p-4 sm:grid-cols-2">{[['Title', form.title], ['Category', form.category], ['Organisation', organisation.name], ['Type', form.opportunityType], ['Location', `${form.city}, ${form.state}, ${form.country}`], ['Work arrangement', form.workMode], ['Deadline', form.noDeadline ? 'No deadline' : formatDate(form.deadline)], ['External application', form.applicationUrl]].map(([label, value]) => <div key={label}><dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</dt><dd className="mt-1 break-words text-sm font-semibold text-navy">{value || '—'}</dd></div>)}</dl><div className="mt-4 space-y-3"><div><p className="text-xs font-bold text-slate-500">Description</p><p className="mt-1 whitespace-pre-line text-sm leading-6 text-navy">{form.description}</p></div><div><p className="text-xs font-bold text-slate-500">Eligibility</p><p className="mt-1 whitespace-pre-line text-sm leading-6 text-navy">{form.eligibility}</p></div></div><div className="mt-5 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900"><Clock3 size={16} className="mt-0.5 shrink-0" />After submission, this listing remains Pending until an administrator reviews it. Organisations cannot approve or publish their own submissions.</div></div>}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div className="flex gap-2">{step > 0 && <button type="button" onClick={() => setStep((current) => current - 1)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-navy">Previous</button>}<button type="button" onClick={saveDraft} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600">Save draft</button></div>
          <button type="submit" className="rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white">{step === steps.length - 1 ? 'Submit for review' : 'Continue'}</button>
        </div>
      </form>
    </section>
  </div>
}

export function OrganisationOpportunityList({ mode = 'all' }) {
  const { opportunities } = useOrganisation()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [categoryFilter, setCategoryFilter] = useState('All categories')
  const [deadlineFilter, setDeadlineFilter] = useState('Any deadline')
  const [sortBy, setSortBy] = useState('Newest')
  const [page, setPage] = useState(1)
  const [today] = useState(() => Date.now())
  const perPage = 8
  const descriptions = {
    all: ['All Opportunities', 'Search, filter, and manage this organisation’s own opportunity submissions.'],
    published: ['Published Opportunities', 'Approved and currently live listings. Expired listings are excluded.'],
    pending: ['Pending Submissions', 'Submissions waiting for administrator moderation. No self-approval controls are available.'],
    rejected: ['Rejected Submissions', 'Review administrator feedback and update eligible submissions.'],
  }
  const [title, description] = descriptions[mode]
  const filtered = useMemo(() => opportunities.filter((item) => {
    const status = statusOf(item)
    const matchMode = mode === 'all'
      || (mode === 'published' && status === 'Published')
      || (mode === 'pending' && status === 'Pending')
      || (mode === 'rejected' && ['Rejected', 'Correction Requested'].includes(status))
    const matchSearch = `${item.title} ${item.category}`.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All statuses' || status === statusFilter
    const matchCategory = categoryFilter === 'All categories' || item.category === categoryFilter
    const daysUntilDeadline = item.deadline ? Math.ceil((new Date(`${item.deadline}T00:00:00`).getTime() - today) / 86400000) : null
    const matchDeadline = deadlineFilter === 'Any deadline'
      || (deadlineFilter === 'No deadline' && !item.deadline)
      || (deadlineFilter === 'Due in 7 days' && daysUntilDeadline !== null && daysUntilDeadline >= 0 && daysUntilDeadline <= 7)
      || (deadlineFilter === 'Due in 30 days' && daysUntilDeadline !== null && daysUntilDeadline >= 0 && daysUntilDeadline <= 30)
      || (deadlineFilter === 'Expired' && daysUntilDeadline !== null && daysUntilDeadline < 0)
    return matchMode && matchSearch && matchStatus && matchCategory && matchDeadline
  }), [opportunities, mode, search, statusFilter, categoryFilter, deadlineFilter, today])
  const sorted = useMemo(() => [...filtered].sort((a, b) => {
    if (sortBy === 'Oldest') return a.submittedAt.localeCompare(b.submittedAt)
    if (sortBy === 'Deadline soonest') return (a.deadline || '9999-12-31').localeCompare(b.deadline || '9999-12-31')
    if (sortBy === 'Deadline latest') return (b.deadline || '').localeCompare(a.deadline || '')
    return b.submittedAt.localeCompare(a.submittedAt)
  }), [filtered, sortBy])
  const pages = Math.max(1, Math.ceil(sorted.length / perPage))
  const currentPage = Math.min(page, pages)
  const pageItems = sorted.slice((currentPage - 1) * perPage, currentPage * perPage)
  return <div>
    <PageIntro title={title} description={description} action={mode !== 'published' && mode !== 'pending' ? <ActionLink to="/organisation/opportunities/new"><FilePlus2 size={16} />Submit Opportunity</ActionLink> : null} />
    {mode === 'pending' && <div className="mb-5 flex gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-900"><Clock3 size={18} className="mt-0.5 shrink-0" /><p>Your opportunity has been submitted successfully and is awaiting administrative review. You will be able to see its publication status here.</p></div>}
    {mode === 'rejected' && <div className="mb-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"><ArrowDownRight size={18} className="mt-0.5 shrink-0" /><p>Read the administrator’s feedback on each listing. Eligible rejected or correction-requested submissions can be edited and returned to Pending review.</p></div>}
    <section className={`${cardClass} overflow-hidden`}>
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} placeholder="Search opportunities" aria-label="Search opportunities" className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-sky-400" /></label>
        <select value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setPage(1) }} aria-label="Filter by category" className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600"><option>All categories</option>{categories.map((category) => <option key={category}>{category}</option>)}</select>
        <select value={deadlineFilter} onChange={(event) => { setDeadlineFilter(event.target.value); setPage(1) }} aria-label="Filter by deadline" className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600"><option>Any deadline</option><option>No deadline</option><option>Due in 7 days</option><option>Due in 30 days</option><option>Expired</option></select>
        {mode === 'all' && <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }} aria-label="Filter by status" className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600"><option>All statuses</option>{opportunityStatuses.map((status) => <option key={status}>{status}</option>)}</select>}
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort opportunities" className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600"><option>Newest</option><option>Oldest</option><option>Deadline soonest</option><option>Deadline latest</option></select>
      </div>
      <OpportunityTable items={pageItems} />
      <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:flex-row sm:items-center"><span>Showing {sorted.length ? (currentPage - 1) * perPage + 1 : 0}–{Math.min(currentPage * perPage, sorted.length)} of {sorted.length} opportunities</span><div className="flex items-center gap-2"><button type="button" disabled={currentPage <= 1} onClick={() => setPage(currentPage - 1)} className="rounded-lg border border-slate-200 px-3 py-2 font-bold text-navy disabled:opacity-40">Previous</button><span>Page {currentPage} of {pages}</span><button type="button" disabled={currentPage >= pages} onClick={() => setPage(currentPage + 1)} className="rounded-lg border border-slate-200 px-3 py-2 font-bold text-navy disabled:opacity-40">Next</button></div></div>
    </section>
  </div>
}

export function OpportunityAnalytics() {
  const { opportunities } = useOrganisation()
  const published = opportunities.filter((item) => statusOf(item) === 'Published')
  const views = published.reduce((total, item) => total + (item.views || 0), 0)
  const clicks = published.reduce((total, item) => total + (item.clicks || 0), 0)
  const max = Math.max(...published.map((item) => item.views || 0), 1)
  const categoryCounts = categories.map((category) => ({ category, count: published.filter((item) => item.category === category).length })).filter((item) => item.count)
  return <div>
    <PageIntro title="Opportunity Analytics" description="Understand how published listings reach candidates. All figures below are demonstration data." />
    <div className="mb-5 grid gap-4 sm:grid-cols-2">
      {[{ label: 'Opportunity detail views', value: views, icon: Eye, note: 'Times a listing detail page was viewed' }, { label: 'Outbound application clicks', value: clicks, icon: ArrowUpRight, note: 'Visits to external application destinations' }].map(({ label, value, icon: Icon, note }) => <article key={label} className={`${cardClass} p-5`}><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-sky-50 text-sky-700"><Icon size={18} /></span><div><p className="text-sm font-bold text-navy">{label}</p><p className="text-xs text-slate-400">{note}</p></div></div><p className="mt-4 text-3xl font-black text-navy">{value.toLocaleString()}</p></article>)}
    </div>
    <div className="grid gap-5 xl:grid-cols-2">
      <section className={`${cardClass} p-5`}><SectionHeading title="Most viewed opportunities" detail="Detail views and outbound clicks by published listing" />{published.length ? <div className="space-y-4">{[...published].sort((a, b) => b.views - a.views).map((item) => <div key={item.id}><div className="mb-1.5 flex flex-wrap justify-between gap-2 text-xs"><span className="font-bold text-navy">{item.title}</span><span className="text-slate-500">{(item.views || 0).toLocaleString()} views · {(item.clicks || 0).toLocaleString()} clicks</span></div><div className="h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-sky-500" style={{ width: `${Math.max(3, (item.views || 0) / max * 100)}%` }} /></div></div>)}</div> : <p className="py-8 text-center text-sm text-slate-500">No currently published opportunities.</p>}</section>
      <section className={`${cardClass} p-5`}><SectionHeading title="Publication trends" detail="Demonstration submissions and publications by month" /><div className="flex h-48 items-end justify-between gap-3 border-b border-l border-slate-100 px-3">{demoOpportunityTrend.map((point) => <div key={point.label} className="flex h-full flex-1 items-end justify-center gap-1"><div title={`${point.submitted} submissions`} className="w-3 rounded-t bg-sky-400 sm:w-5" style={{ height: `${point.submitted * 17}%` }} /><div title={`${point.published} published`} className="w-3 rounded-t bg-growth sm:w-5" style={{ height: `${point.published * 17}%` }} /></div>)}</div><div className="mt-2 flex justify-between text-[10px] text-slate-400">{demoOpportunityTrend.map((point) => <span key={point.label}>{point.label}</span>)}</div><p className="mt-3 text-xs text-slate-500">By category</p>{categoryCounts.length ? categoryCounts.map((item) => <div key={item.category} className="mt-2 flex justify-between text-xs"><span className="text-slate-600">{item.category}</span><span className="font-bold text-navy">{item.count}</span></div>) : <p className="mt-2 text-xs text-slate-500">Category performance appears when listings are published.</p>}</section>
    </div>
    <p className="mt-4 rounded-xl bg-sky-50 p-4 text-xs leading-5 text-sky-900">Views measure opportunity detail-page visits. Outbound application clicks measure traffic sent to an external application URL; Nexora does not track completed applications.</p>
  </div>
}

export function ActivityHistory() {
  const { activity } = useOrganisation()
  const sorted = [...activity].sort((a, b) => b.date.localeCompare(a.date))
  return <div><PageIntro title="Activity History" description="A chronological record of updates and opportunity decisions in this organisation workspace." /><section className={`${cardClass} p-5 sm:p-7`}><ActivityTimeline entries={sorted} /></section></div>
}

export function OrganisationNotifications() {
  const { notifications, markNotificationRead, setToast } = useOrganisation()
  const unread = notifications.filter((item) => !item.read).length
  const markAllRead = () => {
    notifications.filter((item) => !item.read).forEach((item) => markNotificationRead(item.id))
    setToast({ type: 'success', message: 'Notifications marked as read.' })
  }
  return <div><PageIntro title="Notifications" description="Updates about your organisation, verification, and opportunity moderation." action={unread > 0 ? <button type="button" onClick={markAllRead} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-navy">Mark all as read</button> : null} /><section className={`${cardClass} divide-y divide-slate-100`}>
    {notifications.length ? notifications.map((item) => <button key={item.id} type="button" onClick={() => markNotificationRead(item.id)} className="flex w-full items-start gap-3 p-5 text-left hover:bg-slate-50"><span className={`mt-1.5 size-2.5 shrink-0 rounded-full ${item.read ? 'bg-slate-200' : 'bg-electric'}`} /><span className="min-w-0 flex-1"><span className={`block text-sm ${item.read ? 'font-medium text-slate-600' : 'font-bold text-navy'}`}>{item.message}</span><time className="mt-1 block text-xs text-slate-400">{formatDate(item.date)}</time></span><span className="text-xs font-bold text-sky-700">{item.read ? 'Read' : 'Mark read'}</span></button>) : <p className="p-8 text-center text-sm text-slate-500">You are all caught up.</p>}
  </section></div>
}

export function OrganisationSecurity() {
  return <div>
    <PageIntro title="Security" description="Review where organisation workspace data is stored and manage the account you use to sign in." />
    <section className={`${cardClass} max-w-2xl p-5 sm:p-7`}>
      <div className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><ShieldCheck size={20} /></span><div><h3 className="font-black text-navy">Account sign-in</h3><p className="mt-2 text-sm leading-6 text-slate-500">Sign-in and password security are managed by your Nexora account. The organisation workspace uses demonstration data stored in this browser and does not handle passwords or verification documents.</p><Link to="/student/profile" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white">Manage account settings <ArrowRight size={15} /></Link></div></div>
    </section>
  </div>
}
