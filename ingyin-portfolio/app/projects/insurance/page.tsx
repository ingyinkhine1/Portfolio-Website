"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const dashboardPages = [
  {
    number: "01",
    title: "Competitor Analysis",
    description:
      "Competitive benchmarking across insurers with dynamic metric selection for APE, GWP, FYP, and new business policies, together with ranking and market-share analysis.",
    image: "/projects/insurance/competitor-analysis.png",
  },
  {
    number: "02",
    title: "Channel Analysis",
    description:
      "Analysis of Banca and Agency performance, including channel contribution, monthly trends, company-level performance, and channel mix.",
    image: "/projects/insurance/channel-analysis.png",
  },
];

export default function InsuranceProjectPage()
 {const [showVideo, setShowVideo] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* HERO */}
      <section className="px-6 pt-10 pb-16">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="text-sm text-violet-400 hover:text-violet-300 transition"
          >
            ← Back to Home
          </Link>

          <div className="mt-12 max-w-4xl">
            <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase">
              Insurance · Power BI
            </p>

            <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight">
              Insurance Market
              <span className="block text-violet-400">
                Performance Analysis
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-slate-300 leading-8 max-w-3xl">
              An interactive Power BI market intelligence dashboard analyzing
              insurance market performance, competitive positioning, market
              concentration, and distribution channel dynamics.
            </p>
          </div>

          {/* PROJECT INFO */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            <InfoCard title="Industry" value="Insurance" />
            <InfoCard title="Platform" value="Power BI" />
            <InfoCard title="Techniques" value="DAX · Power Query" />
            <InfoCard title="Focus" value="Performance Analysis" />
          </div>
        </div>
      </section>

      {/* HERO DASHBOARD */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <button
            type="button"
            onClick={() =>
              setSelectedImage("/projects/insurance/market-overview.png")
            }
            className="block w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl cursor-zoom-in hover:border-violet-500 transition"
          >
            <Image
              src="/projects/insurance/market-overview.png"
              alt="Insurance Market Overview Power BI Dashboard"
              width={1600}
              height={900}
              priority
              className="w-full h-auto"
            />
          </button>

          <p className="text-center text-sm text-slate-500 mt-3">
            Click dashboard to enlarge
          </p>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="px-6 py-20 border-y border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase">
              Project Overview
            </p>

            <h2 className="text-3xl font-bold mt-3">
              From market data to competitive intelligence
            </h2>
          </div>

          <div className="text-slate-300 leading-8">
            <p>
              This project explores insurance market performance from three
              perspectives: overall market performance, competitive positioning,
              and distribution channel performance.
            </p>

            <p className="mt-5">
              The report combines premium, policy, company, channel, and time
              dimensions to provide an executive-level view while still allowing
              users to explore individual competitors and business segments.
            </p>
          </div>
        </div>
      </section>

      {/* BUSINESS QUESTIONS */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase">
            Business Questions
          </p>

          <h2 className="text-3xl font-bold mt-3">
            What the dashboard is designed to answer
          </h2>

          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {[
              "How is the overall insurance market performing over time?",
              "Which insurers lead the market and how concentrated is market share?",
              "How do competitors compare across APE, GWP, FYP and new business policies?",
              "How do Banca and Agency contribute to overall market performance?",
            ].map((question, index) => (
              <div
                key={question}
                className="flex gap-4 p-6 rounded-xl bg-slate-900 border border-slate-800"
              >
                <span className="text-violet-400 font-semibold">
                  0{index + 1}
                </span>

                <p className="text-slate-300">{question}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD PAGES */}
      <section className="px-6 py-20 bg-slate-900/30 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase">
            Dashboard
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Detailed analytical views
          </h2>

          <div className="mt-16 space-y-24">
            {dashboardPages.map((page) => (
              <article key={page.number}>
                <div className="grid lg:grid-cols-[120px_1fr] gap-6 mb-8">
                  <div className="text-5xl font-bold text-violet-500/40">
                    {page.number}
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold">
                      {page.title}
                    </h3>

                    <p className="mt-3 text-slate-400 leading-7 max-w-3xl">
                      {page.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedImage(page.image)}
                  className="block w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl cursor-zoom-in hover:border-violet-500 transition"
                >
                  <Image
                    src={page.image}
                    alt={`${page.title} Power BI dashboard`}
                    width={1600}
                    height={900}
                    className="w-full h-auto"
                  />
                </button>

                <p className="text-center text-sm text-slate-500 mt-3">
                  Click dashboard to enlarge
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* KEY INSIGHTS */}
      <section className="px-6 py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase">
            Key Insights
          </p>

          <h2 className="text-3xl font-bold mt-3">
            What the analysis reveals
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
              <span className="text-violet-400 text-sm font-semibold">
                01
              </span>

              <h3 className="text-xl font-semibold mt-4">
                Concentrated Market
              </h3>

              <p className="text-slate-400 mt-3 leading-7">
                The market leader accounts for approximately 42.5% of total
                APE, while the top three insurers collectively contribute
                around 73.5%.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
              <span className="text-violet-400 text-sm font-semibold">
                02
              </span>

              <h3 className="text-xl font-semibold mt-4">
                Banca-Led Distribution
              </h3>

              <p className="text-slate-400 mt-3 leading-7">
                Banca contributes approximately 91.7% of total APE compared
                with 8.3% from Agency, showing a strong concentration in the
                bancassurance channel.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
              <span className="text-violet-400 text-sm font-semibold">
                03
              </span>

              <h3 className="text-xl font-semibold mt-4">
                Clear Competitive Gap
              </h3>

              <p className="text-slate-400 mt-3 leading-7">
                The leading insurer generates approximately 54.8M in APE,
                substantially ahead of the next-largest competitors at
                around 20M.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL APPROACH */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase">
            Technical Approach
          </p>

          <h2 className="text-3xl font-bold mt-3">
            Tools & techniques
          </h2>

          <div className="flex flex-wrap gap-3 mt-8">
            {[
              "Power BI",
              "Power Query",
              "DAX",
              "Data Modeling",
              "Dynamic KPI Selection",
              "Time Intelligence",
              "Conditional Formatting",
              "Data Visualization",
            ].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT FILES */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 md:p-12">
            <p className="text-violet-400 text-sm font-semibold tracking-[0.2em] uppercase">
              Project Files
            </p>

            <h2 className="text-3xl font-bold mt-3">
              Explore the working dashboard
            </h2>

            <p className="text-slate-400 mt-4 max-w-2xl">
              A dashboard walkthrough and downloadable Power BI project file
              will be available with this case study.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button
  onClick={() => setShowVideo(true)}
  className="px-6 py-3 rounded-lg bg-purple-700 text-white hover:bg-purple-600 transition"
>
  Watch Dashboard Walkthrough ▶
</button>

  <a
  href="https://github.com/ingyinkhine1/Portfolio-Website/tree/main/ingyin-portfolio/projects/insurance-market-analysis"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-3 rounded-lg border border-purple-500/50 text-purple-300 hover:bg-purple-500/10 transition"
>
  View GitHub / PBIX →
</a>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-6 z-50 text-white text-4xl hover:text-violet-300"
            aria-label="Close dashboard preview"
          >
            ×
          </button>

          <div
            className="relative w-full max-w-[1500px] max-h-[95vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Power BI dashboard enlarged view"
              width={1600}
              height={900}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      )}
      {showVideo && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 md:p-8"
    onClick={() => setShowVideo(false)}
  >
    <div
      className="relative w-full max-w-6xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* CLOSE BUTTON */}
      <button
        type="button"
        onClick={() => setShowVideo(false)}
        className="absolute top-4 right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-white text-3xl font-bold text-slate-900 shadow-xl transition hover:bg-violet-200"
        aria-label="Close walkthrough"
      >
        ×
      </button>

      {/* VIDEO */}
      <video
        controls
        autoPlay
        muted
        playsInline
        className="w-full max-h-[90vh] rounded-2xl bg-black shadow-2xl"
      >
        <source
          src="/projects/insurance/dashboard-walkthrough.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
    </div>
  </div>
)}
    </main>
  );
}

function InfoCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-xs uppercase tracking-wider text-slate-500">
        {title}
      </p>

      <p className="mt-2 font-semibold text-slate-200">
        {value}
      </p>
    </div>
  );
}