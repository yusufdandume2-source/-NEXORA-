import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { adminApi } from '../../services/api'
import { categories as opportunityCategories } from '../../data/mockOpportunities'

export function EmployerModeration() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    adminApi.organisations()
      .then(setRows)
      .catch(() => setRows([]))
      .finally(() => setLoading(false))
  }, [])
  if (loading) return <div className="text-sm text-slate-500">Loading organisations…</div>
  return (
    <Management title="Employer moderation" columns={['Organisation', 'Official email', 'Status', 'Actions']}>
      {rows.map((row) => (
        <tr key={row.name}>
          <td className="p-4 font-bold text-navy">{row.name}</td>
          <td className="p-4 text-slate-500">{row.email}</td>
          <td className="p-4"><Badge status={row.status} /></td>
          <td className="p-4"><ActionButtons approve label="Approve" /></td>
        </tr>
      ))}
    </Management>
  )
}

export function OpportunityModeration() {
  const { opportunities, adminUser, updateOpportunity, removeOpportunity, refreshAdminOpportunities, setToast } = useApp()
  const pendingOnly = useLocation().pathname === '/admin/pending'
  const rows = opportunities.filter((item) => !pendingOnly || item.status === 'Pending')
  const update = async (id, changes, message) => {
    try {
      await updateOpportunity(id, changes)
      setToast({ type: 'success', message })
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }
  const moderate = async (item, action) => {
    let note = ''
    if (action === 'request-correction') {
      note = window.prompt('Describe the corrections required:')
      if (!note?.trim()) return
    }
    if (action === 'reject' && !window.confirm(`Reject "${item.title}"?`)) return
    if (action === 'approve' && !window.confirm(`Approve and publish "${item.title}"?`)) return
    try {
      const { opportunity } = await adminApi.moderateOpportunity(item.id, action, note)
      await refreshAdminOpportunities()
      setToast({ type: 'success', message: action === 'approve' ? 'Opportunity approved and published' : action === 'reject' ? 'Opportunity rejected' : 'Correction request sent' })
      return opportunity
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }
  const remove = async (item) => {
    if (!window.confirm(`Remove "${item.title}" from the shared workspace?`)) return
    try {
      await removeOpportunity(item.id)
      setToast({ type: 'success', message: 'Opportunity removed from the workspace' })
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }
  const refresh = async () => {
    try {
      await refreshAdminOpportunities()
      setToast({ type: 'success', message: 'Shared workspace refreshed' })
    } catch (error) {
      setToast({ type: 'neutral', message: error.message })
    }
  }
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-black text-navy">{pendingOnly ? 'Pending submissions' : 'Manage opportunities'}</h1>
          <p className="mt-2 text-sm text-slate-500">{rows.length} {pendingOnly ? 'awaiting review' : 'total listings'}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={refresh} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-navy">Refresh shared workspace</button>
          {!pendingOnly && <Link to="/admin/opportunities/new" className="rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white">Add opportunity</Link>}
        </div>
      </div>
      <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>{['Opportunity', 'Organisation', 'Category', 'Audience', 'Deadline', 'Status', 'Manage'].map((column) => <th key={column} className="p-4">{column}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
      {rows.map((row) => (
        <tr key={row.id}>
          <td className="p-4 font-bold text-navy">{row.title}{row.featured && <span className="ml-2 rounded-full bg-sky-50 px-2 py-1 text-[10px] font-black uppercase text-sky-700">Featured</span>}</td>
          <td className="p-4 text-slate-500">{row.organisation}</td>
          <td className="p-4 text-slate-500">{row.category}</td>
          <td className="p-4 text-slate-500">{row.audience === 'Both' ? 'Students & Employers' : row.audience}</td>
          <td className="p-4 text-slate-500">{row.noDeadline || !row.deadline ? 'No deadline' : row.deadline}</td>
          <td className="p-4"><Badge status={row.status} /></td>
          <td className="p-4">
            <div className="flex items-center gap-2">
                  {row.status === 'Pending' || row.status === 'Correction Requested' ? (
                    <>
                      {row.status === 'Pending' && <button type="button" onClick={() => moderate(row, 'approve')} className="rounded-lg bg-green-700 px-3 py-2 text-xs font-bold text-white">Approve</button>}
                      {row.status === 'Pending' && <button type="button" onClick={() => moderate(row, 'reject')} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700">Reject</button>}
                      <button type="button" onClick={() => moderate(row, 'request-correction')} className="rounded-lg border border-amber-200 px-3 py-2 text-xs font-bold text-amber-700">Request correction</button>
                    </>
                  ) : null}
                  {row.publisherId === adminUser?.id ? (
                    <>
                      <Link to={`/admin/opportunities/${row.id}/edit`} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-navy">Edit</Link>
                      <button type="button" onClick={() => update(row.id, { featured: !row.featured }, row.featured ? 'Opportunity unfeatured' : 'Opportunity featured')} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-navy">{row.featured ? 'Unfeature' : 'Feature'}</button>
                      <select aria-label={`Set status for ${row.title}`} value={row.status} onChange={(event) => update(row.id, { status: event.target.value }, 'Opportunity status updated')} className="rounded-lg border border-slate-200 px-2 py-2 text-xs font-bold text-navy">
                        {['Published', 'Pending', 'Expired', 'Unpublished', 'Rejected'].map((status) => <option key={status}>{status}</option>)}
                      </select>
                      <button type="button" onClick={() => remove(row)} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700">Remove</button>
                    </>
                  ) : row.sourceType === 'Employer-submitted' ? (
                    <>
                      <Link to={`/admin/opportunities/${row.id}/edit`} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-navy">Edit</Link>
                      <span className="text-xs font-semibold text-slate-500">Organisation submission</span>
                    </>
                  ) : (
                    <span className="text-xs font-semibold text-slate-500">Publisher: {row.publisherName}</span>
                  )}
            </div>
          </td>
        </tr>
      ))}
            {!rows.length && <tr><td colSpan="7" className="p-10 text-center text-slate-500">{pendingOnly ? 'No pending submissions right now.' : 'No opportunities yet. Add the first listing to get started.'}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function ReportsPage() {
  const [rows, setRows] = useState([])
  const { setToast } = useApp()
  useEffect(() => { adminApi.reports().then(setRows).catch(() => setRows([])) }, [])
  const resolve = async (id) => {
    try { await adminApi.resolveReport(id); setRows((current) => current.map((row) => row.id === id ? { ...row, status: 'Resolved' } : row)); setToast({ type:'success', message:'Report resolved' }) } catch (error) { setToast({ type:'neutral', message:error.message }) }
  }
  return (
    <Management title="Listing reports" columns={['Opportunity', 'Reason', 'Status', 'Actions']}>
      {rows.map((row) => (
        <tr key={row.id}>
          <td className="p-4 font-bold text-navy">{row.opportunity_title}</td>
          <td className="p-4 text-slate-500">{row.reason}</td>
          <td className="p-4"><Badge status={row.status} /></td>
          <td className="p-4">{row.status !== 'Resolved' ? <button type="button" onClick={() => resolve(row.id)} className="rounded-lg bg-navy px-3 py-2 text-xs font-bold text-white">Resolve</button> : <span className="text-xs text-slate-500">Resolved</span>}</td>
        </tr>
      ))}
    </Management>
  )
}

export function AuditLogPage() {
  const [rows, setRows] = useState([])
  useEffect(() => { adminApi.audit().then(setRows).catch(() => setRows([])) }, [])
  return (
    <Management title="Audit logs" columns={['Action', 'Administrator', 'Target', 'Timestamp']}>
      {rows.map((row) => (
        <tr key={row.id}>
          <td className="p-4 font-bold text-navy">{row.action}</td>
          <td className="p-4 text-slate-500">{row.actor_type} · {row.actor_id || '-'}</td>
          <td className="p-4 text-slate-500">{row.target_type} · {row.target_id || '-'}</td>
          <td className="p-4 text-slate-500">{row.created_at}</td>
        </tr>
      ))}
    </Management>
  )
}

export function AdminSimplePage({ title = 'Manage records' }) {
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    adminApi.accounts()
      .then((rows) => setAccounts(rows.filter((row) => row.role === 'user')))
      .catch(() => setAccounts([]))
      .finally(() => setLoading(false))
  }, [])
  if (loading) return <div className="text-sm text-slate-500">Loading accounts…</div>
  return (
    <Management title={title} columns={['Account', 'Email', 'Profile', 'Actions']}>
      {accounts.map((record) => (
        <tr key={record.id || record.name}>
          <td className="p-4 font-bold text-navy">{record.name}</td>
          <td className="p-4 text-slate-500">{record.email}</td>
          <td className="p-4 text-slate-500">Registered</td>
          <td className="p-4"><ActionButtons label="View" /></td>
        </tr>
      ))}
    </Management>
  )
}

export function CategoriesPage() {
  const [categories, setCategories] = useState(opportunityCategories)
  const [name, setName] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (name.trim()) setCategories((current) => [...current, name.trim()])
    setName('')
  }
  return (
    <div>
      <h1 className="text-3xl font-black text-navy">Categories</h1>
      <form onSubmit={submit} className="mt-7 flex max-w-xl gap-3">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Category name" required className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4" />
        <button className="rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">Add category</button>
      </form>
      <div className="mt-6 max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {categories.map((item) => (
          <div key={item} className="flex items-center justify-between border-b border-slate-100 p-4 last:border-0">
            <p className="font-bold text-navy">{item}</p>
            <button type="button" onClick={() => setCategories((current) => current.filter((category) => category !== item))} className="text-sm font-bold text-red-600">Remove</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SettingsPage() {
  const { setToast } = useApp()
  const submit = (event) => {
    event.preventDefault()
    setToast({ type: 'success', message: 'Settings saved' })
  }
  return (
    <div>
      <h1 className="text-3xl font-black text-navy">Settings</h1>
      <form onSubmit={submit} className="mt-7 max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <label className="flex items-center gap-3 text-sm font-bold text-navy"><input type="checkbox" defaultChecked /> Require administrator approval for published listings</label>
        <label className="flex items-center gap-3 text-sm font-bold text-navy"><input type="checkbox" defaultChecked /> Allow public browsing without an account</label>
        <label className="block text-sm font-bold text-navy">Support email<input type="email" defaultValue="support@nexora.ng" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
        <button className="rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white">Save settings</button>
      </form>
    </div>
  )
}

function Management({ title, columns, children }) {
  return (
    <div>
      <h1 className="text-3xl font-black text-navy">{title}</h1>
      <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>{columns.map((column) => <th key={column} className="p-4">{column}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">{children}</tbody>
        </table>
      </div>
    </div>
  )
}

function Badge({ status }) {
  const positive = ['Approved', 'Verified', 'Resolved', 'Published'].includes(status)
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${positive ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{status}</span>
}

function ActionButtons({ approve = false, label }) {
  const { setToast } = useApp()
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => setToast({ type: 'success', message: `${label} action completed` })} className="rounded-lg bg-navy px-3 py-2 text-xs font-bold text-white">{label}</button>
      {approve && <button type="button" onClick={() => setToast({ type: 'neutral', message: 'Correction request recorded' })} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600">Request correction</button>}
      {approve && <button type="button" onClick={() => setToast({ type: 'neutral', message: 'Submission rejected' })} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-600">Reject</button>}
    </div>
  )
}

