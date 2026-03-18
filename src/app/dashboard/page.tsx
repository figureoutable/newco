import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { stripe } from "@/lib/stripe";

export default async function DashboardPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "subscription_status, stripe_customer_id, stripe_subscription_id, email",
    )
    .eq("id", user?.id)
    .single();

  let statusLabel = "No subscription";
  let statusColor = "bg-slate-100 text-slate-700";
  if (profile?.subscription_status === "active") {
    statusLabel = "Active";
    statusColor = "bg-emerald-50 text-emerald-700";
  } else if (profile?.subscription_status === "cancelled") {
    statusLabel = "Cancelled";
    statusColor = "bg-slate-100 text-slate-600";
  } else if (profile?.subscription_status === "past_due") {
    statusLabel = "Past due";
    statusColor = "bg-amber-50 text-amber-700";
  }

  let nextBillingDate: string | null = null;
  let invoices:
    | {
        id: string;
        amount: string;
        status: string;
        date: string;
      }[]
    | null = null;

  if (profile?.stripe_customer_id) {
    const stripeCustomerId = profile.stripe_customer_id as string;
    const subs = await stripe.subscriptions.list({
      customer: stripeCustomerId,
      status: "all",
      limit: 1,
    });
    const subscription = subs.data[0];
    if (subscription?.current_period_end) {
      nextBillingDate = new Date(
        subscription.current_period_end * 1000,
      ).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }

    const stripeInvoices = await stripe.invoices.list({
      customer: stripeCustomerId,
      limit: 10,
    });

    invoices = stripeInvoices.data.map((inv) => ({
      id: inv.id,
      amount: `£${((inv.amount_paid ?? inv.amount_due) / 100).toFixed(2)}`,
      status: (inv.status ?? "unknown").replace("_", " "),
      date: new Date(inv.created * 1000).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    }));
  }

  async function cancelSubscription() {
    "use server";
    await fetch("/api/cancel-subscription", { method: "POST" });
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-sky-500 shadow-[0_0_16px_rgba(56,189,248,0.5)]" />
            <span className="font-display text-xl tracking-tight">
              NewCo Leads
            </span>
          </Link>
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span className="hidden text-slate-500 sm:inline">
              {user?.email}
            </span>
            <form
              action={async () => {
                "use server";
                const serverSupabase = createSupabaseServerClient();
                await serverSupabase.auth.signOut();
              }}
            >
              <button className="rounded-full border border-slate-300 px-3 py-1.5 text-xs text-slate-700 transition hover:border-sky-400 hover:text-sky-800">
                Log out
              </button>
            </form>
          </div>
        </header>

        <main className="grid gap-8 md:grid-cols-[minmax(0,1.2fr),minmax(0,1fr)]">
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl text-slate-900 md:text-3xl">
                  Welcome back
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Your daily CSV of newly incorporated UK companies is ready
                  every morning.
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${statusColor}`}
              >
                {statusLabel}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-[0_0_18px_rgba(56,189,248,0.22)]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
                  Subscription
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  £100/month — UK incorporations
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  All newly incorporated UK companies from Companies House,
                  delivered daily.
                </p>
                {nextBillingDate && (
                  <p className="mt-3 text-xs text-slate-500">
                    Next billing date:{" "}
                    <span className="font-medium text-sky-200">
                      {nextBillingDate}
                    </span>
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_0_10px_rgba(15,23,42,0.06)]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    CSV Access
                  </p>
                  <p className="mt-2 text-sm text-slate-700">
                    Download a recent sample CSV to integrate with your tooling.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/api/download-sample"
                    className="rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_16px_rgba(56,189,248,0.45)] transition hover:bg-sky-400"
                  >
                    Download Latest Sample CSV
                  </Link>
                  <p className="text-[11px] text-slate-500">
                    Production CSVs arrive by email each morning.
                  </p>
                </div>
              </div>
            </div>

            <form
              action={cancelSubscription}
              className="mt-4 rounded-2xl border border-rose-300/70 bg-rose-50 px-4 py-3 text-xs text-rose-800"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-rose-800">
                    Cancel subscription
                  </p>
                  <p className="mt-0.5 text-[11px] text-rose-700">
                    Are you sure? You&apos;ll lose access at the end of your
                    billing period.
                  </p>
                </div>
                <button
                  type="submit"
                  className="rounded-full border border-rose-400 bg-transparent px-4 py-1.5 text-[11px] font-semibold text-rose-800 transition hover:bg-rose-100"
                >
                  Cancel subscription
                </button>
              </div>
            </form>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Billing history
              </h2>
              <p className="text-[11px] text-slate-500">
                Powered by Stripe. Amounts include tax where applicable.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-xs">
                <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-3 py-2 text-left">Date</th>
                    <th className="px-3 py-2 text-left">Amount</th>
                    <th className="px-3 py-2 text-left">Status</th>
                    <th className="px-3 py-2 text-left">Invoice ID</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices && invoices.length > 0 ? (
                    invoices.map((inv) => (
                      <tr
                        key={inv.id}
                        className="border-t border-slate-100 text-[11px] text-slate-700"
                      >
                        <td className="px-3 py-2">{inv.date}</td>
                        <td className="px-3 py-2">{inv.amount}</td>
                        <td className="px-3 py-2 capitalize">{inv.status}</td>
                        <td className="px-3 py-2 font-mono text-[10px] text-slate-500">
                          {inv.id}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="text-[11px] text-slate-600">
                      <td className="px-3 py-4" colSpan={4}>
                        No invoices yet. Once your first payment is processed,
                        you&apos;ll see a full history here.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

