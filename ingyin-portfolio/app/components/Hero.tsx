
export default function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 px-6 py-12 text-white md:px-16 lg:px-24">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="text-xl font-bold tracking-wide">
          Ingyin BI Studio
        </div>

        <div className="hidden gap-8 text-sm text-slate-300 md:flex">
          <a href="#about" className="transition hover:text-sky-400">
            About
          </a>
          <a href="#projects" className="transition hover:text-sky-400">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-sky-400">
            Contact
          </a>
        </div>
      </nav>

      <div className="mx-auto flex max-w-7xl flex-col justify-center py-28 md:py-40">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
          Business Intelligence Portfolio
        </p>

        <h1 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">
          Turning business data into
          <span className="text-sky-400"> actionable insights.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
          Hi, I&apos;m Ingyin. Welcome to my Business Intelligence portfolio. 
          Here, you'll find a collection of my projects and work that showcase my skills in data analysis, visualization, and reporting. 
          Feel free to explore and reach out if you have any questions or opportunities for collaboration!
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:border-sky-400 hover:text-sky-400"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-16 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-2xl font-bold">Power BI</p>
            <p className="mt-1 text-sm text-slate-400">Core expertise</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-2xl font-bold">3</p>
            <p className="mt-1 text-sm text-slate-400">Portfolio projects</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-2xl font-bold">DAX</p>
            <p className="mt-1 text-sm text-slate-400">Advanced measures</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-2xl font-bold">SQL</p>
            <p className="mt-1 text-sm text-slate-400">Data analysis</p>
          </div>
        </div>
      </div>
    </section>
  );
}