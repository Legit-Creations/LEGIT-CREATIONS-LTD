import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NEWSLETTER_ADMIN_COOKIE, isNewsletterAdminSessionValid } from "@/lib/newsletter-admin-auth";
import { newsletterDb } from "@/lib/newsletter-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Subscriber = { id: string; email: string; status: string; created_at: Date; confirmed_at: Date | null };

export default async function NewsletterAdminPage() {
  const cookieStore = await cookies();
  if (!isNewsletterAdminSessionValid(cookieStore.get(NEWSLETTER_ADMIN_COOKIE)?.value)) redirect("/admin/newsletter/login");

  const sql = newsletterDb();
  const statsRows = await sql.unsafe(
    "SELECT count(*) FILTER (WHERE status = 'active')::int AS active, count(*) FILTER (WHERE status = 'pending')::int AS pending, count(*) FILTER (WHERE status = 'unsubscribed')::int AS unsubscribed, count(*)::int AS total FROM public.newsletter_subscribers",
  );
  const stats = statsRows[0] ?? { active: 0, pending: 0, unsubscribed: 0, total: 0 };
  const subscribers = await sql.unsafe<Subscriber[]>(
    "SELECT id, email, status, created_at, confirmed_at FROM public.newsletter_subscribers ORDER BY created_at DESC LIMIT 100",
  );
  const date = (value: Date | null) => value ? new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(value) : "—";

  return (
    <main className="min-h-screen bg-[#FDFBF7] px-5 py-10 text-[#201914] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-start justify-between gap-5 border-b border-[#2A1006]/15 pb-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B43]">Legit Creations Ltd</p>
            <h1 className="mt-3 font-[var(--font-alata)] text-3xl sm:text-4xl">Newsletter audience</h1>
            <p className="mt-2 text-sm text-[#5E5148]">Subscriber records and consent status · Preview administration</p>
          </div>
          <a href="/api/newsletter/admin/logout" className="border border-[#2A1006]/20 px-4 py-2 text-sm transition hover:bg-[#F4EFE8]">Sign out</a>
        </header>
        <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Subscriber totals">
          {([["Total records", stats.total], ["Active subscribers", stats.active], ["Awaiting confirmation", stats.pending], ["Unsubscribed", stats.unsubscribed]] as const).map(([label, value]) => (
            <article key={label} className="border border-[#2A1006]/10 bg-white p-5"><p className="text-xs text-[#887C72]">{label}</p><p className="mt-3 font-[var(--font-alata)] text-3xl tabular-nums">{value}</p></article>
          ))}
        </section>
        <section className="mt-10">
          <h2 className="font-[var(--font-alata)] text-2xl">Recent subscribers</h2>
          <p className="mt-1 text-sm text-[#887C72]">Latest 100 records. Only confirmed active addresses should receive campaigns.</p>
          <div className="mt-5 overflow-x-auto border border-[#2A1006]/10 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-[#F4EFE8] text-xs uppercase tracking-wide text-[#5E5148]"><tr><th className="px-4 py-3 font-semibold">Email</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Joined</th><th className="px-4 py-3 font-semibold">Confirmed</th></tr></thead>
              <tbody>
                {subscribers.map((subscriber) => <tr key={subscriber.id} className="border-t border-[#2A1006]/10"><td className="px-4 py-3">{subscriber.email}</td><td className="px-4 py-3 capitalize">{subscriber.status}</td><td className="px-4 py-3 text-[#5E5148]">{date(subscriber.created_at)}</td><td className="px-4 py-3 text-[#5E5148]">{date(subscriber.confirmed_at)}</td></tr>)}
                {subscribers.length === 0 && <tr><td colSpan={4} className="px-4 py-10 text-center text-[#887C72]">No subscribers yet. New subscriptions will appear here.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
