export default function About() {
  const skills = [
    "Power BI",
    "DAX",
    "Power Query",
    "SQL",
    "Excel",
    "Data Modelling",
    "Business Analysis",
    "Performance Reporting",
  ];

  return (
    <section
      id="about"
      className="bg-slate-900 px-6 py-24 text-white md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
          About Me
        </p>

        <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          Combining business understanding with data analytics.
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="space-y-6 text-lg leading-8 text-slate-300">
            <p>
              I&apos;m Ingyin, a Business Intelligence and Performance
              Management professional with experience in fintech, insurance and
              business reporting.
            </p>

            <p>
              I create dashboards and analytical solutions that help
              stakeholders monitor performance, identify trends and make
              informed business decisions.
            </p>

            <p>
              My work focuses on transforming complex datasets into clear,
              useful and actionable insights.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-semibold">Core Skills</h3>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
                <p className="text-3xl font-bold text-sky-400">3+</p>
                <p className="mt-2 text-sm text-slate-400">
                  Industries analysed
                </p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
                <p className="text-3xl font-bold text-sky-400">4+</p>
                <p className="mt-2 text-sm text-slate-400">
                  Years of experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}