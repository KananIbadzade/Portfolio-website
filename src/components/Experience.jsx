const Experience = () => {
  const experiences = [
    {
      id: 'zoox',
      company: 'Zoox',
      companyUrl: 'https://zoox.com/',
      role: 'Software Engineer Intern',
      period: 'Jan 2026 – Present',
      summary:
        'System Design and Mission Assurance (SDMA) team — building data pipelines and autonomy validation tools, focused on backend systems, data infrastructure, and applied machine learning.'
    },
    {
      id: 'aiml-club',
      company: 'AI/ML Club at SJSU',
      companyUrl: 'https://www.ai-ml-club-sjsu.com/',
      role: 'Lead Officer',
      period: 'Aug 2025 – Aug 2026',
      summary:
        'Led the rebuild of the club website, collaborating with a cross-functional team to ship new features and improve platform reliability and authentication.'
    },
    {
      id: 'solakair',
      company: 'Solakair',
      companyUrl: 'https://www.linkedin.com/company/solakair/',
      role: 'Machine Learning Intern',
      period: 'Sep 2025 – Dec 2025',
      summary:
        'Worked on real-time drone detection for counter-UAS systems, prototyping and optimizing computer vision models for embedded deployment and performance tradeoffs.'
    },
    {
      id: 'ul',
      company: 'UL Solutions Inc.',
      companyUrl: 'https://www.linkedin.com/company/ulsolutions/',
      role: 'Wireless Test Engineer Intern',
      period: 'May 2025 – Aug 2025',
      summary:
        'Automated RF test configurations in Python, supporting Wi-Fi, Bluetooth, and 5G certification workflows.'
    },
    {
      id: 'deanza',
      company: 'De Anza College',
      companyUrl: 'https://www.linkedin.com/school/de-anza-college/',
      role: 'CS Teaching Assistant',
      period: 'Mar 2024 – Jul 2024',
      summary:
        'Supported C++ programming labs by helping students with data structures, algorithms, and debugging through hands-on mentoring.'
    }
  ]

  return (
    <section id="experience" className="scroll-mt-10 py-10 border-b border-neutral-200 dark:border-neutral-800">
      <h2 className="text-sm font-semibold text-black dark:text-white mb-6">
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
                  className="font-semibold text-black dark:text-white hover:underline underline-offset-4"
                >
                  {item.company}
                </a>
                <span className="text-neutral-400 dark:text-neutral-600 mx-2">/</span>
                <span className="text-black dark:text-neutral-200">{item.role}</span>
              </div>
              <span className="font-mono-tech text-xs text-neutral-700 dark:text-neutral-400 flex-shrink-0">
                {item.period}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-black dark:text-neutral-300">
              {item.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
