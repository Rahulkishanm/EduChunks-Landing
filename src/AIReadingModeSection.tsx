import React from "react";

/**
 * AI Reading Mode (Landing Page Mock)
 *
 * Update: Made screenshot default and enhanced aura to be more radiant and pulsing.
 */
export default function AIReadingModeSection() {
  return (
    <section id="ai-reading-mode" className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8" data-testid="section-ai-reading-mode">
      {/* <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-emerald-400">New</div> */}
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">AI Reading Mode</h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-300">
        Live Ai will guide you through the PDF page by page. Listen at your own pace and choose your own mentor style. 
      </p>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="relative">
          <PhoneFrame>
            <AIReaderPhoneStatic />
          </PhoneFrame>
        </div>

        <div className="space-y-5 text-neutral-300">
          <SpecItem title="Native language translation and reading">
           Support for multiple Indian languages.
          </SpecItem>
          <SpecItem title="Analogies and key takeaways">
           Helps you understand the concepts better with analogies and key takeaways.
          </SpecItem>
          <SpecItem title="Analyze your understanding">
            Analyze your understanding of the PDF with a quiz or your own questions or acknowledgement.
          </SpecItem>
          <SpecItem title="Choose your favorite mentor style">
             Personalize your voice by choosing your favorite narration and slang to guide you.
          </SpecItem>
        </div>
      </div>

      <StyleDefs />
    </section>
  );
}

export { AIReadingModeSection };

function SpecItem({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="mb-1 text-lg font-semibold text-white">{title}</div>
      <div className="text-neutral-300">{children}</div>
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-label="AI Reading Mode phone"
      className="relative mx-auto h-[640px] w-[310px] rounded-[2.2rem] border border-white/10 bg-[#0f0f0f] p-3 shadow-2xl"
      style={{ boxShadow: "0 10px 40px rgba(0,0,0,.6)" }}
    >
      <div className="absolute left-1/2 top-0 z-10 h-6 w-36 -translate-x-1/2 rounded-b-2xl bg-black" />
      <div className="h-full overflow-hidden rounded-[1.8rem] bg-gradient-to-b from-neutral-900 to-black">
        {children}
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[2.2rem] ring-1 ring-white/10" />
    </div>
  );
}

function AIReaderPhoneStatic() {
  const pdfImage = "/Screenshot.png";
  return (
    <div className="flex h-full flex-col" data-testid="ai-reader-phone">
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="text-xs uppercase tracking-widest text-neutral-400">AI Reading Mode</div>
        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 ring-1 ring-emerald-500/30">Preview</span>
      </div>

      <div className="relative mx-4 mt-3 flex-1 overflow-hidden rounded-xl">
        <div className="relative rounded-xl p-[2px]">
          <div className="relative rounded-[10px] border border-white/10 bg-white/5 p-0.5">
            <div className="pointer-events-none absolute inset-0 rounded-[10px] shadow-[inset_0_0_80px_rgba(0,0,0,0.5)]" />

            <div className="pointer-events-none absolute right-3 top-3 z-10 flex items-center">
              <span className="text-[10px] text-neutral-300">AI is reading this page…</span>
            </div>

            <div className="relative h-full w-full overflow-hidden rounded-md">
              <img src={pdfImage} alt="PDF page" className="h-full w-full object-cover" />
              <div className="gradient-veil" />
              <div className="aura-ring" />
            </div>
            
          </div>
        </div>
      </div>
      

      <div className="relative mx-4 mt-3 rounded-2xl border border-white/10 bg-[#191414cc] p-3 backdrop-blur">
        <div>
          <div className="h-full w-1/3 rounded-full" style={{ background: "#1DB954" }} />
        </div>

        <div className="relative z-10 flex items-center justify-between opacity-60">
          <DisabledIconButton label="Prev">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M6 6h2v12H6z"/><path d="M9 12l9 6V6z"/></svg>
          </DisabledIconButton>
          <button aria-label="Pause" aria-disabled className="grid h-14 w-14 place-items-center rounded-full text-black shadow-lg" style={{ background: "#1DB954", opacity: 0.6 }}>
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
          </button>
          <DisabledIconButton label="Next">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M6 18l9-6-9-6v12z"/><path d="M18 6h2v12h-2z"/></svg>
          </DisabledIconButton>
        </div>
      </div>
    </div>
  );
}

function DisabledIconButton({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button aria-label={label} aria-disabled className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/80 ring-1 ring-white/10">
      {children}
    </button>
  );
}

function StyleDefs() {
  return (
    <style>{`
      @keyframes auraBeat { 
        0%, 100% { 
          transform: scale(1); 
          opacity: .6; 
          filter: brightness(1.2) saturate(1.5); 
        } 
        50% { 
          transform: scale(1.15); 
          opacity: .9; 
          filter: brightness(1.8) saturate(2.2); 
        } 
      }

      .gradient-veil {
        position: absolute; inset: 0; pointer-events: none;
        background: radial-gradient(85% 85% at 30% 20%, rgba(147,197,253,.25), rgba(59,130,246,.12) 40%, transparent 70%),
                    radial-gradient(75% 75% at 70% 30%, rgba(34,211,238,.22), rgba(6,182,212,.15) 45%, transparent 70%),
                    radial-gradient(95% 95% at 50% 80%, rgba(167,139,250,.28), rgba(124,58,237,.18) 50%, transparent 75%),
                    radial-gradient(60% 60% at 20% 70%, rgba(236,72,153,.20), rgba(219,39,119,.12) 40%, transparent 65%),
                    radial-gradient(70% 70% at 80% 20%, rgba(251,191,36,.18), rgba(245,158,11,.10) 35%, transparent 60%);
        mix-blend-mode: overlay; 
        border-radius: .5rem; 
        animation: auraBeat 0.1s ease-in-out infinite;
      }

      .aura-ring { 
        position: absolute; 
        inset: -12%; 
        border-radius: 1rem; 
        pointer-events: none; 
        filter: blur(32px); 
        opacity: .7; 
        background: radial-gradient(70% 70% at 50% 50%, 
                    rgba(147,197,253,.6), 
                    rgba(34,211,238,.5), 
                    rgba(167,139,250,.55), 
                    rgba(236,72,153,.4),
                    rgba(251,191,36,.3),
                    transparent 80%); 
        animation: auraBeat 0.8s ease-in-out infinite; 
      }
    `}</style>
  );
}
