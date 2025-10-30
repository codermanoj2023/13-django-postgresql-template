"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";

const initialState = {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
};

const passwordChecks = [
    {
        id: "length",
        label: "8+ characters",
        test: (value) => value.length >= 8,
    },
    {
        id: "number",
        label: "Includes a number",
        test: (value) => /\d/.test(value),
    },
    {
        id: "case",
        label: "Upper & lower case",
        test: (value) => /[a-z]/.test(value) && /[A-Z]/.test(value),
    },
];

function getPasswordStrength(password) {
    const metCount = passwordChecks.reduce(
        (total, item) => total + (item.test(password) ? 1 : 0),
        0,
    );

    if (!password) return { label: "Strength", tone: "bg-slate-700", score: 0 };
    if (metCount === passwordChecks.length)
        return { label: "Strong", tone: "bg-emerald-500", score: 1 };
    if (metCount >= 2) return { label: "Good", tone: "bg-amber-400", score: 0.66 };
    return { label: "Weak", tone: "bg-rose-500", score: 0.33 };
}

const emailPattern = /^[\w.!#$%&'*+/=?`{|}~-]+@[\w-]+(?:\.[\w-]+)+$/i;

export default function SignUpPage() {
    const [form, setForm] = useState(initialState);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);

    const passwordStrength = useMemo(
        () => getPasswordStrength(form.password),
        [form.password],
    );

    const passwordMismatch =
        form.password && form.confirmPassword && form.password !== form.confirmPassword;

    const isFormComplete =
        form.fullName.trim() &&
        emailPattern.test(form.email) &&
        !passwordMismatch &&
        passwordChecks.every((item) => item.test(form.password)) &&
        form.acceptTerms;

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!isFormComplete) {
            setStatusMessage({ tone: "error", text: "Please complete all required fields." });
            return;
        }

        setIsSubmitting(true);
        setStatusMessage(null);

        // create a post request to the backend API to create a new user account
        const response = await fetch("/api/auth/sign-up", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                fullName: form.fullName,
                email: form.email,
                password: form.password,
            }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            setIsSubmitting(false);
            setStatusMessage({ tone: "error", text: errorData.message || "Failed to create account. Please try again." });
            return;
        }

        // await new Promise((resolve) => setTimeout(resolve, 1100));

        setIsSubmitting(false);
        setStatusMessage({
            tone: "success",
            text: "Account created successfully, please signin.",
        });
        setForm(initialState);
    };

    return (
        <main className="min-h-screen bg-slate-950 text-white">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.35),transparent_60%)]" />
            <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-16">
                <div className="grid w-full gap-12 lg:grid-cols-[1.2fr,1fr] lg:items-center">
                    <section className="space-y-6">
                        <p className="inline-flex items-center rounded-full border border-cyan-400/60 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                            Welcome to RallyUp
                        </p>
                        <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
                            Every serve counts. Let&#39;s get your club profile set up.
                        </h1>
                        <p className="text-base text-slate-300 sm:text-lg">
                            Create an account to manage rosters, organize matches, and keep your members engaged with real-time updates.
                        </p>
                        <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
                            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-5">
                                <p className="font-semibold text-slate-100">Court automation</p>
                                <p className="mt-1 text-slate-400">Get intelligent scheduling suggestions based on availability and skill levels.</p>
                            </div>
                            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-5">
                                <p className="font-semibold text-slate-100">Member onboarding</p>
                                <p className="mt-1 text-slate-400">Invite players with a single link and keep everyone synced instantly.</p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-slate-800/70 bg-slate-900/70 p-8 shadow-2xl">
                        <header className="space-y-2 text-center">
                            <h2 className="text-2xl font-semibold text-slate-50">Create your account</h2>
                            <p className="text-sm text-slate-400">
                                Already have access?{" "}
                                <Link href="/sign-in" className="text-cyan-300 transition hover:text-cyan-200">
                                    Sign in instead
                                </Link>
                            </p>
                        </header>

                        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-100" htmlFor="fullName">
                                    Full name
                                </label>
                                <input
                                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Naomi Osaka"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-100" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@rallyup.club"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                                {!emailPattern.test(form.email) && form.email && (
                                    <p className="text-xs text-rose-400">Enter a valid email address.</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <label className="font-medium text-slate-100" htmlFor="password">
                                        Password
                                    </label>
                                    <span className="flex items-center gap-2 text-xs text-slate-400">
                                        <span className="inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                                        {passwordStrength.label}
                                    </span>
                                </div>
                                <input
                                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Create a strong password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                                <div className="h-1.5 w-full rounded-full bg-slate-800">
                                    <div
                                        className={`h-1.5 rounded-full ${passwordStrength.tone}`}
                                        style={{ width: `${passwordStrength.score * 100}%` }}
                                    />
                                </div>
                                <ul className="grid gap-2 text-xs text-slate-400 sm:grid-cols-3">
                                    {passwordChecks.map((item) => {
                                        const passed = item.test(form.password);
                                        return (
                                            <li
                                                key={item.id}
                                                className={passed ? "flex items-center gap-2 text-emerald-300" : "flex items-center gap-2"}
                                            >
                                                <span
                                                    className={
                                                        passed
                                                            ? "h-1.5 w-1.5 rounded-full bg-emerald-300"
                                                            : "h-1.5 w-1.5 rounded-full bg-slate-600"
                                                    }
                                                />
                                                {item.label}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-100" htmlFor="confirmPassword">
                                    Confirm password
                                </label>
                                <input
                                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Repeat your password"
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                                {passwordMismatch && (
                                    <p className="text-xs text-rose-400">Passwords need to match.</p>
                                )}
                            </div>

                            <label className="flex items-start gap-3 text-sm text-slate-300" htmlFor="acceptTerms">
                                <input
                                    className="mt-1 h-4 w-4 rounded border border-slate-600 bg-slate-950/40 text-cyan-400 focus:ring-cyan-400"
                                    id="acceptTerms"
                                    name="acceptTerms"
                                    type="checkbox"
                                    checked={form.acceptTerms}
                                    onChange={handleChange}
                                    required
                                />
                                <span>
                                    I agree to the RallyUp terms of service and privacy policy.
                                </span>
                            </label>

                            <button
                                className="w-full rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                                type="submit"
                                disabled={!isFormComplete || isSubmitting}
                            >
                                {isSubmitting ? "Creating your account..." : "Create account"}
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
                            Need a team account?{" "}
                            <Link href="/sign-in" className="text-cyan-300 hover:text-cyan-200">
                                Contact us for concierge onboarding
                            </Link>
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}