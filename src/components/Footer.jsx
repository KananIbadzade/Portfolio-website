const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="pt-10 space-y-8">
      <section className="space-y-4 pb-8 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-sm font-semibold text-[#111111] dark:text-white">
          Education &amp; Stack
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-sm">
          <div>
            <span className="font-medium text-[#111111] dark:text-white">San José State University</span>
            <span className="text-neutral-400 dark:text-neutral-600 mx-2">/</span>
            <span className="text-neutral-600 dark:text-neutral-400">B.S. in Software Engineering</span>
          </div>
          <span className="font-mono-tech text-xs text-neutral-500 dark:text-neutral-400">
            Expected May 2027
          </span>
        </div>

        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          <span className="text-[#111111] dark:text-neutral-200 font-medium">Core stack:</span>{' '}
          Python, Java, C++, TypeScript, SQL · PySpark, FastAPI, Spring Boot, React/Next.js · Databricks, Delta Lake, PostgreSQL, Supabase · AWS, Docker, Bazel, Linux
        </p>
      </section>

      <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-500">
        <span>© {currentYear} Kanan Ibadzade</span>
        <span className="font-mono-tech">San Jose, CA</span>
      </div>
    </footer>
  )
}

export default Footer
