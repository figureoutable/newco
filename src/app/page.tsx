import Link from "next/link";

const neonBorder =
  "relative rounded-3xl border border-sky-200 bg-white/80 shadow-[0_0_20px_rgba(56,189,248,0.18)] backdrop-blur-xl";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-6 md:px-8">
        {/* Nav */}
        <header className="mb-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.45)]" />
            <span className="font-display text-xl tracking-tight">
              NewCo Leads
            </span>
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/login"
              className="rounded-full border border-slate-300 px-4 py-1.5 text-slate-700 transition hover:border-sky-400 hover:text-sky-800"
            >
              Login
            </Link>
              <Link
                href="/signup"
                className="rounded-full bg-sky-400 px-4 py-1.5 font-medium text-slate-950 shadow-[0_0_16px_rgba(56,189,248,0.5)] transition hover:bg-sky-300"
            >
              Start Receiving Leads
            </Link>
          </nav>
        </header>

        <main className="grid flex-1 gap-10 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)] md:items-center">
          {/* Hero */}
          <section className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3 py-1 text-xs text-sky-700 shadow-[0_0_10px_rgba(56,189,248,0.2)]">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Daily Companies House incorporations, direct to your inbox, the next day.
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
                3,000+ Fresh UK Business Leads.
                <span className="block text-sky-300">
                  Every Single Day.
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
                Get every newly incorporated company from Companies House
                delivered as a CSV the morning after registration.{" "}
                <span className="font-semibold text-sky-600">
                  £100/month. Cancel anytime.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="rounded-full bg-sky-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_18px_rgba(56,189,248,0.45)] transition hover:bg-sky-400"
              >
                Start Receiving Leads
              </Link>
              <Link
                href="#sample"
                className="text-sm text-sky-700 underline-offset-4 hover:underline"
              >
                View sample CSV
              </Link>
            </div>

            <div className="grid gap-4 text-xs text-slate-600 sm:grid-cols-3 md:text-sm">
              <div className={`${neonBorder} p-4`}>
                <h3 className="mb-1 text-sm font-semibold text-slate-900">
                  Daily Delivery
                </h3>
                <p>CSV dropped into your inbox everyday.</p>
              </div>
              <div className={`${neonBorder} p-4`}>
                <h3 className="mb-1 text-sm font-semibold text-slate-900">
                  90,000–120,000 leads/month
                </h3>
                <p>Only fresh incorporations. No aged, recycled, or resold data.</p>
              </div>
              <div className={`${neonBorder} p-4`}>
                <h3 className="mb-1 text-sm font-semibold text-slate-900">
                  Cancel anytime
                </h3>
                <p>No contracts. Manage billing directly in your dashboard.</p>
              </div>
            </div>
          </section>

          {/* Data preview / card */}
          <section
            className={`${neonBorder} overflow-hidden p-5 md:p-6 lg:p-7`}
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-sky-600/90">
                  Companies House Stream
                </p>
                <p className="text-sm text-slate-600">
                  Next-morning CSV of all new incorporations.
                </p>
              </div>
              <span className="rounded-full bg-sky-50 px-3 py-1 text-[10px] font-medium text-sky-700 ring-1 ring-sky-300/80">
                B2B Lead Feed
              </span>
            </div>

            <div className="mb-4 rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center gap-1 border-b border-slate-100 px-3 py-2 text-[10px] text-slate-500">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                newco-leads-2026-03-18.csv
              </div>
              <div className="overflow-x-auto text-xs">
                <table className="min-w-full border-separate border-spacing-y-0.25">
                  <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-3 py-2 text-left font-medium">
                        Company Name
                      </th>
                      <th className="px-3 py-2 text-left font-medium">
                        Number
                      </th>
                      <th className="px-3 py-2 text-left font-medium">
                        Inc. Date
                      </th>
                      <th className="px-3 py-2 text-left font-medium">
                        SIC
                      </th>
                      <th className="px-3 py-2 text-left font-medium">
                        Director
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-[11px]/tight text-slate-700">
                    <tr className="bg-sky-50">
                      <td className="px-3 py-1.5">Eclipse Analytics Ltd</td>
                      <td className="px-3 py-1.5">15500001</td>
                      <td className="px-3 py-1.5">2026-03-15</td>
                      <td className="px-3 py-1.5">62020</td>
                      <td className="px-3 py-1.5">Emily Carter</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="px-3 py-1.5">Northbridge Consulting LLP</td>
                      <td className="px-3 py-1.5">OC450102</td>
                      <td className="px-3 py-1.5">2026-03-15</td>
                      <td className="px-3 py-1.5">70229</td>
                      <td className="px-3 py-1.5">James Howard</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="px-3 py-1.5">
                        Brightline Recruitment Ltd
                      </td>
                      <td className="px-3 py-1.5">15500002</td>
                      <td className="px-3 py-1.5">2026-03-15</td>
                      <td className="px-3 py-1.5">78109</td>
                      <td className="px-3 py-1.5">Sophie Turner</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <p>
                File includes{" "}
                <span className="font-semibold text-sky-700">
                  company name, number, incorporation date, registered address,
                  SIC code, director name
                </span>
                .
              </p>
              <Link
                href="/sample-companies-house.csv"
                className="whitespace-nowrap rounded-full border border-sky-200 bg-white px-3 py-1.5 text-[11px] font-medium text-sky-700 shadow-[0_0_10px_rgba(56,189,248,0.25)] transition hover:bg-sky-50"
              >
                Download sample CSV
              </Link>
            </div>
          </section>
        </main>

        {/* Who it's for + pricing */}
        <section className="mt-16 grid gap-8 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)]">
          <div className="space-y-4">
            <h2 className="font-display text-2xl text-slate-900 md:text-3xl">
              Built for teams who live on fresh data.
            </h2>
            <div className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="mb-1 text-sm font-semibold text-sky-700">
                  Accountants
                </h3>
                <p className="text-xs text-slate-600">
                  Reach new company directors proactively with incorporation,
                  year-end, and registered office services.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="mb-1 text-sm font-semibold text-sky-700">
                  Sales Agencies
                </h3>
                <p className="text-xs text-slate-600">
                  Pipe a constant stream of high-intent leads into your outbound
                  sequences.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="mb-1 text-sm font-semibold text-sky-700">
                  Recruiters
                </h3>
                <p className="text-xs text-slate-600">
                  Spot new teams before they hire publicly: finance, ops,
                  sales, and early leadership.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="mb-1 text-sm font-semibold text-sky-700">
                  Business Development
                </h3>
                <p className="text-xs text-slate-600">
                  Plug the firehose of incorporations directly into your CRM or
                  enrichment stack.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="mb-1 text-sm font-semibold text-sky-700">
                  Specialist Software Vendors
                </h3>
                <p className="text-xs text-slate-600">
                  Niche SaaS teams building vertical products for specific sectors
                  – from GP practices to law firms, dentists, and beyond.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4" id="sample">
            <div className={`${neonBorder} flex flex-col justify-between p-6`}>
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-700/90">
                  Pricing
                </p>
                <h2 className="font-display text-3xl text-slate-900">
                  £100/month
                </h2>
                <p className="text-sm text-slate-600">
                  One simple plan. Unlimited CSV downloads. All newly
                  incorporated UK companies.
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  <li>✓ Daily CSV delivered to your inbox</li>
                  <li>✓ 90,000–120,000 fresh records every month</li>
                  <li>✓ Companies House source, no resellers</li>
                  <li>✓ Cancel anytime from the dashboard</li>
                </ul>
              </div>
              <div className="mt-5 space-y-2">
                <Link
                  href="/signup"
                  className="flex items-center justify-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_18px_rgba(56,189,248,0.45)] transition hover:bg-sky-400"
                >
                  Start Receiving Leads
                </Link>
                <p className="text-center text-[11px] text-slate-500">
                  No setup fee. VAT may apply. You can cancel with one click.
                </p>
              </div>
            </div>

            <div className="grid gap-3 text-xs text-slate-700 sm:grid-cols-2">
              <div className={`${neonBorder} p-4`}>
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold text-sky-700">
                    Enrich lead data
                  </h3>
                  <span className="whitespace-nowrap rounded-full bg-sky-50 px-3 py-1 text-[10px] font-medium text-sky-700 ring-1 ring-sky-200/70">
                    Custom pricing
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    Enrich with LinkedIn, email, and phone where possible
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    Target decision-makers faster with cleaner contact data
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    Pricing based on SIC code focus and geography
                  </li>
                </ul>
              </div>
              <div className={`${neonBorder} p-4`}>
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold text-sky-700">
                    Done-for-you outreach
                  </h3>
                  <span className="whitespace-nowrap rounded-full bg-sky-50 px-3 py-1 text-[10px] font-medium text-sky-700 ring-1 ring-sky-200/70">
                    Custom pricing
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    Outreach systems via cold email and direct mail
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    Target new companies with end-to-end setup and execution
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    Pricing tailored to volume and channels
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
