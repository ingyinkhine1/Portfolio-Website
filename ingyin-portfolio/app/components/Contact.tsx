export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 md:p-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Contact
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Let&apos;s work together
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            I am open to discussing business intelligence, data analytics,
            Power BI projects, and career opportunities.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a
              href="mailto:ingyinkhine01@gmail.com"
              className="rounded-lg bg-cyan-400 px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/ingyin-khine-igk"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-700 px-6 py-3 text-center font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/ingyinkhine1"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-700 px-6 py-3 text-center font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              GitHub
            </a>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-8">
            <p className="text-sm text-slate-500">
              Based in Myanmar · Available for remote and international
              opportunities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}