import Link from "next/link";

export default function RetailProjectPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-cyan-400 hover:text-cyan-300">
          ← Back to Home
        </Link>

        <h1 className="mt-8 text-5xl font-bold">
          Retail Sales Dashboard
        </h1>

        <p className="mt-6 text-lg text-slate-300">
          A Power BI dashboard analysing retail sales, profit, product
          performance, customer segments and regional trends.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="font-semibold">Industry</h3>
            <p className="mt-2 text-slate-400">Retail</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="font-semibold">Tools</h3>
            <p className="mt-2 text-slate-400">
              Power BI, Power Query, DAX
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="font-semibold">Status</h3>
            <p className="mt-2 text-green-400">In Progress</p>
          </div>
        </div>
      </div>
    </main>
  );
}