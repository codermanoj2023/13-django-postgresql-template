"use client";

import { useMemo, useState } from "react";

const statRanges = {
  today: [
    { label: "Sessions", spotlight: "14 booked", delta: "+3", tone: "text-emerald-300" },
    { label: "Utilization", spotlight: "86%", delta: "-4%", tone: "text-amber-300" },
    { label: "New members", spotlight: "5 joined", delta: "+2", tone: "text-emerald-300" },
    { label: "Revenue", spotlight: "$2.4K", delta: "+12%", tone: "text-emerald-300" },
  ],
  week: [
    { label: "Sessions", spotlight: "92 booked", delta: "+18", tone: "text-emerald-300" },
    { label: "Utilization", spotlight: "81%", delta: "+6%", tone: "text-emerald-300" },
    { label: "New members", spotlight: "23 joined", delta: "+9", tone: "text-emerald-300" },
    { label: "Revenue", spotlight: "$16.8K", delta: "+22%", tone: "text-emerald-300" },
  ],
  month: [
    { label: "Sessions", spotlight: "384 booked", delta: "+12", tone: "text-emerald-300" },
    { label: "Utilization", spotlight: "78%", delta: "+3%", tone: "text-emerald-300" },
    { label: "New members", spotlight: "64 joined", delta: "+14", tone: "text-emerald-300" },
    { label: "Revenue", spotlight: "$68.4K", delta: "+17%", tone: "text-emerald-300" },
  ],
};

const schedule = [
  { time: "07:00", title: "Singles Training", court: "Court 1", coach: "Mira S.", status: "In progress" },
  { time: "09:00", title: "Junior Clinic", court: "Court 3", coach: "Jamal R.", status: "Arriving" },
  { time: "11:30", title: "Doubles Strategy", court: "Court 2", coach: "Kai L.", status: "Confirmed" },
  { time: "14:00", title: "Open Play", court: "Court 5", coach: "Staff rotation", status: "Waitlist" },
  { time: "17:30", title: "League Match", court: "Center", coach: "Ref: W. Chen", status: "Sold out" },
];

const waitlist = [
  { name: "Serena G.", skill: "4.0", requested: "17:30 League", position: 1 },
  { name: "Luca P.", skill: "3.5", requested: "14:00 Open", position: 2 },
  { name: "Elena V.", skill: "4.5", requested: "19:00 Drill", position: 3 },
];

const performanceMetrics = [
  { label: "Coach satisfaction", progress: 92 },
  { label: "Member retention", progress: 88 },
  { label: "Check-in compliance", progress: 96 },
  { label: "Merchandise attach", progress: 34 },
];

export default function DashboardPage() {
  const [activeRange, setActiveRange] = useState("week");

  const headlineStats = useMemo(() => statRanges[activeRange], [activeRange]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.35),transparent_55%)]" />
      <div className="mx-auto w-full max-w-7xl px-6 py-16">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <p className="inline-flex items-center rounded-full border border-indigo-400/40 bg-indigo-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">
              Club pulse
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-slate-50">
              Good morning, Coach Riley. Courts are humming and morale is high.
            </h1>
            <p className="text-sm text-slate-300">
              Here is your control center for today’s operations across members, coaches, and facilities.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs">
            {Object.keys(statRanges).map((range) => (
              <button
                key={range}
                onClick={() => setActiveRange(range)}
                className={
                  activeRange === range
                    ? "rounded-full bg-indigo-500 px-4 py-2 font-semibold text-white"
                    : "rounded-full border border-slate-700 px-4 py-2 font-semibold text-slate-300 hover:border-slate-500"
                }
                type="button"
              >
                {range.charAt(0).toUpperCase() + range.slice(1)} view
              </button>
            ))}
          </div>
        </header>

        <section className="mt-12 grid gap-6 lg:grid-cols-4">
          {headlineStats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-6 shadow-xl"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{stat.label}</p>
              <p className="mt-4 text-2xl font-semibold text-slate-100">{stat.spotlight}</p>
              <p className={`mt-2 text-xs font-semibold ${stat.tone}`}>{stat.delta} vs last {activeRange}</p>
            </article>
          ))}
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[1.6fr,1fr]">
          <article className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-100">Today&#39;s schedule</h2>
                <p className="text-xs text-slate-400">Live view of confirmed courts and arriving players.</p>
              </div>
              <button className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-500" type="button">
                Export day plan
              </button>
            </div>
            <ul className="mt-6 space-y-4">
              {schedule.map((session) => (
                <li
                  key={session.time + session.title}
                  className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4 transition hover:border-indigo-500/60"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <p className="text-sm font-semibold text-indigo-300">{session.time}</p>
                      <div>
                        <p className="text-sm font-semibold text-slate-100">{session.title}</p>
                        <p className="text-xs text-slate-400">Coach: {session.coach}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span className="rounded-full border border-slate-700 px-3 py-1 text-slate-300">{session.court}</span>
                      <span
                        className={
                          session.status === "Sold out"
                            ? "rounded-full bg-rose-500/20 px-3 py-1 text-rose-300"
                            : session.status === "In progress"
                              ? "rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300"
                              : session.status === "Waitlist"
                                ? "rounded-full bg-amber-500/20 px-3 py-1 text-amber-300"
                                : "rounded-full bg-slate-700/40 px-3 py-1 text-slate-300"
                        }
                      >
                        {session.status}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="grid gap-6">
            <div className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-slate-100">Waitlist priority</h2>
              <p className="text-xs text-slate-400">Fast-track members to their preferred time slots.</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {waitlist.map((member) => (
                  <li
                    key={member.name}
                    className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-3"
                  >
                    <div>
                      <p className="font-semibold text-slate-100">{member.name}</p>
                      <p className="text-xs text-slate-400">Requested: {member.requested}</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-indigo-200">U{member.skill}</span>
                      <span className="rounded-full border border-slate-700 px-3 py-1 text-slate-300">#{member.position}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-slate-100">Performance pulse</h2>
              <p className="text-xs text-slate-400">Track leading indicators to keep your club thriving.</p>
              <div className="mt-5 space-y-4">
                {performanceMetrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <p className="text-slate-300">{metric.label}</p>
                      <p>{metric.progress}%</p>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-slate-800">
                      <div
                        className="h-2 rounded-full bg-indigo-400"
                        style={{ width: `${metric.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-6 shadow-xl">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-100">Announcements</h2>
                <p className="text-xs text-slate-400">Keep members inspired and informed.</p>
              </div>
              <button className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-500" type="button">
                Compose update
              </button>
            </header>
            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              <li className="rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-4">
                <p className="font-semibold text-slate-100">Summer league playoffs start June 24</p>
                <p className="mt-1 text-xs text-slate-400">Pairings release Friday. Captains receive schedules 48 hours prior.</p>
              </li>
              <li className="rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-4">
                <p className="font-semibold text-slate-100">New stringing partner discount</p>
                <p className="mt-1 text-xs text-slate-400">Members save 20% at CourtCraft stringing when they check in via RallyUp.</p>
              </li>
            </ul>
          </article>

          <article className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-slate-100">Coach insights</h2>
            <p className="text-xs text-slate-400">Top highlights from the past seven days.</p>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li className="rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-4">
                <p className="font-semibold text-slate-100">Jamal R.</p>
                <p className="mt-1 text-xs text-slate-400">98% session attendance - highest junior clinic satisfaction</p>
              </li>
              <li className="rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-4">
                <p className="font-semibold text-slate-100">Mira S.</p>
                <p className="mt-1 text-xs text-slate-400">5.0 doubles drills waitlisted daily - consider opening a second slot</p>
              </li>
              <li className="rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-4">
                <p className="font-semibold text-slate-100">Kai L.</p>
                <p className="mt-1 text-xs text-slate-400">Recovered 3 inactive members with targeted skill assessments</p>
              </li>
            </ul>
          </article>
        </section>
      </div>
    </main>
  );
}