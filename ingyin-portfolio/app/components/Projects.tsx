import Link from "next/link";

const projects = [
  {
    title: "Insurance Performance Dashboard",
    description:
      "Analyse insurance sales, new business growth, agent productivity, product mix and channel performance.",
    tools: "Power BI · Power Query · DAX",
    href: "/projects/insurance",
  },
  {
    title: "FinTech Transaction Dashboard",
    description:
      "Analyse digital wallet transactions, revenue, customer activity and service performance.",
    tools: "Power BI · Power Query · DAX",
    href: "/projects/fintech",
  },
  {
    title: "Retail Sales Dashboard",
    description:
      "Analyse retail sales, profitability, product performance, customer segments and regional trends.",
    tools: "Power BI · Power Query · DAX",
    href: "/projects/retail",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Portfolio
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            Business intelligence projects focused on data modelling,
            dashboard design, performance analysis and actionable insights.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="group block rounded-2xl border border-slate-800 bg-slate-900 p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-950/40"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-400">
                  Power BI Project
                </span>

                <span className="text-xl text-slate-500 transition group-hover:text-cyan-400">
                  ↗
                </span>
              </div>

              <h3 className="mb-4 text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mb-6 leading-7 text-slate-400">
                {project.description}
              </p>

              <p className="text-sm font-medium text-slate-300">
                {project.tools}
              </p>

              <p className="mt-6 font-semibold text-cyan-400">
                View Case Study →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}