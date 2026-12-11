'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface TabStep {
  title: string;
  short: string;
  body: string;
  panel: string;
  dot: string;
  snippet: ReactNode;
}

/**
 * Option C, laptops: five stops on a short road; the selected stop's text and
 * picture show below. It moves to the next stop every few seconds until someone
 * clicks, hovers or focuses it, and never moves for people who prefer reduced motion.
 */
export default function StepTabs({ steps }: { steps: TabStep[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 5000);
    return () => clearInterval(t);
  }, [paused, steps.length]);

  const choose = (i: number) => {
    setActive(i);
    setPaused(true);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + steps.length) % steps.length;
    choose(n);
    tabs.current[n]?.focus();
  };
  const s = steps[active];

  return (
    <div onMouseEnter={() => setPaused(true)} onFocus={() => setPaused(true)}>
      {/* the road with five stops */}
      <div className="relative px-6">
        <span aria-hidden="true" className="absolute left-10 right-10 top-[1.375rem] h-3 rounded-full bg-[#e3ebf3]" />
        <span aria-hidden="true" className="absolute left-10 right-10 top-[1.8125rem] border-t-2 border-dashed border-line-2" />
        <span
          aria-hidden="true"
          className="absolute left-10 top-[1.8125rem] h-0.5 bg-teal transition-[width] duration-500"
          style={{ width: `calc((100% - 5rem) * ${active / (steps.length - 1)})` }}
        />
        <div role="tablist" aria-label="How it works" className="relative flex justify-between">
          {steps.map((st, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <button
                key={st.title}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`step-tab-${i}`}
                aria-selected={on}
                aria-controls="step-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group flex w-28 flex-col items-center gap-2 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-teal"
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full ring-4 ring-sky font-display text-base font-bold transition-transform ${
                    on ? `${st.dot} ${st.dot === 'bg-teal-mid' ? 'text-navy' : 'text-white'} scale-110` : done ? 'bg-teal text-white' : 'bg-white border-2 border-line-2 text-ink-2 group-hover:border-navy/40'
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`text-sm font-semibold ${on ? 'text-navy' : 'text-ink-2'}`}>{st.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* the selected step */}
      <div
        id="step-panel"
        role="tabpanel"
        aria-labelledby={`step-tab-${active}`}
        className="mt-6 rounded-[24px] bg-white border border-line overflow-hidden grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] min-h-[19rem]"
      >
        <div className="p-9 flex flex-col justify-center">
          <p className="text-[0.8125rem] font-semibold uppercase tracking-wide text-ink-3">Step {active + 1} of {steps.length}</p>
          <h3 className="mt-1 font-display text-[1.75rem] font-bold text-navy">{s.title}</h3>
          <p className="mt-2 text-ink-2 leading-relaxed text-[1.0625rem] max-w-[30rem]">{s.body}</p>
          <div className="mt-5 flex items-center gap-2">
            <button type="button" onClick={() => choose((active - 1 + steps.length) % steps.length)} aria-label="Previous step" className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-line-2 text-navy hover:bg-sky">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" onClick={() => choose((active + 1) % steps.length)} aria-label="Next step" className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-line-2 text-navy hover:bg-sky">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M5.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
        <div key={active} className={`${s.panel} flex items-center justify-center px-8 py-8 animate-[fadeIn_300ms_ease-out]`}>
          <div className="scale-[1.12] origin-center">{s.snippet}</div>
        </div>
      </div>
    </div>
  );
}
