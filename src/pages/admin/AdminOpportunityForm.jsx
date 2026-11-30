import { ArrowLeft, Save } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { categories } from '../../data/mockOpportunities'

export default function AdminOpportunityForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { opportunities, opportunitiesLoading, adminUser, addOpportunity, updateOpportunity, setToast } = useApp()
  const opportunity = opportunities.find((item) => item.id === id)
  const canManage = !id || opportunity?.publisherId === adminUser?.id || opportunity?.sourceType === 'Employer-submitted'
  const [noDeadlineOverride, setNoDeadlineOverride] = useState(null)
  const initialNoDeadline = Boolean(id && opportunity && (!opportunity.deadline || opportunity.noDeadline))
  const noDeadline = noDeadlineOverride && noDeadlineOverride.id === id && noDeadlineOverride.opportunity === opportunity
    ? noDeadlineOverride.value
    : initialNoDeadline

  useEffect(() => {
    if (!opportunitiesLoading && id && !opportunity) {
      setToast({ type: 'neutral', message: 'Opportunity not found' })
      navigate('/admin/opportunities', { replace: true })
    }
  }, [id, opportunity, opportunitiesLoading, navigate, setToast])

  const submit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const values = {
      title: formData.get('title').trim(),
      organisation: formData.get('organisation').trim(),
      category: formData.get('category'),
      audience: formData.get('audience'),
      description: formData.get('description').trim(),
      eligibility: formData.get('eligibility').trim(),
      skills: formData.get('skills').split(',').map((skill) => skill.trim()).filter(Boolean),
      location: formData.get('location').trim(),
      workMode: formData.get('workMode'),
      deadline: noDeadline ? '' : formData.get('deadline'),
      noDeadline,
      sourceUrl: formData.get('sourceUrl').trim(),
      applicationUrl: formData.get('applicationUrl').trim(),
      applicationInstructions: formData.get('applicationInstructions').trim(),
      featured: Boolean(opportunity?.featured),
      status: opportunity?.status || 'Published',
    }

    try {
      if (id) {
        await updateOpportunity(id, values)
        setToast({ type: 'success', message: 'Opportunity updated' })
      } else {
        await addOpportunity(values)
        setToast({ type: 'success', message: 'Demo opportunity published; changes reset when you refresh.' })
      }
      navigate('/admin/opportunities')
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }

  if (opportunitiesLoading || (id && !opportunity)) return null
  if (!canManage) return (
    <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-8">
      <h1 className="text-2xl font-black text-navy">Publisher access only</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">This listing is shared with the admin workspace, but only {opportunity.publisherName} can edit or remove it.</p>
      <Link to="/admin/opportunities" className="mt-5 inline-flex rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white">Back to shared listings</Link>
    </div>
  )

  return (
    <div>
      <Link to="/admin/opportunities" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-navy">
        <ArrowLeft size={16} /> Back to opportunities
      </Link>
      <h1 className="mt-4 text-3xl font-black text-navy">{id ? 'Edit opportunity' : 'Add an opportunity'}</h1>
      <p className="mt-2 text-sm text-slate-500">Provide complete, accurate details. Admin-created opportunities are published immediately.</p>

      <form onSubmit={submit} className="mt-7 max-w-4xl space-y-7 rounded-2xl border border-slate-200 bg-white p-6">
        <section>
          <h2 className="mb-5 text-lg font-black text-navy">Opportunity information</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Opportunity title" name="title" required defaultValue={opportunity?.title} />
            <Field label="Organisation" name="organisation" required defaultValue={opportunity?.organisation} />
            <Select label="Category" name="category" options={categories} defaultValue={opportunity?.category} required />
            <Select label="Who is this opportunity for?" name="audience" options={['Students', 'Employers', 'Both']} defaultValue={opportunity?.audience || 'Students'} required />
            <Select label="Work arrangement" name="workMode" options={['On-site', 'Hybrid', 'Remote']} defaultValue={opportunity?.workMode} required />
            <Field label="Location" name="location" required defaultValue={opportunity?.location} />
            <Field label="Required skills (comma separated)" name="skills" defaultValue={opportunity?.skills?.join(', ')} />
          </div>
        </section>

        <section className="border-t border-slate-100 pt-6">
          <h2 className="mb-5 text-lg font-black text-navy">Requirements and description</h2>
          <TextArea label="Opportunity description" name="description" rows={5} required defaultValue={opportunity?.description} />
          <TextArea label="Eligibility requirements" name="eligibility" rows={4} required defaultValue={opportunity?.eligibility} />
        </section>

        <section className="border-t border-slate-100 pt-6">
          <h2 className="mb-5 text-lg font-black text-navy">Deadline and application</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Application deadline" name="deadline" type="date" required={!noDeadline} disabled={noDeadline} defaultValue={opportunity?.deadline} />
            <label className="flex items-center gap-2 self-end pb-3 text-sm font-bold text-navy">
              <input type="checkbox" checked={noDeadline} onChange={(event) => setNoDeadlineOverride({ id, opportunity, value: event.target.checked })} />
              This opportunity has no deadline
            </label>
            <Field label="Official source URL" name="sourceUrl" type="url" required defaultValue={opportunity?.sourceUrl} />
            <Field label="Application URL" name="applicationUrl" type="url" required defaultValue={opportunity?.applicationUrl} />
          </div>
          <TextArea label="Application instructions (optional)" name="applicationInstructions" rows={3} defaultValue={opportunity?.applicationInstructions} />
        </section>

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">
            <Save size={17} /> {id ? 'Save changes' : 'Publish opportunity'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({ label, name, type = 'text', required = false, disabled = false, defaultValue = '' }) {
  return (
    <label className="block text-sm font-bold text-navy">
      {label}{required && ' *'}
      <input name={name} type={type} required={required} disabled={disabled} defaultValue={defaultValue} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-electric disabled:bg-slate-100" />
    </label>
  )
}

function Select({ label, name, options, defaultValue = '', required = false }) {
  return (
    <label className="block text-sm font-bold text-navy">
      {label}{required && ' *'}
      <select name={name} required={required} defaultValue={defaultValue} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-electric">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

function TextArea({ label, name, rows, required = false, defaultValue = '' }) {
  return (
    <label className="mt-5 block text-sm font-bold text-navy first:mt-0">
      {label}{required && ' *'}
      <textarea name={name} rows={rows} required={required} defaultValue={defaultValue} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-electric" />
    </label>
  )
}
