const projects = [
  {
    title: 'Dead Orbit',
    description:
      'A Wordle-style daily murder mystery aboard a space station. Five suspects are played by Llama 3.2 3B running entirely in the browser via WebGPU, with no server or API costs. A seeded generator builds a new, always-solvable case each day, and each suspect\'s secrets stay locked until you show the right evidence, so the model can\'t leak the solution. Hardened against prompt injection and backed by 625 tests.',
    tags: ['TypeScript', 'WebLLM', 'WebGPU', 'Vite', 'Vitest', 'GitHub Actions'],
    github: 'https://github.com/logan-lev/ai_murder_mystery',
    live: 'https://logan-lev.github.io/ai_murder_mystery/',
    gradient: 'from-rose-500 to-indigo-600',
    icon: '🔪',
    badge: 'Play Daily',
  },
  {
    title: 'ExoCollect',
    description:
      'An educational gaming platform that procedurally generates virtual planets for hands-on astronomy learning. Features user authentication, player profiles, progression systems, and competitive leaderboards. Live public demo.',
    tags: ['Django', 'Python', 'PostgreSQL', 'JavaScript', 'REST APIs'],
    github: 'https://github.com/logan-lev/exocollect',
    live: 'https://exocollect.org',
    gradient: 'from-indigo-500 to-violet-600',
    icon: '🪐',
    badge: 'Alpha',
  },
  {
    title: 'Companion Crafter',
    description:
      'A sophisticated D&D 5e character creation and management web app. Multi-step character builder with live feedback, searchable item catalog, inventory management, auto-generated attacks, and currency handling.',
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/logan-lev/companion-crafter-v3',
    live: 'https://companioncrafter.vercel.app',
    gradient: 'from-violet-500 to-purple-600',
    icon: '⚔️',
    badge: null,
  },
  {
    title: 'FitTrack',
    description:
      'Full-stack web app for personal trainers to manage clients and track fitness progress. Features client profiles, health metrics (BMI, weight, measurements), historical trend analysis, and an intuitive dashboard.',
    tags: ['Flask', 'Python', 'SQLite', 'Bootstrap', 'HTML/CSS'],
    github: 'https://github.com/logan-lev/gym_client_management_system',
    gradient: 'from-emerald-500 to-cyan-600',
    icon: '💪',
    badge: null,
  },
  {
    title: 'Hydrogen Workforce Scraper',
    description:
      'University of Delaware capstone for the Center for Clean Hydrogen. A team-built web scraper targeting university course catalogs nationwide, automating data collection and cleaning to identify hydrogen-related programs and inform outreach and curriculum development.',
    tags: ['Scrapy', 'Python', 'Playwright'],
    github: 'https://github.com/logan-lev/capstone_project',
    gradient: 'from-yellow-500 to-orange-500',
    icon: '⚗️',
    badge: 'Capstone',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-600 rounded mx-auto" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(({ title, description, tags, github, live, gradient, icon, badge }) => (
          <div
            key={title}
            className="glass rounded-2xl p-6 flex flex-col hover:bg-white/[0.06] transition-colors group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-xl shadow-lg`}>
                  {icon}
                </div>
                <div>
                  <h3 className="font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {title}
                  </h3>
                  {badge && (
                    <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${gradient} text-white font-medium`}>
                      {badge}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-indigo-400 transition-colors"
                    aria-label={`Live demo, ${title}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3h7v7M10 14L21 3M21 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h5" />
                    </svg>
                  </a>
                )}
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-indigo-400 transition-colors"
                  aria-label={`GitHub — ${title}`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">
              {description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
