import { Activity, ArrowRight, Building2, CheckCircle2, Clock3, FileText, Plus, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { adminApi } from '../../services/api'

export default function AdminDashboard() {
  const { opportunities, setToast } = useApp()
  const [statsData, setStatsData] = useState(null)
  useEffect(() => {
    let active = true
    adminApi.stats()
      .then((stats) => { if (active) setStatsData(stats) })
      .catch((error) => { if (active) setToast({ type: 'neutral', message: `Could not load platform statistics: ${error.message}` }) })
    return () => { active = false }
  }, [setToast])
  const counts = statsData || {}
  const stats = [
    ['User accounts', counts.users ?? 0, Users],
    ['Organisations', counts.organisations ?? 0, Building2],
    ['Opportunities', counts.opportunities ?? opportunities.length, FileText],
    ['Published', counts.published ?? opportunities.filter((item) => item.status === 'Published').length, CheckCircle2],
    ['Pending', counts.pending ?? opportunities.filter((item) => item.status === 'Pending').length, Clock3],
    ['Expired', counts.expired ?? opportunities.filter((item) => item.status === 'Expired').length, Activity],
  ]
  const recent = [...opportunities].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 5)

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-black text-navy">Platform overview</h1>
          <p className="mt-2 text-sm text-slate-500">Manage listings, deadlines, and moderation from one place.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/opportunities" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-navy">Manage listings</Link>
          <Link to="/admin/opportunities/new" className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white"><Plus size={17} /> Add opportunity</Link>
        </div>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex justify-between text-sm font-bold text-slate-500"><span>{label}</span><Icon size={18} className="text-electric" /></div>
            <p className="mt-3 text-3xl font-black text-navy">{value}</p>
          </div>
        ))}
      </div>

      <section className="mt-7 rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <h2 className="font-black text-navy">Recent opportunities</h2>
          <Link to="/admin/opportunities" className="inline-flex items-center gap-1 text-sm font-bold text-electric">View all <ArrowRight size={15} /></Link>
        </div>
        {recent.map((item) => (
          <div key={item.id} className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-5 last:border-0">
            <span className={`size-2 rounded-full ${item.status === 'Published' ? 'bg-growth' : 'bg-amber-400'}`} />
            <p className="min-w-0 flex-1 text-sm font-semibold text-navy">{item.title} <span className="font-normal text-slate-500">at {item.organisation}</span></p>
            <span className="rounded-full bg-cloud px-2.5 py-1 text-xs font-bold text-slate-600">{item.status}</span>
            <Link to={`/admin/opportunities/${item.id}/edit`} className="text-sm font-bold text-electric">Edit</Link>
          </div>
        ))}
      </section>
    </div>
  )
}
