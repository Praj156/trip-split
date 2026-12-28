import type { ReactNode } from 'react';
import { Avatar } from './ui';
import StepTabs from './StepTabs';

/**
 * Home page "How it works": the example trip drawn as a road, then five steps,
 * each with a small snippet styled like the real app. Laptops show the steps as
 * tabs on a short road (StepTabs); phones and tablets list them one below another.
 */

// ---------- Example trip, drawn as a road with an expense at each stop ----------
const STOPS = [
  { what: 'Car rental', amount: '475', who: 'Anil', warm: true },
  { what: 'Fuel', amount: '280', who: 'Priya', warm: false },
  { what: 'Entry tickets', amount: '120', who: 'Preeti', warm: true },
  { what: 'Snacks', amount: '90', who: 'Suraj', warm: false },
  { what: 'Dinner', amount: '300', who: 'Priya', warm: true },
];
const STOP_X = [200, 380, 560, 720, 900];
const STOP_Y = [62, 70, 36, 70, 92];

function RoadExample() {
  return (
    <div className="rounded-[24px] bg-white border border-line px-4 sm:px-7 pt-4 sm:pt-5 pb-4 sm:pb-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-display text-lg sm:text-xl font-bold text-navy">Al Ain day trip</p>
        <span className="rounded-full bg-[#e3ebf3] px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wide text-ink-2">Example</span>
        <p className="w-full sm:w-auto sm:ml-auto text-sm text-ink-2">6 members · 1,265 AED in 5 expenses</p>
      </div>
      <svg viewBox="0 0 1100 130" className="w-full h-auto mt-2" aria-hidden="true">
        <path d="M20 95 C 160 25, 260 115, 380 70 S 600 15, 720 70 S 940 125, 1080 45" stroke="#e3ebf3" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M20 95 C 160 25, 260 115, 380 70 S 600 15, 720 70 S 940 125, 1080 45" stroke="#c9d6e3" strokeWidth="2" strokeDasharray="10 12" fill="none" />
        <circle cx="20" cy="95" r="9" fill="#13324a" />
        {STOPS.map((s, i) => (
          <circle key={s.what} cx={STOP_X[i]} cy={STOP_Y[i]} r="11" fill={s.warm ? '#ff9b5c' : '#7fd6cf'} />
        ))}
        <circle cx="1080" cy="45" r="14" fill="#0f6e68" />
        <path d="M1073 45l5 5 9-10" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <ol className="mt-2 grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2.5 text-left">
        {STOPS.map((s) => (
          <li key={s.what} className={`rounded-xl px-2.5 py-2 ${s.warm ? 'bg-sunset-soft' : 'bg-teal-soft'}`}>
            <p className={`text-xs sm:text-[0.8125rem] font-semibold truncate ${s.warm ? 'text-sunset-ink' : 'text-teal-2'}`}>{s.what}</p>
            <p className="font-display text-sm sm:text-base font-bold text-navy">{s.amount} AED</p>
            <p className="hidden sm:block text-xs text-ink-2">{s.who} paid</p>
          </li>
        ))}
        <li className="rounded-xl px-2.5 py-2 bg-navy text-white">
          <p className="text-xs sm:text-[0.8125rem] font-semibold text-[#bfe9e5] truncate"><span className="hidden sm:inline">Home, settled</span><span className="sm:hidden">Settled</span></p>
          <p className="font-display text-sm sm:text-base font-bold">4 payments</p>
          <p className="hidden sm:block text-xs text-[#d7e2ec]">and everyone is even</p>
        </li>
      </ol>
    </div>
  );
}

// ---------- Step snippets ----------
const tick = (
  <svg width="11" height="11" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 7.5l2.5 2.5L11 4.5" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const card = 'w-full max-w-[18rem] rounded-2xl bg-white border border-line shadow-[0_8px_24px_-12px_rgba(19,50,74,0.25)] text-left';
const fieldLabel = 'text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-3';
const field = 'rounded-xl border border-line px-2.5 py-1.5 text-sm text-navy';

function StartTripSnippet() {
  return (
    <div className={`${card} p-3.5`}>
      <p className={fieldLabel}>Trip name</p>
      <p className={`${field} mt-1 font-semibold`}>Al Ain day trip</p>
      <div className="mt-2 grid grid-cols-[1fr_auto] gap-2">
        <div>
          <p className={fieldLabel}>Dates</p>
          <p className={`${field} mt-1`}>14 – 15 Nov</p>
        </div>
        <div>
          <p className={fieldLabel}>Currency</p>
          <p className={`${field} mt-1 font-bold`}>AED</p>
        </div>
      </div>
    </div>
  );
}

function MembersSnippet() {
  const members = ['Anil', 'Priya', 'The Mehtas', 'Suraj'];
  return (
    <div className={`${card} p-3.5`}>
      <p className={fieldLabel}>Members</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {members.map((m) => (
          <span key={m} className="inline-flex items-center gap-1.5 rounded-full bg-sky border border-line pl-1 pr-2.5 py-0.5 text-xs font-semibold text-navy">
            <Avatar name={m} tone="navy" size="sm" />
            {m}
          </span>
        ))}
        <span className="inline-flex items-center rounded-full border border-dashed border-line-2 px-2.5 py-0.5 text-xs font-semibold text-ink-3">+ Add</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-sky px-2.5 py-1.5">
        <span className="font-mono text-xs text-ink-2 truncate">tripsplit…/m/k3Fq…</span>
        <span className="shrink-0 rounded-full bg-[#1f7a4d] px-2.5 py-0.5 text-[0.6875rem] font-bold text-white">Send link</span>
      </div>
    </div>
  );
}

function AddExpenseSnippet() {
  return (
    <div className={`${card} p-3.5`}>
      <p className={fieldLabel}>Paid by</p>
      <div className="mt-1 flex items-center gap-2 rounded-xl border border-line px-2.5 py-1.5">
        <Avatar name="Priya" tone="sunset" size="sm" />
        <span className="font-semibold text-navy text-sm">Priya</span>
      </div>
      <div className="mt-2 grid grid-cols-[1fr_auto] gap-2">
        <span className={field}>Fuel</span>
        <span className={`${field} font-bold`}>280 AED</span>
      </div>
      <span className="mt-2.5 flex h-8 items-center justify-center rounded-full bg-teal text-sm font-bold text-white">Add expense</span>
    </div>
  );
}

function ShareSnippet() {
  const chips: [string, boolean][] = [['Anil', true], ['Priya', true], ['Mehtas', true], ['Suraj', false]];
  return (
    <div className={`${card} p-3.5`}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-semibold text-navy text-sm">Entry tickets</span>
        <span className="font-display font-bold text-navy">120 AED</span>
      </div>
      <p className={`${fieldLabel} mt-2`}>Shared by</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {chips.map(([name, on]) =>
          on ? (
            <span key={name} className="inline-flex items-center gap-1 rounded-full border border-teal-mid bg-teal-soft px-2.5 py-0.5 text-xs font-semibold text-teal-2">
              {tick}{name}
            </span>
          ) : (
            <span key={name} className="inline-flex rounded-full border border-[#eef2f6] bg-sky px-2.5 py-0.5 text-xs text-[#8a9bab]">{name}</span>
          ),
        )}
      </div>
      <p className="mt-2.5 rounded-lg bg-sky px-2.5 py-1.5 text-xs text-ink-2">Split between <b className="text-navy">3 members</b></p>
    </div>
  );
}

function SettleSnippet() {
  const rows = [
    { from: 'Suraj', to: 'Anil', amount: '103' },
    { from: 'Priya', to: 'Anil', amount: '69' },
  ];
  return (
    <div className={`${card} overflow-hidden`}>
      <div className="flex items-center justify-between gap-2 bg-navy px-3.5 py-2.5 text-white">
        <span className="text-sm font-semibold">Who pays whom</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide text-[#d7e2ec]">Example</span>
      </div>
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.from} className="grid grid-cols-[minmax(0,1fr)_3.75rem_minmax(0,1fr)] items-center gap-2 px-3 py-2.5">
            <span className="text-right text-sm font-semibold text-navy">{r.from}</span>
            <span className="flex flex-col items-center">
              <span className="font-display text-sm font-bold text-navy">{r.amount}</span>
              <span aria-hidden="true" className="flex items-center w-full text-teal my-0.5">
                <span className="h-0.5 flex-1 bg-current rounded-full" />
                <svg width="10" height="10" viewBox="0 0 12 12" className="-ml-1"><path d="M2 1.5l5 4.5-5 4.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="sr-only">{`${r.from} pays ${r.to} ${r.amount} AED`}</span>
            </span>
            <span className="text-sm font-semibold text-navy">{r.to}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line px-3.5 py-2 text-xs text-ink-2">Copy for WhatsApp · Print or PDF</p>
    </div>
  );
}

export interface Step {
  title: string;
  short: string;
  body: string;
  panel: string;
  dot: string;
  snippet: ReactNode;
}

const STEPS: Step[] = [
  { title: 'Start a trip', short: 'Start', body: 'Give it a name, the dates and the currency you’ll pay in. Only you, the trip admin, need an account.', panel: 'bg-[#e3ebf3]', dot: 'bg-navy', snippet: <StartTripSnippet /> },
  { title: 'Add members', short: 'Members', body: 'Add everyone on the trip. A member can be one person or a whole family. Each gets a private link to add their own expenses, with no account needed.', panel: 'bg-sunset-soft', dot: 'bg-sunset', snippet: <MembersSnippet /> },
  { title: 'Add expenses', short: 'Expenses', body: 'Whoever paid adds what it was and how much, along the way or at the end. You can add expenses for anyone too.', panel: 'bg-teal-soft', dot: 'bg-teal-mid', snippet: <AddExpenseSnippet /> },
  { title: 'Choose who shares it', short: 'Share', body: 'Tick who each expense was for. Skipped the kayaks? Leave that member off and the shares adjust.', panel: 'bg-sunset-soft', dot: 'bg-sunset', snippet: <ShareSnippet /> },
  { title: 'Settle up', short: 'Settle', body: 'TripSplit works out the fewest payments. Share the result in your group chat, then mark the trip completed.', panel: 'bg-[#e3ebf3]', dot: 'bg-teal', snippet: <SettleSnippet /> },
];

const stepNumber = (i: number, extra = '') => (
  <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-white ${extra}`} aria-hidden="true">
    {i + 1}
  </span>
);

/** Phones and tablets: every step listed, text (number beside the title) then picture. */
function StackedSteps({ className = '' }: { className?: string }) {
  return (
    <ol className={`space-y-4 ${className}`}>
      {STEPS.map((s, i) => (
        <li key={s.title} className="rounded-[24px] bg-white border border-line overflow-hidden">
          <div className="p-5">
            <div className="flex items-center gap-3">
              {stepNumber(i)}
              <h3 className="font-display text-xl font-bold text-navy">{s.title}</h3>
            </div>
            <p className="mt-1.5 text-ink-2 leading-relaxed">{s.body}</p>
          </div>
          <div className={`${s.panel} flex items-center justify-center px-5 py-6`} aria-hidden={i < 4 ? true : undefined}>
            {s.snippet}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function HowItWorks() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <RoadExample />
      <StackedSteps className="lg:hidden" />
      <div className="hidden lg:block">
        <StepTabs steps={STEPS} />
      </div>
    </div>
  );
}
