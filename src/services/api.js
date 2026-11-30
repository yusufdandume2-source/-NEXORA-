import { mockOpportunities } from '../data/mockOpportunities.js'
import { mockOrganisations } from '../data/mockOrganisations.js'
import { demoOrganisation, demoOrganisationOpportunities } from '../data/mockOrganisationWorkspace.js'
import { mockUsers } from '../data/mockUsers.js'

const clone = (value) => structuredClone(value)
const today = () => new Date().toISOString().slice(0, 10)

let nextId = 1
let currentAccount = null
let currentAdmin = null
let studentProfile = null
let organisationProfile = clone(demoOrganisation)
let savedIds = []
let reports = []
let audit = []

let opportunities = mockOpportunities.map((item) => ({
  ...clone(item),
  audience: item.audience || 'Students',
  publisherId: 'demo-admin',
  publisherName: 'Nexora Demo Admin',
}))

let submissions = demoOrganisationOpportunities.map((item) => ({
  ...clone(item),
  organisation: demoOrganisation.name,
  organisationId: 'org-demo',
  publishedAt: item.submittedAt,
  sourceType: 'Employer-submitted',
  audience: 'Students',
  noDeadline: Boolean(item.noDeadline),
}))

const sampleAccounts = mockUsers.map((user) => ({
  ...clone(user),
  role: 'user',
}))

function createAccount(payload, role = 'user') {
  const email = String(payload.email || 'demo@example.com').trim()
  const fallbackName = email.split('@')[0].replace(/[._-]+/g, ' ')
  const name = String(payload.name || fallbackName)
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
  currentAccount = {
    id: `demo-account-${nextId++}`,
    name,
    email,
    role,
    accountStatus: 'Active',
  }
  studentProfile = {
    name,
    email,
    phone: '',
    portfolioUrl: '',
    institution: '',
    discipline: '',
    academicLevel: '',
    graduationYear: '',
    skills: '',
    interests: '',
    githubUrl: '',
    linkedinUrl: '',
    profileCompletion: 0,
  }
  currentAdmin = null
  return clone(currentAccount)
}

function requireOpportunity(id) {
  const opportunity = opportunities.find((item) => item.id === id)
  if (!opportunity) throw new Error('Opportunity not found.')
  return opportunity
}

function addAudit(action, targetType, targetId) {
  audit.unshift({
    id: `demo-audit-${nextId++}`,
    action,
    actor_type: 'administrator',
    actor_id: currentAdmin?.id || 'demo-admin',
    target_type: targetType,
    target_id: targetId,
    created_at: new Date().toISOString(),
  })
}

function makeOpportunity(payload, { status = 'Published', sourceType = 'Nexora Demo' } = {}) {
  const opportunity = {
    ...clone(payload),
    id: `demo-opportunity-${nextId++}`,
    status: payload.status || status,
    audience: payload.audience || 'Students',
    publishedAt: today(),
    sourceType,
    publisherId: currentAdmin?.id || 'demo-admin',
    publisherName: currentAdmin?.name || 'Nexora Demo Admin',
  }
  opportunities.unshift(opportunity)
  return opportunity
}

function getDemoAccounts() {
  return currentAccount
    ? [...sampleAccounts, { ...currentAccount }]
    : sampleAccounts
}

export const opportunityApi = {
  list: async (filters = {}) => clone(opportunities.filter((item) => (
    (!filters.status || item.status === filters.status)
    && (!filters.category || item.category === filters.category)
    && (!filters.audience || item.audience === filters.audience || item.audience === 'Both')
    && (!filters.location || (item.location || '').toLowerCase().includes(String(filters.location).toLowerCase()))
    && (!filters.q || `${item.title} ${item.organisation} ${item.category} ${(item.skills || []).join(' ')}`
      .toLowerCase().includes(String(filters.q).toLowerCase()))
  ))),
  get: async (id) => ({ opportunity: clone(requireOpportunity(id)) }),
  applyUrl: (id) => opportunities.find((item) => item.id === id)?.applicationUrl || '#',
  save: async (id) => {
    requireOpportunity(id)
    if (!savedIds.includes(id)) savedIds.push(id)
  },
  unsave: async (id) => {
    savedIds = savedIds.filter((savedId) => savedId !== id)
  },
  report: async (id, reason) => {
    const opportunity = requireOpportunity(id)
    const report = {
      id: `demo-report-${nextId++}`,
      opportunity_id: id,
      opportunity_title: opportunity.title,
      reason,
      status: 'Open',
    }
    reports.unshift(report)
    return { report: clone(report) }
  },
}

export const accountApi = {
  registerGeneral: async (payload) => ({ account: createAccount(payload, 'user') }),
  loginGeneral: async (payload) => ({ account: createAccount(payload, 'user') }),
  register: async (role, payload) => ({ account: createAccount(payload, role) }),
  login: async (role, payload) => ({ account: createAccount(payload, role) }),
  me: async () => ({ account: clone(currentAccount) }),
  logout: async () => {
    currentAccount = null
    studentProfile = null
  },
}

export const adminApi = {
  register: async (payload) => {
    currentAccount = null
    currentAdmin = {
      id: 'demo-admin',
      name: payload.name || 'Demo Administrator',
      email: payload.email || 'admin@example.com',
    }
    return { admin: clone(currentAdmin) }
  },
  login: async (payload) => adminApi.register(payload),
  me: async () => ({ admin: clone(currentAdmin) }),
  logout: async () => { currentAdmin = null },
  listOpportunities: async () => clone(opportunities),
  createOpportunity: async (payload) => {
    const opportunity = makeOpportunity(payload)
    addAudit('Created opportunity', 'opportunity', opportunity.id)
    return { opportunity: clone(opportunity) }
  },
  updateOpportunity: async (id, updates) => {
    const current = requireOpportunity(id)
    const updated = { ...current, ...clone(updates) }
    opportunities = opportunities.map((item) => item.id === id ? updated : item)
    addAudit('Updated opportunity', 'opportunity', id)
    return { opportunity: clone(updated) }
  },
  removeOpportunity: async (id) => {
    requireOpportunity(id)
    opportunities = opportunities.filter((item) => item.id !== id)
    addAudit('Removed opportunity', 'opportunity', id)
  },
  stats: async () => ({
    users: getDemoAccounts().length,
    organisations: mockOrganisations.length,
    opportunities: opportunities.length,
    published: opportunities.filter((item) => item.status === 'Published').length,
    pending: opportunities.filter((item) => item.status === 'Pending').length,
    expired: opportunities.filter((item) => item.status === 'Expired').length,
  }),
  organisations: async () => clone(mockOrganisations.map((item) => ({
    ...item,
    email: item.officialEmail,
  }))),
  accounts: async () => clone(getDemoAccounts()),
  reports: async () => clone(reports),
  audit: async () => clone(audit),
  moderateOpportunity: async (id, action, note = '') => {
    const status = action === 'approve'
      ? 'Published'
      : action === 'reject' ? 'Rejected' : 'Correction Requested'
    const current = requireOpportunity(id)
    const updated = {
      ...current,
      status,
      ...(action === 'request-correction' ? { feedback: note, correctionNote: note } : {}),
    }
    opportunities = opportunities.map((item) => item.id === id ? updated : item)
    addAudit(`Moderated opportunity: ${action}`, 'opportunity', id)
    return { opportunity: clone(updated) }
  },
  resolveReport: async (id) => {
    const report = reports.find((item) => item.id === id)
    if (!report) throw new Error('Report not found.')
    report.status = 'Resolved'
  },
}

export const profileApi = {
  getStudent: async () => ({
    profile: clone(studentProfile || {
      ...sampleAccounts[0],
      profileCompletion: 64,
      discipline: 'Computer Science',
      institution: 'University of Lagos',
      academicLevel: 'Undergraduate',
    }),
  }),
  updateStudent: async (updates) => {
    const current = studentProfile || {
      name: currentAccount?.name || sampleAccounts[0].name,
      email: currentAccount?.email || sampleAccounts[0].email,
    }
    const values = { ...current, ...clone(updates) }
    const profileFields = [
      values.phone, values.portfolioUrl, values.institution, values.discipline,
      values.academicLevel, values.graduationYear, values.skills, values.interests,
      values.githubUrl, values.linkedinUrl,
    ]
    studentProfile = {
      ...values,
      profileCompletion: Math.round(profileFields.filter(Boolean).length / profileFields.length * 100),
    }
    return { profile: clone(studentProfile) }
  },
  savedOpportunities: async () => clone(opportunities.filter((item) => savedIds.includes(item.id))),
}

export const employerApi = {
  submitOrganisation: async (payload) => employerApi.updateOrganisation(payload),
  getOrganisation: async () => ({ organisation: clone(organisationProfile) }),
  updateOrganisation: async (updates) => {
    organisationProfile = { ...organisationProfile, ...clone(updates) }
    return { organisation: clone(organisationProfile) }
  },
  listOpportunities: async () => clone(submissions),
  submitOpportunity: async (payload) => {
    const submission = {
      ...clone(payload),
      id: `demo-submission-${nextId++}`,
      organisation: organisationProfile.name,
      organisationId: 'org-demo',
      status: 'Pending',
      submittedAt: today(),
      publishedAt: today(),
      sourceType: 'Employer-submitted',
    }
    submissions.unshift(submission)
    return { opportunity: clone(submission) }
  },
  updateOpportunity: async (id, updates) => {
    const current = submissions.find((item) => item.id === id)
    if (!current) throw new Error('Submission not found.')
    const updated = { ...current, ...clone(updates), status: 'Pending' }
    submissions = submissions.map((item) => item.id === id ? updated : item)
    return { opportunity: clone(updated) }
  },
  removeOpportunity: async (id) => {
    if (!submissions.some((item) => item.id === id)) throw new Error('Submission not found.')
    submissions = submissions.filter((item) => item.id !== id)
  },
}
