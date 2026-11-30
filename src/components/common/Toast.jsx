import { CheckCircle2, Info } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-navy shadow-xl" role="status">
      {toast.type === 'success' ? <CheckCircle2 size={18} className="text-growth" /> : <Info size={18} className="text-electric" />}
      {toast.message}
    </div>
  )
}
