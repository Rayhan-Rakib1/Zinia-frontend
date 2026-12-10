"use client";

import { useState, useId } from "react";

interface WaitlistFormProps {
    large?: boolean;
    /** Use on dark/inverted backgrounds */
    inverted?: boolean;
}

export default function WaitlistForm({ large, inverted }: WaitlistFormProps) {
    const id = useId();
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!email.trim()) return;

        setStatus("loading");
        setErrorMsg("");

        try {
            await new Promise<void>((res) => setTimeout(res, 900));
            setStatus("success");
            setEmail("");
        } catch {
            setStatus("error");
            setErrorMsg("Something went wrong. Please try again.");
        }
    }

    if (status === "success") {
        return (
            <div
                role="status"
                aria-live="polite"
                className={`inline-flex items-center gap-3 border px-6 py-3 text-sm font-medium ${inverted
                    ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground"
                    : "border-border bg-secondary text-foreground"
                    }`}
            >
                <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="20 6 9 17 4 12" />
                </svg>
                You&rsquo;re on the list — we&rsquo;ll be in touch soon!
            </div>
        );
    }

    const inputH = large ? "h-12 text-base" : "h-10 text-sm";
    const btnH = large ? "h-12 px-7 text-sm" : "h-10 px-6 text-sm";

    /* Style tokens based on variant */
    const inputCls = inverted
        ? `border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-primary/20`
        : `border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/10`;

    const btnCls = inverted
        ? `bg-primary-foreground text-foreground hover:opacity-90 focus-visible:ring-primary-foreground focus-visible:ring-offset-background`
        : `bg-accent text-accent-foreground hover:opacity-90 focus-visible:ring-accent focus-visible:ring-offset-background`;

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-md"
            aria-label="Join the waitlist"
        >
            <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor={`${id}-email`} className="sr-only">
                    Email address
                </label>
                <input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    aria-required="true"
                    aria-describedby={errorMsg ? `${id}-error` : undefined}
                    className={`flex-1 border px-4 transition-all duration-150 focus:outline-none focus:ring-2 ${inputH} ${inputCls}`}
                />
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${btnH} ${btnCls}`}
                >
                    {status === "loading" ? (
                        <>
                            <svg
                                aria-hidden="true"
                                className="animate-spin"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                                <path d="M12 2a10 10 0 0 1 10 10" />
                            </svg>
                            Joining…
                        </>
                    ) : (
                        <>
                            Get Early Access
                            <svg
                                aria-hidden="true"
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </>
                    )}
                </button>
            </div>
            {errorMsg && (
                <p
                    id={`${id}-error`}
                    role="alert"
                    className="mt-2 text-xs text-destructive"
                >
                    {errorMsg}
                </p>
            )}
        </form>
    );
}
