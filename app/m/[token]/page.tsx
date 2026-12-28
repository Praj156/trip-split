import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMemberByToken } from '@/lib/access';
import { loadSerializedTrip } from '@/lib/trip-data';
import { Logo } from '@/app/components/Logo';
import ExpenseEditor from '@/app/components/ExpenseEditor';

// Personal links must never be indexed or leak through the Referer header.
export const metadata: Metadata = {
  title: 'Your trip expenses',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

export default async function MemberPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const member = await getMemberByToken(token);
  if (!member) notFound();

  const trip = await loadSerializedTrip(member.tripId);
  if (!trip) notFound();

  const me = trip.members.find((m) => m.id === member.id)!;
  const active = trip.status === 'active';

  return (
    <div className="min-h-screen flex flex-col bg-sky">
      <header className="no-print bg-white border-b border-line">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Logo size="sm" />
        </div>
      </header>

      <main className="grow">
        {/* Members only add their own expenses. The group settlement is not shown here:
            the trip organiser shares it (WhatsApp or PDF) once everyone has added theirs. */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-5 pb-8">
          <div className="space-y-4 min-w-0">
            <div className="relative overflow-hidden rounded-[24px] bg-navy text-white px-5 sm:px-7 py-6">
              <p className="text-[0.9375rem] text-[#bfe9e5] break-words">{trip.name}</p>
              <h1 className="font-display text-[1.875rem] sm:text-[2.25rem] font-extrabold leading-tight break-words">Hi {me.name}</h1>
              <p className="text-[0.9375rem] text-[#d7e2ec] mt-1.5 max-w-prose">
                {active
                  ? 'Add everything you paid for and choose which members shared each cost. Once everyone has added theirs, the trip organiser will share the final settlement with the group.'
                  : 'This trip is completed, so expenses are locked. The trip organiser will share the final settlement with the group.'}
              </p>
            </div>

            <ExpenseEditor
              mode={{ kind: 'member', token }}
              currency={trip.currency}
              readOnly={!active}
              members={trip.members.map((m) => ({ id: m.id, name: m.name }))}
              fixedPayer={{ id: me.id, name: me.name }}
              expenses={me.expenses.map((e) => ({
                id: e.id,
                paidById: me.id,
                amount: e.amount,
                description: e.description,
                sharedWithIds: e.sharedWithIds,
                createdAt: e.createdAt,
              }))}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
