import { ArrowUpRight } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      id: 'sjsu-simulator',
      title: 'SJSU Simulator',
      status: '',
      summary:
        'Unofficial 1:1 scale multiplayer 3D browser world of San José State University with 75 landmarks, USGS LiDAR terrain, and live chat for up to 100 concurrent visitors.',
      stack: 'Three.js, JavaScript, OpenStreetMap, USGS LiDAR, Cloudflare Pages',
      github: 'https://github.com/KananIbadzade/sjsusimulator',
      live: 'https://sjsu-simulator.pages.dev/'
    },
    {
      id: 'p2p-virtual-space',
      title: 'Decentralized P2P Virtual Space',
      status: 'In Progress',
      summary:
        'Senior project building a serverless spatial conference hall and breakout rooms streaming audio, video, screen shares, and a shared whiteboard directly P2P over WebRTC.',
      stack: 'TypeScript, React, WebRTC, Trystero, Node.js',
      github: 'https://github.com/KananIbadzade/FA26-CMPE-195A_sr-project-Group-6-Carlos-Rojas',
      live: ''
    },
    {
      id: 'freshguard',
      title: 'FreshGuard — MCP State Concurrency Layer',
      status: '',
      summary:
        'Prevents AI agents from acting on stale data using version checks and optimistic concurrency control, forcing a re-read on conflict before commit.',
      stack: 'TypeScript, Convex, MCP SDK, Anthropic, React',
      github: 'https://github.com/KananIbadzade/FreshGuard',
      live: ''
    },
    {
      id: 'ai-research-assistant',
      title: 'AI Research Assistant',
      status: '',
      summary:
        'Chrome extension for AI-assisted research and auto-summarization cutting research time by 40%, served by a Dockerized Spring Boot API.',
      stack: 'Java, Spring Boot, JavaScript, Docker, Render Cloud',
      github: 'https://github.com/KananIbadzade/Research-Assistant',
      live: ''
    },
    {
      id: 'spartan-advisor',
      title: 'AI Academic Planner (SpartanAdvisor)',
      status: '',
      summary:
        'Full-stack course planning platform with an LLM assistant, transcript parsing pipelines, PostgreSQL schema, and secure auth.',
      stack: 'Next.js, React, TypeScript, Supabase, PostgreSQL, OpenAI',
      github: 'https://github.com/KananIbadzade/spartan-advisor',
      live: ''
    },
    {
      id: 'medals-predictor',
      title: 'Medals Predictor',
      status: '',
      summary:
        'Machine learning regression model predicting Olympic medal counts from GDP, population, and historical country performance data.',
      stack: 'Python, Pandas, scikit-learn',
      github: 'https://github.com/KananIbadzade/olympics-prediction',
      live: ''
    }
  ]

  return (
    <section id="projects" className="py-10 border-b border-neutral-200 dark:border-neutral-800">
      <h2 className="text-sm font-semibold text-[#111111] dark:text-white mb-6">
        Selected Projects
      </h2>

      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.id} className="space-y-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={project.live || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium text-[#111111] dark:text-white hover:underline underline-offset-4"
                >
                  {project.title}
                </a>
                {project.status && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-emerald-700 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {project.status}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 hover:text-[#111111] dark:hover:text-white transition-colors"
                  >
                    Live
                    <ArrowUpRight size={12} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 hover:text-[#111111] dark:hover:text-white transition-colors"
                  >
                    Code
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {project.summary}
            </p>

            <p className="font-mono-tech text-xs text-neutral-500 dark:text-neutral-500">
              {project.stack}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
