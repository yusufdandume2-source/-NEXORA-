export const demoOrganisation = {
  name: 'TechNova Solutions',
  officialEmail: 'talent@technova.ng',
  website: 'https://technova.ng',
  description: 'TechNova Solutions builds digital products and supports the next generation of technology professionals through practical training and mentorship.',
  location: 'Yaba, Lagos, Nigeria',
  category: 'Technology',
  logo: '',
  verificationStatus: 'Pending Verification',
  verificationSubmittedAt: '2026-11-20',
  verificationFeedback: '',
}

export const demoOrganisationOpportunities = [
  {
    id: 'org-demo-1',
    title: 'Software Engineering Intern',
    category: 'Internship',
    submittedAt: '2026-11-24',
    publishedAt: '2026-11-26',
    deadline: '2026-12-20',
    status: 'Published',
    location: 'Lagos, Nigeria',
    workMode: 'Hybrid',
    views: 1240,
    clicks: 86,
    applicationUrl: 'https://technova.ng/careers',
  },
  {
    id: 'org-demo-2',
    title: 'Frontend Developer Intern',
    category: 'Internship',
    submittedAt: '2026-11-25',
    deadline: '2026-12-15',
    status: 'Pending',
    location: 'Lagos, Nigeria',
    workMode: 'Remote',
    views: 0,
    clicks: 0,
    applicationUrl: 'https://technova.ng/careers',
  },
  {
    id: 'org-demo-3',
    title: 'Graduate Trainee Programme',
    category: 'Graduate Programme',
    submittedAt: '2026-11-26',
    deadline: '2026-12-30',
    status: 'Rejected',
    rejectionDate: '2026-11-27',
    feedback: 'Please include clear eligibility requirements and an official application destination.',
    location: 'Lagos, Nigeria',
    workMode: 'On-site',
    views: 0,
    clicks: 0,
    applicationUrl: 'https://technova.ng/careers',
  },
  {
    id: 'org-demo-4',
    title: 'Product Design Associate',
    category: 'Entry-level Job',
    submittedAt: '2026-11-18',
    deadline: '2026-12-18',
    status: 'Correction Requested',
    feedback: 'Please clarify the application deadline and required experience.',
    location: 'Lagos, Nigeria',
    workMode: 'Hybrid',
    views: 0,
    clicks: 0,
    applicationUrl: 'https://technova.ng/careers',
  },
]

export const demoOrganisationActivity = [
  { id: 'activity-1', activity: 'Software Engineering Intern was published', date: '2026-11-26', time: '10:24', related: 'Software Engineering Intern', status: 'Published' },
  { id: 'activity-2', activity: 'Graduate Trainee Programme received administrator feedback', date: '2026-11-27', time: '15:40', related: 'Graduate Trainee Programme', status: 'Rejected' },
  { id: 'activity-3', activity: 'Frontend Developer Intern was submitted for review', date: '2026-11-25', time: '09:12', related: 'Frontend Developer Intern', status: 'Pending' },
  { id: 'activity-4', activity: 'Organisation verification was submitted', date: '2026-11-20', time: '11:05', related: 'Organisation profile', status: 'Pending Verification' },
  { id: 'activity-5', activity: 'Organisation profile was updated', date: '2026-11-18', time: '13:32', related: 'Organisation profile', status: 'Updated' },
]

export const demoOrganisationNotifications = [
  { id: 'notification-1', message: 'Your organisation profile is awaiting verification.', date: '2026-11-20', read: false },
  { id: 'notification-2', message: 'Software Engineering Intern has been approved and published.', date: '2026-11-26', read: false },
  { id: 'notification-3', message: 'Administrator feedback is available for Graduate Trainee Programme.', date: '2026-11-27', read: true },
]

export const demoOpportunityTrend = [
  { label: 'Jun', submitted: 2, published: 1 },
  { label: 'Jul', submitted: 3, published: 2 },
  { label: 'Aug', submitted: 2, published: 2 },
  { label: 'Sep', submitted: 4, published: 3 },
  { label: 'Oct', submitted: 3, published: 2 },
  { label: 'Nov', submitted: 5, published: 3 },
]
