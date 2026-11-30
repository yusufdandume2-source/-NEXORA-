import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { employerApi } from '../../services/api'

export default function OrganisationProfile() {
  const { setToast } = useApp()
  const [organisation, setOrganisation] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    employerApi.getOrganisation()
      .then(({ organisation: value }) => setOrganisation(value))
      .catch((error) => setToast({ type: 'neutral', message: error.message }))
      .finally(() => setLoading(false))
  }, [setToast])
  const submit = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    try {
      const { organisation: saved } = await employerApi.updateOrganisation({
        name: form.get('name'), officialEmail: form.get('officialEmail'), website: form.get('website'),
        description: form.get('description'), location: form.get('location'), logoUrl: form.get('logoUrl'),
      })
      setOrganisation(saved)
      setToast({ type: 'success', message: 'Organisation profile saved' })
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }
  if (loading) return <div className="text-sm text-slate-500">Loading organisation…</div>
  return <div><h1 className="text-3xl font-black text-navy">Organisation profile</h1><p className="mt-2 text-sm text-slate-500">These details appear with your opportunity submissions.</p><form onSubmit={submit} className="mt-7 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6"><div className="grid gap-5 sm:grid-cols-2">
    <label className="text-sm font-bold text-navy">Organisation name *<input name="name" required defaultValue={organisation?.name || ''} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
    <label className="text-sm font-bold text-navy">Official email *<input name="officialEmail" type="email" required defaultValue={organisation?.officialEmail || ''} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
    <label className="text-sm font-bold text-navy">Website *<input name="website" type="url" required defaultValue={organisation?.website || ''} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
    <label className="text-sm font-bold text-navy">Location *<input name="location" required defaultValue={organisation?.location || ''} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
  </div><label className="mt-5 block text-sm font-bold text-navy">Organisation description *<textarea name="description" required rows="5" defaultValue={organisation?.description || ''} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label><label className="mt-5 block text-sm font-bold text-navy">Organisation logo URL<input name="logoUrl" type="url" defaultValue={organisation?.logoUrl || ''} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label><button className="mt-6 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">Save organisation</button></form></div>
}
