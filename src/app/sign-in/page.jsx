"use client";

import { useState } from "react";
import Link from "next/link";
import { redirect } from "react-router-dom";

export default function SignInPage() {
    const [form, setForm] = useState({ email: "", password: "", remember: false });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!form.email || !form.password) {
            setStatusMessage({ tone: "error", text: "Enter both email and password." });
            return;
        }

        const { email, password, remember } = form;
        // Simulate a login request
        const response = await fetch("/api/auth/sign-in", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password, remember }),
        });
        setIsSubmitting(true);
        setStatusMessage(null);

        if (!response.ok) {
            const errorData = await response.json();
            setIsSubmitting(false);
            setStatusMessage({ tone: "error", text: errorData.message || "Failed to sign in. Please try again." });
            return;
        }
        await new Promise((resolve) => setTimeout(resolve, 900));

        setIsSubmitting(false);
        setStatusMessage({ tone: "success", text: "Welcome back! Redirecting you to the dashboard." });
        redirect('/dashboard');
    };

    return (
        <main className="min-h-screen bg-slate-950 text-white">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.35),transparent_60%)]" />
            <div className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-16">
                <div className="grid w-full gap-12 lg:grid-cols-[1.1fr,1fr] lg:items-center">
                    <section className="space-y-6">
                        <p className="inline-flex items-center rounded-full border border-purple-400/60 bg-purple-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-200">
                            Member access
                        </p>
                        <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
                            Jump back into match insights, member updates, and live court data.
                        </h1>
                        <p className="text-base text-slate-300 sm:text-lg">
                            RallyUp keeps your day organized with personalized dashboards, live availability, and quick-access coaching tools.
                        </p>
                        <ul className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
                            <li className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-5">
                                <p className="font-semibold text-slate-100">Live court tracker</p>
                                <p className="mt-1 text-slate-400">See who is on court and what opens up next in real time.</p>
                            </li>
                            <li className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-5">
                                <p className="font-semibold text-slate-100">Coach notes</p>
                                <p className="mt-1 text-slate-400">Pick up where you left off with players thanks to session summaries.</p>
                            </li>
                        </ul>
                    </section>

                    <section className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-8 shadow-2xl">
                        <header className="space-y-2 text-center">
                            <h2 className="text-2xl font-semibold text-slate-50">Sign in to RallyUp</h2>
                            <p className="text-sm text-slate-400">
                                Looking for a club account?{" "}
                                <Link href="/sign-up" className="text-purple-300 transition hover:text-purple-200">
                                    Create one in minutes
                                </Link>
                            </p>
                        </header>

                        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-100" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/40"
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@rallyup.club"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <label className="font-medium text-slate-100" htmlFor="password">
                                        Password
                                    </label>
                                    <Link href="/forgot-password" className="text-xs text-purple-300 hover:text-purple-200">
                                        Forgot password?
                                    </Link>
                                </div>
                                <input
                                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/40"
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <label className="flex items-center justify-between text-sm text-slate-300" htmlFor="remember">
                                <span className="flex items-center gap-3">
                                    <input
                                        className="h-4 w-4 rounded border border-slate-600 bg-slate-950/40 text-purple-400 focus:ring-purple-400"
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        checked={form.remember}
                                        onChange={handleChange}
                                    />
                                    Remember me on this device
                                </span>
                                <span className="text-xs text-slate-500">Secure club portal</span>
                            </label>

                            <button
                                className="w-full rounded-full bg-purple-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-purple-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Checking credentials..." : "Sign in"}
                            </button>

                            {statusMessage && (
                                <p
                                    className={
                                        statusMessage.tone === "success"
                                            ? "text-center text-sm text-emerald-300"
                                            : "text-center text-sm text-rose-400"
                                    }
                                >
                                    {statusMessage.text}
                                </p>
                            )}
                        </form>

                        <p className="mt-8 text-center text-xs text-slate-500">
                            Need help? Email us at support@rallyup.club for immediate assistance.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}