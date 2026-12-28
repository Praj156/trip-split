import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { Logo } from '@/app/components/Logo';
import HowItWorks from '@/app/components/HowItWorks';
import { CURRENCIES } from '@/lib/validation';

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect('/dashboard');

  return (
    <div className="min-h-screen flex flex-col bg-sky text-navy">
      <header className="bg-white border-b border-line">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-[4.5rem] flex items-center justify-between gap-4" aria-label="Main">
          <Logo />
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Phones: outlined button; larger screens: plain link next to "Create a trip". */}
            <Link href="/sign-in" className="h-10 inline-flex items-center px-4 rounded-full whitespace-nowrap border border-line-2 sm:border-transparent text-[0.9375rem] font-semibold text-navy hover:bg-sky">
              Sign in
            </Link>
            {/* Hidden on phones: the hero's "Plan a trip" button sits right below and goes to the same place. */}
            <Link href="/sign-up" className="hidden sm:inline-flex h-10 items-center px-5 rounded-full whitespace-nowrap bg-navy text-white text-[0.9375rem] font-bold hover:bg-navy-2">
              Create a trip
            </Link>
          </div>
        </nav>
      </header>

      <main className="grow">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 text-center">
          <h1 className="font-display mx-auto max-w-[15em] text-[2.5rem] leading-[1.04] sm:text-[3.5rem] lg:text-[3.875rem] font-extrabold tracking-[-0.02em] text-balance">
            Every stop on the trip, split fairly.
          </h1>
          <p className="mt-4 mx-auto max-w-[34em] text-[1.0625rem] sm:text-[1.1875rem] leading-relaxed text-ink-2">
            Fuel, the cabin, that dinner nobody planned. Members add what they paid along the way, and the trip ends
            with a short list of who pays whom.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/sign-up" className="h-12 inline-flex items-center px-6 rounded-full bg-teal text-white text-base font-bold hover:bg-teal-2">
              Plan a trip, it’s free
            </Link>
          </div>
        </section>

        {/* Divider between the hero and How it works */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-line-2" />
          <span className="h-2 w-2 rounded-full bg-sunset" />
          <span className="h-2 w-2 rounded-full bg-teal-mid" />
          <span className="h-2 w-2 rounded-full bg-navy" />
          <span className="h-px flex-1 bg-line-2" />
        </div>

        {/* How it works: the example trip as a road, then the five steps */}
        <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-14 sm:pb-16">
          <h2 className="font-display text-[1.75rem] sm:text-[2.125rem] font-extrabold tracking-[-0.01em]">How it works</h2>
          <div className="mt-6">
            <HowItWorks />
          </div>
          <div className="mt-4 rounded-[20px] bg-white border border-line px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <p className="font-display text-lg font-bold text-navy shrink-0">Works in your currency</p>
            <ul className="flex flex-wrap gap-2" aria-label="Supported currencies">
              {CURRENCIES.map((c) => (
                <li key={c.code} title={c.label} className="px-3 py-1 rounded-full bg-sky text-sm font-bold text-navy">
                  {c.code}
                </li>
              ))}
            </ul>
          </div>
        </section>

      </main>

      <footer className="bg-navy text-[#d7e2ec]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="font-display text-2xl font-bold text-white">Back from a trip? Settle it tonight.</p>
            <p className="mt-1 text-[0.9375rem]">Only the trip admin needs an account. © {new Date().getFullYear()} TripSplit</p>
          </div>
          <Link href="/sign-up" className="self-start md:self-auto h-12 inline-flex items-center px-6 rounded-full bg-peach text-navy font-bold hover:bg-sunset">
            Create your first trip
          </Link>
        </div>
      </footer>
    </div>
  );
}
