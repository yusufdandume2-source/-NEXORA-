import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { employerApi } from '../../services/api'
import { useApp } from '../../context/AppContext'

export default function SubmissionManagement() {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const { setToast } = useApp()
  useEffect(() => {
    employerApi.listOpportunities()
      .then(setSubmissions)
      .catch((error) => setToast({ type: 'neutral', message: error.message }))
      .finally(() => setLoading(false))
  }, [setToast])
  if (loading) return <div className="text-sm text-slate-500">Loading submissions…</div>
  return <div><h1 className="text-3xl font-black text-navy">My submissions</h1><div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
    {submissions.map((item) => <div key={item.id} className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 last:border-0 sm:flex-row sm:items-center"><div><p className="font-bold text-navy">{item.title}</p><p className="mt-1 text-xs text-slate-500">Submitted {item.publishedAt}</p>{item.correctionNote && <p className="mt-2 max-w-xl text-sm text-amber-700">Correction requested: {item.correctionNote}</p>}</div><div className="flex items-center gap-3"><StatusBadge status={item.status} />{['Pending', 'Correction Requested', 'Rejected'].includes(item.status) && <Link to={`/employer/submissions/${item.id}/edit`} className="text-sm font-bold text-electric">{item.status === 'Correction Requested' ? 'Submit correction' : 'Edit submission'}</Link>}</div></div>)}
    {!submissions.length && <div className="p-10 text-center text-sm text-slate-500">No submissions yet.</div>}
  </div></div>
}

export function StatusBadge({ status }) {
  const style = status === 'Published' ? 'bg-green-50 text-green-700' : status === 'Rejected' ? 'bg-red-50 text-red-700' : status === 'Correction Requested' ? 'bg-violet-50 text-violet-700' : status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-sky-50 text-sky-700'
  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${style}`}>{status}</span>
}
