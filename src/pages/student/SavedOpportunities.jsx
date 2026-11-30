import { Bookmark } from 'lucide-react'
import OpportunityCard from '../../components/cards/OpportunityCard'
import { useApp } from '../../context/AppContext'
import { Link } from 'react-router-dom'

export default function SavedOpportunities() {
  const { savedIds, accountRole, opportunities } = useApp()
  const saved = opportunities.filter((item) => savedIds.includes(item.id))
  if (!['student', 'user'].includes(accountRole)) {
    return (
      <div>
        <h1 className="text-3xl font-black text-navy">Saved opportunities</h1>
        <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <Bookmark className="mx-auto text-slate-300" />
          <h2 className="mt-4 font-black text-navy">Sign in to save opportunities</h2>
          <p className="mt-2 text-sm text-slate-500">Create an account to save and revisit listings.</p>
          <Link to="/login" className="mt-6 inline-flex rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">Sign in</Link>
        </div>
      </div>
    )
  }
  return <div><h1 className="text-3xl font-black text-navy">Saved opportunities</h1><p className="mt-2 text-sm text-slate-500">{saved.length} listings saved</p>{saved.length ? <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{saved.map((item) => <OpportunityCard key={item.id} opportunity={item} />)}</div> : <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center"><Bookmark className="mx-auto text-slate-300" /><h2 className="mt-4 font-black text-navy">No saved opportunities</h2><p className="mt-2 text-sm text-slate-500">Save listings while browsing to find them here.</p></div>}</div>
}
