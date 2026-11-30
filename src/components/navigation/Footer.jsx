import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-20 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link to="/opportunities" className="inline-flex items-center gap-2" aria-label="Nexora opportunity search"><span className="grid size-9 place-items-center rounded-xl bg-electric text-navy font-black">N</span><span className="text-xl font-black">NEXORA</span></Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">A focused destination for emerging technology talent to discover meaningful opportunities.</p>
        </div>
        <div>
          <h3 className="font-bold">Platform</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300"><Link to="/opportunities" className="hover:text-white">Opportunities</Link><Link to="/about" className="hover:text-white">About us</Link><Link to="/contact" className="hover:text-white">Contact</Link></div>
        </div>
        <div>
          <h3 className="font-bold">Legal</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300"><Link to="/privacy" className="hover:text-white">Privacy policy</Link><Link to="/terms" className="hover:text-white">Terms of service</Link></div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-400">© 2026 Nexora. Your future starts with an opportunity.</div>
    </footer>
  )
}
