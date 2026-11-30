import { Search, SlidersHorizontal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import OpportunityCard from '../../components/cards/OpportunityCard'
import { useApp } from '../../context/AppContext'
import { categories } from '../../data/mockOpportunities'

export default function OpportunitiesPage() {
  const [searchParams] = useSearchParams()
  const { opportunities, opportunitiesLoading } = useApp()
  const [keyword, setKeyword] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [audience, setAudience] = useState('')
  const [location, setLocation] = useState('')
  const [workMode, setWorkMode] = useState('')
  const [sort, setSort] = useState('newest')
  const [visibleCount, setVisibleCount] = useState(6)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timer)
  }, [keyword, category, location, workMode, sort])
  const filtered = useMemo(() => {
    let items = opportunities.filter((item) => item.status === 'Published')
    if (keyword) items = items.filter((item) => `${item.title} ${item.organisation} ${item.skills.join(' ')}`.toLowerCase().includes(keyword.toLowerCase()))
    if (category) items = items.filter((item) => item.category === category)
    if (audience) items = items.filter((item) => item.audience === audience || item.audience === 'Both')
    if (location) items = items.filter((item) => item.location.toLowerCase().includes(location.toLowerCase()))
    if (workMode) items = items.filter((item) => item.workMode === workMode)
    return [...items].sort((a, b) => sort === 'deadline' ? a.deadline.localeCompare(b.deadline) : b.publishedAt.localeCompare(a.publishedAt))
  }, [opportunities, keyword, category, audience, location, workMode, sort])
  const reset = () => { setKeyword(''); setCategory(''); setAudience(''); setLocation(''); setWorkMode(''); setVisibleCount(6) }
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold text-growth">Discover opportunities</p><h1 className="mt-2 text-4xl font-black text-navy">Explore technology opportunities</h1></div><p className="text-sm font-semibold text-slate-500">{filtered.length} active results</p></div>
      <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_180px_160px_150px_150px_150px]">
        <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3"><Search size={18} className="text-slate-400" /><input value={keyword} onChange={(event) => setKeyword(event.target.value)} className="w-full py-3 outline-none" placeholder="Search opportunities" /></label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-slate-200 px-3 text-sm outline-none"><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Filter by audience" value={audience} onChange={(event) => setAudience(event.target.value)} className="rounded-xl border border-slate-200 px-3 text-sm outline-none"><option value="">All audiences</option><option>Students</option><option>Employers</option></select>
        <select value={location} onChange={(event) => setLocation(event.target.value)} className="rounded-xl border border-slate-200 px-3 text-sm outline-none"><option value="">All locations</option><option>Lagos</option><option>Abuja</option><option>Remote</option></select>
        <select value={workMode} onChange={(event) => setWorkMode(event.target.value)} className="rounded-xl border border-slate-200 px-3 text-sm outline-none"><option value="">All modes</option><option>On-site</option><option>Hybrid</option><option>Remote</option></select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border border-slate-200 px-3 text-sm outline-none"><option value="newest">Newest</option><option value="deadline">Deadline</option></select>
      </div>
      <button type="button" onClick={reset} className="mt-5 flex items-center gap-2 text-sm font-bold text-slate-500"><SlidersHorizontal size={16} /> Reset filters</button>
      {loading || opportunitiesLoading ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{[1,2,3].map((item)=><div key={item} className="h-52 animate-pulse rounded-2xl border border-slate-200 bg-slate-100" />)}</div> : filtered.length ? <>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.slice(0, visibleCount).map((item) => <OpportunityCard key={item.id} opportunity={item} />)}</div>
        {visibleCount < filtered.length && <div className="mt-8 text-center"><button type="button" onClick={()=>setVisibleCount((count)=>count+6)} className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-navy">Load more</button></div>}
      </> : <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"><Search className="mx-auto text-slate-300" /><h2 className="mt-4 text-xl font-bold text-navy">No opportunities found</h2><p className="mt-2 text-sm text-slate-500">Try changing or resetting your filters.</p></div>}
    </div>
  )
}
