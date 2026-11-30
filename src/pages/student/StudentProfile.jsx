import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { profileApi } from '../../services/api'

export default function StudentProfile() {
  const { setToast } = useApp()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    profileApi.getStudent()
      .then(({ profile: value }) => setProfile(value))
      .catch((error) => setToast({ type: 'neutral', message: error.message }))
      .finally(() => setLoading(false))
  }, [setToast])
  const submit = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    try {
      const { profile: saved } = await profileApi.updateStudent({
        phone: form.get('phone'),
        portfolioUrl: form.get('portfolioUrl'),
        institution: form.get('institution'),
        discipline: form.get('discipline'),
        academicLevel: form.get('academicLevel'),
        graduationYear: form.get('graduationYear'),
        skills: form.get('skills'),
        interests: form.get('interests'),
        githubUrl: form.get('githubUrl'),
        linkedinUrl: form.get('linkedinUrl'),
      })
      setProfile(saved)
      setToast({ type: 'success', message: 'Student profile updated' })
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }
  if (loading) return <div className="text-sm text-slate-500">Loading profile…</div>
  return (
    <div>
      <h1 className="text-3xl font-black text-navy">My profile</h1>
      <p className="mt-2 text-sm text-slate-500">Update the information used for profile completion.</p>
      <form onSubmit={submit} className="mt-7 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5 rounded-xl bg-cloud p-4"><p className="text-sm font-bold text-navy">Profile completion: {profile?.profileCompletion || 0}%</p></div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" value={profile?.name || ''} disabled />
          <Field label="Email address" value={profile?.email || ''} disabled />
          <Field label="Phone number" name="phone" defaultValue={profile?.phone} />
          <Field label="Portfolio / website" name="portfolioUrl" type="url" defaultValue={profile?.portfolioUrl} />
          <Field label="Institution" name="institution" defaultValue={profile?.institution} />
          <Field label="Discipline" name="discipline" defaultValue={profile?.discipline} />
          <Field label="Academic level" name="academicLevel" defaultValue={profile?.academicLevel} />
          <Field label="Graduation year" name="graduationYear" defaultValue={profile?.graduationYear} />
          <Field label="Skills" name="skills" defaultValue={profile?.skills} />
          <Field label="Interests" name="interests" defaultValue={profile?.interests} />
          <Field label="GitHub profile" name="githubUrl" type="url" defaultValue={profile?.githubUrl} />
          <Field label="LinkedIn profile" name="linkedinUrl" type="url" defaultValue={profile?.linkedinUrl} />
        </div>
        <button className="mt-6 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">Save changes</button>
      </form>
    </div>
  )
}

function Field({ label, name, type = 'text', defaultValue = '', value, disabled = false }) {
  const inputValue = value === undefined ? { defaultValue: defaultValue ?? '' } : { value }
  return <label className="text-sm font-bold text-navy">{label}<input name={name} type={type} {...inputValue} disabled={disabled} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal disabled:bg-slate-100" /></label>
}
