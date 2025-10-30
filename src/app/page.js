import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.45),transparent_55%)]" />
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-between px-6 py-16">
        <header className="flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight text-slate-200">
            RallyUp Club
          </span>
          <nav className="flex gap-4 text-sm">
            <Link
              className="rounded-full border border-slate-700 px-4 py-2 font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
              href="/sign-in"
            >
              Sign in
            </Link>
            <Link
              className="rounded-full bg-blue-500 px-4 py-2 font-semibold text-white transition hover:bg-blue-400"
              href="/sign-up"
            >
              Join now
            </Link>
          </nav>
        </header>

        <section className="grid gap-12 lg:grid-cols-[2fr,1fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="inline-flex items-center rounded-full border border-blue-400/40 bg-blue-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                Premier tennis scheduling
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
                Manage courts, members, and matches in one delightful dashboard.
              </h1>
              <p className="max-w-xl text-base text-slate-300 sm:text-lg">
                RallyUp keeps your tennis club running smoothly with effortless sign-ups, smart availability tools, and member-first experiences.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="rounded-full bg-blue-500 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-400"
              >
                Create your account
              </Link>
              <Link
                href="/dashboard"
                className="rounded-full border border-slate-700 px-6 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Explore the dashboard
              </Link>
            </div>

            <ul className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
              <li className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-5">
                <p className="font-semibold text-slate-100">Smart availability</p>
                <p className="mt-1 text-sm text-slate-400">Automated scheduling keeps courts booked efficiently without overlaps.</p>
              </li>
              <li className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-5">
                <p className="font-semibold text-slate-100">Member insights</p>
                <p className="mt-1 text-sm text-slate-400">Keep tabs on attendance trends, skill levels, and upcoming events at a glance.</p>
              </li>
            </ul>
          </div>

          <aside className="rounded-3xl border border-slate-800/60 bg-slate-900/70 p-8 shadow-2xl">
            <h2 className="text-lg font-semibold text-slate-100">What&#39;s new</h2>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li className="rounded-2xl border border-slate-800/60 bg-slate-900/90 px-4 py-4">
                <p className="font-medium text-slate-100">Instant availability sync</p>
                <p className="mt-1 text-slate-400">Courts update in real time across staff, members, and coaches.</p>
              </li>
              <li className="rounded-2xl border border-slate-800/60 bg-slate-900/90 px-4 py-4">
                <p className="font-medium text-slate-100">Member spotlight</p>
                <p className="mt-1 text-slate-400">Celebrate growth with automated highlights sent weekly.</p>
              </li>
              <li className="rounded-2xl border border-slate-800/60 bg-slate-900/90 px-4 py-4">
                <p className="font-medium text-slate-100">Coach analytics</p>
                <p className="mt-1 text-slate-400">Analyze coaching sessions and improve training plans instantly.</p>
              </li>
            </ul>
          </aside>
        </section>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500">
          <p>Crafted for ambitious clubs. Make every match memorable.</p>
          <div className="flex gap-4">
            <Link href="/sign-in" className="hover:text-slate-300">
              Member login
            </Link>
            <Link href="/sign-up" className="hover:text-slate-300">
              Become a member
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
