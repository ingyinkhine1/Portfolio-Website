import Link from "next/link";

export default function InsuranceProjectPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <Link
          href="/"
          className="text-cyan-400 hover:text-cyan-300"
        >
          ← Back to Home
        </Link>

        <h1 className="text-5xl font-bold mt-8">
          Insurance Performance Dashboard
        </h1>

        <p className="text-slate-300 mt-6 text-lg">
          A fictional insurance company dashboard built in Power BI for portfolio purposes.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h3 className="font-semibold">Industry</h3>
            <p className="text-slate-400 mt-2">Insurance</p>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h3 className="font-semibold">Tools</h3>
            <p className="text-slate-400 mt-2">
              Power BI, Power Query, DAX
            </p>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h3 className="font-semibold">Status</h3>
            <p className="text-green-400 mt-2">
              In Progress
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}