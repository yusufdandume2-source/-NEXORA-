import { Compass } from 'lucide-react'

export default function FoundationStatus() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <section className="max-w-xl">
        <div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-[#28B8E9]/10 text-[#28B8E9]">
          <Compass aria-hidden="true" size={28} />
        </div>
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#19B88A]">
          Nexora frontend foundation
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#101E35] sm:text-5xl">
          Your future starts with an opportunity.
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Project tooling, routing, Tailwind, and the modular source structure are ready for implementation.
        </p>
      </section>
    </main>
  )
}
