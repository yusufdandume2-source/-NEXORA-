import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { employerApi } from '../../services/api'
import { categories } from '../../data/mockOpportunities'

export default function OpportunitySubmission() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { setToast } = useApp()
  const [organisation, setOrganisation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [noDeadline, setNoDeadline] = useState(false)
  const [existing, setExisting] = useState(null)

  useEffect(() => {
    Promise.all([employerApi.getOrganisation(), id ? employerApi.listOpportunities() : Promise.resolve([])])
      .then(([organisationResult, submissions]) => {
        setOrganisation(organisationResult.organisation)
        if (id) {
          const value = submissions.find((item) => item.id === id)
          if (!value) throw new Error('Submission not found.')
          setExisting(value)
          setNoDeadline(Boolean(value.noDeadline))
        }
      })
      .catch((error) => setToast({ type: 'neutral', message: error.message }))
      .finally(() => setLoading(false))
  }, [id, setToast])

  const submit = async (event) => {
    event.preventDefault()
    if (!organisation) {
      setToast({ type: 'neutral', message: 'Create your organisation profile first.' })
      navigate('/employer/organisation')
      return
    }
    const form = new FormData(event.currentTarget)
    const payload = {
      title: form.get('title'),
      organisation: organisation.name,
      category: form.get('category'),
      audience: form.get('audience'),
      description: form.get('description'),
      eligibility: form.get('eligibility'),
      skills: String(form.get('skills')).split(',').map((skill) => skill.trim()).filter(Boolean),
      location: form.get('location'),
      workMode: form.get('workMode'),
      deadline: noDeadline ? '' : form.get('deadline'),
      noDeadline,
      sourceUrl: form.get('sourceUrl'),
      applicationUrl: form.get('applicationUrl'),
      applicationInstructions: form.get('applicationInstructions'),
      status: 'Pending',
    }
    setSubmitting(true)
    try {
      if (id) {
        await employerApi.updateOpportunity(id, payload)
        setToast({ type: 'success', message: 'Correction submitted for administrator review' })
      } else {
        await employerApi.submitOpportunity(payload)
        setToast({ type: 'success', message: 'Opportunity submitted for administrator review' })
      }
      navigate('/employer/submissions')
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="text-sm text-slate-500">Loading organisation…</div>
  return (
    <div>
      <h1 className="text-3xl font-black text-navy">Submit an opportunity</h1>
      <p className="mt-2 text-sm text-slate-500">The opportunity will remain Pending until an administrator reviews it.</p>
      {!organisation && <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">Create an organisation profile before submitting.</div>}
      <form onSubmit={submit} className="mt-7 max-w-4xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Opportunity title" name="title" required defaultValue={existing?.title} />
          <label className="text-sm font-bold text-navy">Organisation<input value={organisation?.name || ''} readOnly className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3" /></label>
          <label className="text-sm font-bold text-navy">Category<select name="category" required defaultValue={existing?.category} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3">{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-bold text-navy">Target audience<select name="audience" required defaultValue={existing?.audience || 'Employers'} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"><option>Students</option><option>Employers</option><option>Both</option></select></label>
          <label className="text-sm font-bold text-navy">Work arrangement<select name="workMode" required defaultValue={existing?.workMode} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"><option>On-site</option><option>Hybrid</option><option>Remote</option></select></label>
          <Field label="Location" name="location" required defaultValue={existing?.location} />
        </div>
        <TextArea label="Description" name="description" required defaultValue={existing?.description} />
        <TextArea label="Eligibility requirements" name="eligibility" required defaultValue={existing?.eligibility} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Required skills (comma separated)" name="skills" required defaultValue={existing?.skills?.join(', ')} />
          <Field label="Application deadline" name="deadline" type="date" required={!noDeadline} disabled={noDeadline} defaultValue={existing?.deadline} />
          <label className="flex items-center gap-2 text-sm font-bold text-navy"><input type="checkbox" checked={noDeadline} onChange={(event) => setNoDeadline(event.target.checked)} /> No deadline</label>
          <Field label="Official source URL" name="sourceUrl" type="url" required defaultValue={existing?.sourceUrl} />
          <Field label="Application URL" name="applicationUrl" type="url" required defaultValue={existing?.applicationUrl} />
        </div>
        <TextArea label="Application instructions" name="applicationInstructions" defaultValue={existing?.applicationInstructions} />
        <button disabled={submitting || !organisation} className="rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{submitting ? 'Submitting…' : 'Submit for review'}</button>
      </form>
    </div>
  )
}

function Field({ label, name, type = 'text', required = false, disabled = false, defaultValue = '' }) {
  return <label className="text-sm font-bold text-navy">{label}{required ? ' *' : ''}<input name={name} type={type} required={required} disabled={disabled} defaultValue={defaultValue} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal disabled:bg-slate-100" /></label>
}

function TextArea({ label, name, required = false, defaultValue = '' }) {
  return <label className="block text-sm font-bold text-navy">{label}{required ? ' *' : ''}<textarea name={name} required={required} rows="5" defaultValue={defaultValue} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" /></label>
}
