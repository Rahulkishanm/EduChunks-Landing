import React, { useMemo, useState } from "react";
import { addToWaitlist } from "./firebase";
import AIReadingModeSection from "./AIReadingModeSection";

// Single-file React landing page for eduChunks (dark Spotify-like aesthetic)
// TailwindCSS is assumed available in this preview. No external setup needed here.
// You can drop this component into a Vite/Next.js app and it will work as-is.

const BG = {
  dark: "#191414",
  green: "#1DB954",
};

function PhoneMock() {
  return (
    <div
      aria-label="eduChunks.com phone preview"
      className="relative mx-auto h-[560px] w-[300px] rounded-[2.2rem] border border-white/10 bg-[#0f0f0f] p-3 shadow-2xl"
      style={{ boxShadow: "0 10px 40px rgba(0,0,0,.6)" }}
    >
      {/* Notch */}
      <div className="absolute left-1/2 top-0 z-10 h-6 w-36 -translate-x-1/2 rounded-b-2xl bg-black" />

      <div className="h-full rounded-[1.8rem] bg-gradient-to-b from-neutral-900 to-black p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm uppercase tracking-widest text-neutral-400">Now Playing</div>
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 ring-1 ring-emerald-500/30">AI</span>
        </div>

        <div className="mb-4 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="mb-1 text-xs text-neutral-400">Document</div>
          <div className="text-base font-semibold text-white">Deep Learning Study Guide.pdf</div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/2 animate-[progress_5s_linear_infinite] rounded-full" style={{ background: BG.green }} />
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-neutral-500">
            <span>03:15</span>
            <span>06:20</span>
          </div>
        </div>

        <ul className="space-y-2 overflow-y-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {[
            { t: "1. Overview & Why it matters", d: "Concise intro + analogies" },
            { t: "2. Key Definitions", d: "Simple, human terms" },
            { t: "3. Architectures", d: "CNNs, RNNs, Transformers" },
            { t: "4. Training Basics", d: "Loss, optimizers, overfit" },
            { t: "5. Real-World Examples", d: "Vision & language" },
            { t: "6. Quick Recap", d: "Key takeaways & quiz" },
          ].map((track, i) => (
            <li key={i} className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 py-2 hover:bg-white/10">
              <button aria-label="Play" className="flex-shrink-0 grid h-7 w-7 place-items-center rounded-full bg-white/10 text-white/80 transition group-hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-medium text-white">{track.t}</div>
                <div className="truncate text-[10px] text-neutral-400">{track.d}</div>
              </div>
              <div className="flex-shrink-0 ml-2 h-1.5 w-12 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3" style={{ background: BG.green }} />
              </div>
            </li>
          ))}
        </ul>

        <div className="pointer-events-none absolute inset-0 rounded-[2.2rem] ring-1 ring-white/10" />
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 4.707 9.293L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0Z" clipRule="evenodd" />
    </svg>
  );
}

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      {eyebrow && (
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-emerald-400">{eyebrow}</div>
      )}
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
      <div className="mt-6 text-lg leading-relaxed text-neutral-300">{children}</div>
    </section>
  );
}

export default function EduChunksComingSoon() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error" | "loading">("idle");

  const isValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) {
      setStatus("error");
      return;
    }
    
    setStatus("loading");
    
    try {
      const result = await addToWaitlist(email);
      if (result.success) {
        setStatus("ok");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Error adding to waitlist:", err);
      setStatus("error");
    }
  }

  return (
    <main
      className="min-h-screen bg-[#0c0c0c] text-white"
      style={{ background: `radial-gradient(1200px 600px at 10% -10%, rgba(29,185,84,0.15), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(29,185,84,0.08), transparent 60%), ${BG.dark}` }}
    >
      {/* Top Nav */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-black/40 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: BG.green }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6h9a5 5 0 0 1 5 5v7H9a5 5 0 0 1-5-5V6z" fill="#0b0b0b"/>
                <path d="M9 6v7a3 3 0 0 0 3 3h6" stroke="#0b0b0b" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xl font-bold">eduChunks.com</span>
          </div>
          <nav className="hidden gap-6 text-sm text-neutral-300 sm:flex">
            <a href="#problem" className="hover:text-white">Problem</a>
            <a href="#how" className="hover:text-white">How it Works</a>
            <a href="#features" className="hover:text-white">Features</a>
          </nav>
          <a href="#waitlist" className="rounded-full px-4 py-2 text-sm font-semibold text-black shadow transition hover:opacity-90" style={{ background: BG.green }}>
            Join the Waitlist
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-emerald-400">Coming Soon</p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            Stop Reading, <span style={{ color: BG.green }}>Start Listening.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-300">
            <span className="font-semibold">eduChunks.com</span> turns your PDFs into intelligent audio playlists.
            Absorb information faster, anywhere.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#waitlist" className="rounded-full px-5 py-3 text-sm font-semibold text-black shadow-lg ring-1 ring-white/10 transition hover:opacity-90" style={{ background: BG.green }}>Join the Waitlist</a>
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <CheckIcon />
              <span>No spam • Launch updates only</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute -left-24 -top-16 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: BG.green }} />
          <PhoneMock />
        </div>
      </section>
            {/* AI Reading Mode */}
            <AIReadingModeSection />

      {/* Problem */}
      <Section id="problem" eyebrow="The Problem" title="Drowning in Documents?">
        <p>
          You have endless PDFs to get through. Reports, textbooks, research papers—your "to‑read" list is piling up.
          Finding the time to sit and focus is nearly impossible in a world full of distractions.
        </p>
      </Section>

      {/* Solution / How it Works */}
      <Section id="how" eyebrow="The Solution" title="Turn Your Reading List into a Playlist.">
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              step: "Step 1",
              title: "Upload",
              text: "Securely upload any PDF document.",
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 4l-4 4h3v4h2V8h3l-4-4z" /><path d="M4 14h16v6H4z" />
                </svg>
              ),
            },
            {
              step: "Step 2",
              title: "Enhance",
              text: "AI summarizes each page with analogies & key takeaways.",
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 2a5 5 0 00-5 5v2H6a4 4 0 000 8h1v3a1 1 0 001.6.8l3.6-2.7H16a4 4 0 000-8h-1V7a5 5 0 00-5-5z" />
                </svg>
              ),
            },
            {
              step: "Step 3",
              title: "Listen",
              text: "Press play. Each page becomes a track in your audio playlist.",
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ),
            },
          ].map((c, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-sm transition hover:bg-white/[0.08]">
              <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">{c.step}</div>
              <div className="mb-1 flex items-center gap-2 text-lg font-semibold text-white">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30">{c.icon}</span>
                {c.title}
              </div>
              <p className="text-neutral-300">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>



      {/* Features as Benefits */}
      <Section id="features" eyebrow="Core Features" title="Not Just Audio. Smarter Audio.">
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "AI‑Powered Insights",
              text: "Don't just hear the words. Understand them. Conversational overviews and reflection questions lock in knowledge.",
            },
            {
              title: "Learn on the Go",
              text: "Mobile‑first with a familiar playlist interface—learning fits into the moments you have free.",
            },
            {
              title: "Seamless Playback",
              text: "No awkward pauses. Smart preloading keeps audio smooth from the first page to the last.",
            },
          ].map((f, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 2l2.09 6.26H21l-5.17 3.76L17.91 18 12 13.97 6.09 18l2.08-5.98L3 8.26h6.91z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="text-neutral-300">{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <section id="waitlist" className="relative isolate mx-auto my-16 w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f2215] to-black px-4 py-16 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: BG.green }} />
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl">Your Commute Is About to Get a Lot Smarter.</h3>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-300">
            Be the first to experience the future of learning. Drop your email below to get exclusive early access and launch‑day updates.
          </p>
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-3 sm:flex-row">
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              id="email"
              type="email"
              inputMode="email"
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
              className="w-full flex-1 rounded-full border border-white/10 bg-black/60 px-5 py-3 text-white placeholder:text-neutral-500 outline-none ring-emerald-500/30 transition focus:ring"
              aria-invalid={status === "error"}
              required
            />
            <button
              type="submit"
              className="w-full rounded-full px-6 py-3 text-sm font-semibold text-black shadow-lg ring-1 ring-white/10 transition hover:opacity-90 sm:w-auto disabled:opacity-50"
              style={{ background: BG.green }}
              disabled={status === "loading" || (status === "ok" && !email)}
            >
              {status === "loading" ? "Adding..." : "Get Notified!"}
            </button>
          </form>
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm text-red-400">Please enter a valid email address or try again later.</p>
          )}
          {status === "ok" && (
            <p role="status" className="mt-3 text-sm text-emerald-400">Thanks! You're on the list. We'll email you at launch.</p>
          )}
          <p className="mt-3 text-xs text-neutral-500">We respect your privacy. We'll only email you about eduChunks.com launch updates.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} eduChunks.com. All rights reserved.
      </footer>
    </main>
  );
}
