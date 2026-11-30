import { Mail, MapPin, ShieldCheck } from 'lucide-react'

export function AboutPage() {
  return <InfoShell title="About Nexora" eyebrow="Our mission"><p>Nexora makes it easier for technology students and emerging professionals in Nigeria to discover academic, professional, and career-development opportunities.</p><p>We focus on useful details, clear eligibility, visible deadlines, and practical application routes.</p></InfoShell>
}
export function ContactPage() {
  return <InfoShell title="Contact us" eyebrow="Get in touch"><p>For listing corrections, partnership enquiries, or platform support, contact the Nexora team.</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-xl border border-slate-200 p-5"><Mail className="text-electric" /><p className="mt-3 font-bold">Email</p><p className="mt-1 text-sm text-slate-500">support@nexora.ng</p></div><div className="rounded-xl border border-slate-200 p-5"><MapPin className="text-growth" /><p className="mt-3 font-bold">Location</p><p className="mt-1 text-sm text-slate-500">Nigeria</p></div></div></InfoShell>
}
export function PrivacyPage() {
  return <InfoShell title="Privacy Policy" eyebrow="Your data"><p>Personal contact details and uploaded CVs are private by default. Nexora should collect only information needed to operate accounts, opportunity features, and platform safety controls.</p><p>We will use privacy-conscious analytics and provide appropriate data access and deletion controls.</p></InfoShell>
}
export function TermsPage() {
  return <InfoShell title="Terms of Service" eyebrow="Platform terms"><p>Students, employers, and administrators must use Nexora lawfully and accurately. Opportunities may lead to external application destinations and Nexora does not process applications in the MVP.</p><p>Employer-submitted listings require Nexora moderation before publication.</p></InfoShell>
}
function InfoShell({ title, eyebrow, children }) {
  return <div className="mx-auto max-w-4xl px-5 py-16 lg:px-8"><div className="rounded-[28px] border border-slate-200 bg-white p-7 sm:p-10"><p className="flex items-center gap-2 text-sm font-bold text-growth"><ShieldCheck size={16} /> {eyebrow}</p><h1 className="mt-3 text-4xl font-black text-navy">{title}</h1><div className="mt-6 space-y-4 leading-7 text-slate-600">{children}</div></div></div>
}
