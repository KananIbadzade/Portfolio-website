const Experience = () => {
  const experiences = [
    {
      id: 'zoox',
      company: 'Zoox',
      companyUrl: 'https://zoox.com/',
      role: 'Software Engineer Intern',
      period: 'Jan 2026 – Present',
      summary:
        'Cut manual safety metric calculation time by 80% with Python, PySpark, and Databricks pipelines. Built a full-stack autonomy validation platform (React, FastAPI, PostgreSQL) on Delta Lake and Python simulation triage tooling.'
    },
    {
      id: 'aiml-club',
      company: 'AI/ML Club at SJSU',
      companyUrl: 'https://www.ai-ml-club-sjsu.com/',
      role: 'Lead Officer',
      period: 'Aug 2025 – Aug 2026',
      summary:
        'Led a 5-developer team rebuilding the club platform (Next.js, React, Supabase, Vercel CI/CD) for 250+ members and grew workshop participation to 100+ attendees.'
    },
    {
      id: 'solakair',
      company: 'Solakair',
      companyUrl: 'https://www.linkedin.com/company/solakair/',
      role: 'Machine Learning Intern',
      period: 'Sep 2025 – Dec 2025',
      summary:
        'Improved PyTorch detection inference speed by 15%, cut training time by 25% through dataset curation, and benchmarked YOLO vs. PicoDet on edge runtimes.'
    },
    {
      id: 'ul',
      company: 'UL Solutions Inc.',
      companyUrl: 'https://www.linkedin.com/company/ulsolutions/',
      role: 'Wireless Test Engineer Intern',
      period: 'May 2025 – Aug 2025',
      summary:
        'Reduced RF test setup time by 40% automating Wi-Fi, Bluetooth, and 5G workflows in Python and improved report accuracy by 20% with validation scripts.'
    },
    {
      id: 'deanza',
      company: 'De Anza College',
      companyUrl: 'https://www.linkedin.com/school/de-anza-college/',
      role: 'CS Teaching Assistant',
      period: 'Mar 2024 – Jul 2024',
      summary:
        'Mentored 50+ students in C++ and Data Structures, raising course performance by 20% and authoring 30+ coding challenges.'
    }
  ]

  return (
    <section id="experience" className="py-10 border-b border-neutral-200 dark:border-neutral-800">
      <h2 className="text-sm font-semibold text-[#111111] dark:text-white mb-6">
        Experience
      </h2>

      <div className="space-y-6">
        {experiences.map((item) => (
          <div key={item.id} className="space-y-1">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
              <div className="text-[15px]">
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#111111] dark:text-white hover:underline underline-offset-4"
                >
                  {item.company}
                </a>
                <span className="text-neutral-400 dark:text-neutral-600 mx-2">/</span>
                <span className="text-neutral-700 dark:text-neutral-300">{item.role}</span>
              </div>
              <span className="font-mono-tech text-xs text-neutral-500 dark:text-neutral-400 flex-shrink-0">
                {item.period}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {item.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
