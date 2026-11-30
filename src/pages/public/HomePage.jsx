import { ArrowRight, Award, BriefcaseBusiness, GraduationCap, Search, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import OpportunityCard from '../../components/cards/OpportunityCard'
import { useApp } from '../../context/AppContext'
import { categories } from '../../data/mockOpportunities'

export default function HomePage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { opportunities } = useApp()
  const active = opportunities.filter((item) => item.status === 'Published')
  const submitSearch = (event) => {
    event.preventDefault()
    navigate(`/opportunities${query ? `?q=${encodeURIComponent(query)}` : ''}`)
  }
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute right-[-10%] top-[-30%] size-[420px] rounded-full border-[90px] border-electric/10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-sky-100"><Sparkles size={14} className="text-growth" /> Opportunities for technology talent</div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Find the opportunity that moves <span className="text-electric">you forward.</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">Discover internships, SIWES placements, graduate programmes, and entry-level technology roles in one place.</p>
            <form onSubmit={submitSearch} className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 sm:flex-row">
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3"><Search size={20} className="shrink-0 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full py-3 text-navy outline-none placeholder:text-slate-400" placeholder="Search roles, skills, or organisations" /></div>
              <button className="rounded-xl bg-electric px-6 py-3 font-bold text-navy transition hover:bg-sky-300">Search opportunities</button>
            </form>
          </div>
          <div className="hidden rounded-[28px] border border-white/10 bg-white/5 p-5 lg:block">
            <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Live opportunities</p><p className="mt-1 text-2xl font-black">{active.length}</p></div><div className="grid size-11 place-items-center rounded-full bg-growth/15 text-growth"><BriefcaseBusiness /></div></div>
            <div className="space-y-3">{active.slice(0, 3).map((item) => <div key={item.id} className="rounded-xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-electric">{item.category}</p><p className="mt-1 font-bold">{item.title}</p><p className="mt-2 text-xs text-slate-400">{item.organisation} · {item.location}</p></div>)}</div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-growth">Explore by category</p><h2 className="mt-2 text-3xl font-black text-navy">Find the right path</h2></div><Link to="/opportunities" className="hidden items-center gap-2 text-sm font-bold text-navy sm:flex">View all <ArrowRight size={16} /></Link></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{categories.map((category, index) => { const Icon = [GraduationCap, BriefcaseBusiness, BriefcaseBusiness, Users, Award][index] || BriefcaseBusiness; return <Link key={category} to={`/opportunities?category=${encodeURIComponent(category)}`} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-electric hover:shadow-md"><div className="grid size-11 place-items-center rounded-xl bg-cloud text-navy"><Icon size={21} /></div><h3 className="mt-4 font-bold text-navy">{category}</h3><p className="mt-1 text-sm text-slate-500">{active.filter((item) => item.category === category).length} opportunities</p></Link> })}</div>
      </section>
      <section className="bg-white"><div className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="mb-8 flex items-end justify-between"><div><p className="text-sm font-bold text-growth">Recently published</p><h2 className="mt-2 text-3xl font-black text-navy">Latest opportunities</h2></div><Link to="/opportunities" className="hidden items-center gap-2 text-sm font-bold text-navy sm:flex">Browse all <ArrowRight size={16} /></Link></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{active.slice(0, 6).map((item) => <OpportunityCard key={item.id} opportunity={item} />)}</div></div></section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="grid overflow-hidden rounded-[28px] bg-navy lg:grid-cols-2"><div className="p-8 text-white sm:p-12"><GraduationCap className="text-electric" /><h2 className="mt-6 text-3xl font-black">One account, every opportunity</h2><p className="mt-4 leading-7 text-slate-300">Create your profile, save opportunities, and submit opportunities for review from one account.</p><Link to="/register" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 font-bold text-navy">Create account <ArrowRight size={17} /></Link></div><div className="border-t border-white/10 p-8 sm:p-12 lg:border-l lg:border-t-0"><BriefcaseBusiness className="text-growth" /><h2 className="mt-6 text-3xl font-black text-white">Your workspace</h2><p className="mt-4 leading-7 text-slate-300">Manage your profile, organisation, saved opportunities, and submissions in one dashboard.</p><Link to="/login" className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-bold text-white">Sign in <ArrowRight size={17} /></Link></div></div></section>
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8"><div className="grid gap-5 sm:grid-cols-3"><div className="rounded-2xl border border-slate-200 bg-white p-6"><ShieldCheck className="text-growth" /><h3 className="mt-4 font-bold text-navy">Trustworthy details</h3><p className="mt-2 text-sm leading-6 text-slate-600">Clear eligibility, deadlines, sources, and application routes.</p></div><div className="rounded-2xl border border-slate-200 bg-white p-6"><Search className="text-electric" /><h3 className="mt-4 font-bold text-navy">Technology-focused</h3><p className="mt-2 text-sm leading-6 text-slate-600">Relevant opportunities across software, data, cyber, AI, and IT.</p></div><div className="rounded-2xl border border-slate-200 bg-white p-6"><Users className="text-growth" /><h3 className="mt-4 font-bold text-navy">Built for emerging talent</h3><p className="mt-2 text-sm leading-6 text-slate-600">From SIWES and internships to graduate programmes and entry roles.</p></div></div></section>
    </>
  )
}
