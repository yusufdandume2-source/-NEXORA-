import { Navigate, Route, Routes } from 'react-router-dom'
import { Bookmark, BriefcaseBusiness, Building2, FileCheck2, LayoutDashboard, Settings, ShieldAlert, Send, UserRound } from 'lucide-react'
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import OrganisationLayout from './layouts/OrganisationLayout'
import HomePage from './pages/public/HomePage'
import OpportunitiesPage from './pages/public/OpportunitiesPage'
import OpportunityDetailsPage from './pages/public/OpportunityDetailsPage'
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './pages/public/InfoPages'
import AuthPage from './pages/auth/AuthPage'
import UserDashboard from './pages/UserDashboard'
import StudentProfile from './pages/student/StudentProfile'
import SavedOpportunities from './pages/student/SavedOpportunities'
import OrganisationProfile from './pages/employer/OrganisationProfile'
import OpportunitySubmission from './pages/employer/OpportunitySubmission'
import SubmissionManagement from './pages/employer/SubmissionManagement'
import {
  ActivityHistory, OpportunityAnalytics, OrganisationDashboard, OrganisationNotifications,
  OrganisationOpportunityList, OrganisationProfile as OrganisationWorkspaceProfile, OrganisationSecurity,
  SubmitOpportunity as SubmitOrganisationOpportunity, VerificationStatus,
} from './pages/organisation/OrganisationPages'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminOpportunityForm from './pages/admin/AdminOpportunityForm'
import { AdminSimplePage, AuditLogPage, CategoriesPage, EmployerModeration, OpportunityModeration, ReportsPage, SettingsPage } from './pages/admin/AdminManagement'

const userLinks = [
  { group:'Overview', path:'/dashboard', label:'Dashboard', icon:LayoutDashboard },
  { group:'Organisation workspace', path:'/organisation', label:'Organisation dashboard', icon:Building2 },
  { group:'Opportunities', path:'/opportunities', label:'Explore opportunities', icon:BriefcaseBusiness },
  { group:'Opportunities', path:'/student/saved', label:'Saved opportunities', icon:Bookmark },
  { group:'My account', path:'/student/profile', label:'My profile', icon:UserRound },
  { group:'Opportunity management', path:'/organisation/profile', label:'Organisation profile', icon:Building2 },
  { group:'Opportunity management', path:'/organisation/opportunities', label:'All opportunities', icon:BriefcaseBusiness },
  { group:'Opportunity management', path:'/organisation/opportunities/new', label:'Submit opportunity', icon:Send },
]
const adminLinks = [
  { path:'/admin/dashboard', label:'Dashboard', icon:LayoutDashboard },
  { path:'/admin/opportunities', label:'Manage opportunities', icon:BriefcaseBusiness },
  { path:'/admin/opportunities/new', label:'Add opportunity', icon:Send },
  { path:'/admin/pending', label:'Pending submissions', icon:FileCheck2 },
  { path:'/admin/reports', label:'Reports', icon:ShieldAlert },
  { path:'/admin/settings', label:'Settings', icon:Settings },
]

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/opportunities/:id" element={<OpportunityDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/login" element={<AuthPage role="user" mode="login" />} />
        <Route path="/register" element={<AuthPage role="user" mode="register" />} />
        <Route path="/student/login" element={<Navigate to="/login" replace />} />
        <Route path="/student/register" element={<Navigate to="/register" replace />} />
        <Route path="/employer/login" element={<Navigate to="/login" replace />} />
        <Route path="/employer/register" element={<Navigate to="/register" replace />} />
        <Route path="/admin/login" element={<AuthPage role="administrator" mode="login" />} />
        <Route path="/admin/register" element={<AuthPage role="administrator" mode="register" />} />
        <Route path="/forgot-password" element={<AuthPage mode="forgot" />} />
        <Route path="/reset-password" element={<AuthPage mode="reset" />} />
      </Route>
      <Route element={<DashboardLayout role="User" title="User workspace" links={userLinks} />}>
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/student/dashboard" element={<Navigate to="/dashboard" replace />} />
        <Route path="/employer/dashboard" element={<Navigate to="/organisation" replace />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/saved" element={<SavedOpportunities />} />
        <Route path="/employer/organisation" element={<OrganisationProfile />} />
        <Route path="/employer/submissions" element={<SubmissionManagement />} />
        <Route path="/employer/submissions/new" element={<OpportunitySubmission />} />
        <Route path="/employer/submissions/:id/edit" element={<OpportunitySubmission />} />
      </Route>
      <Route element={<OrganisationLayout />}>
        <Route path="/organisation" element={<OrganisationDashboard />} />
        <Route path="/organisation/profile" element={<OrganisationWorkspaceProfile />} />
        <Route path="/organisation/verification" element={<VerificationStatus />} />
        <Route path="/organisation/opportunities" element={<OrganisationOpportunityList />} />
        <Route path="/organisation/opportunities/new" element={<SubmitOrganisationOpportunity />} />
        <Route path="/organisation/opportunities/:id/edit" element={<SubmitOrganisationOpportunity />} />
        <Route path="/organisation/published" element={<OrganisationOpportunityList mode="published" />} />
        <Route path="/organisation/pending" element={<OrganisationOpportunityList mode="pending" />} />
        <Route path="/organisation/rejected" element={<OrganisationOpportunityList mode="rejected" />} />
        <Route path="/organisation/analytics" element={<OpportunityAnalytics />} />
        <Route path="/organisation/activity" element={<ActivityHistory />} />
        <Route path="/organisation/notifications" element={<OrganisationNotifications />} />
        <Route path="/organisation/security" element={<OrganisationSecurity />} />
      </Route>
      <Route element={<DashboardLayout role="Administrator" title="Administration" links={adminLinks} />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<AdminSimplePage title="Manage students" type="students" />} />
        <Route path="/admin/employers" element={<EmployerModeration />} />
        <Route path="/admin/opportunities" element={<OpportunityModeration />} />
        <Route path="/admin/opportunities/new" element={<AdminOpportunityForm />} />
        <Route path="/admin/opportunities/:id/edit" element={<AdminOpportunityForm />} />
        <Route path="/admin/pending" element={<OpportunityModeration />} />
        <Route path="/admin/categories" element={<CategoriesPage />} />
        <Route path="/admin/reports" element={<ReportsPage />} />
        <Route path="/admin/audit" element={<AuditLogPage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
