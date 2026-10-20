const experiences = [
  {
    company: 'Jerseystem',
    role: 'AI Implementation Strategist',
    period: 'May 2026 – Present',
    tools: ['Google Gemini', 'NotebookLM', 'AI Adoption Metrics'],
    bullets: [
      'Evaluated Google Gemini and NotebookLM for a nonprofit education environment, identifying high-impact use cases.',
      'Designed an AI usage tracking system with adoption metrics.',
      'Produced reports to guide leadership decisions.',
    ],
    accent: 'from-sky-500 to-indigo-500',
    dot: 'bg-sky-500',
  },
  {
    company: 'ExoCollect',
    role: 'Co-Founder & Full-Stack Developer',
    period: 'Aug 2025 – Present',
    tools: ['Python', 'Django', 'JavaScript', 'REST APIs'],
    bullets: [
      'Built and launched an educational web game that generates virtual planets, enabling hands-on astronomy learning.',
      'Designed and implemented end-to-end backend and frontend systems, supporting user accounts, content generation, and platform scalability.',
      'Deployed to production and incorporated real user feedback to drive iterative feature and performance improvements.',
    ],
    accent: 'from-indigo-500 to-violet-600',
    dot: 'bg-indigo-500',
  },
  {
    company: 'Tradestack',
    role: 'AI Strategy Analyst',
    period: 'Jun 2024 – Aug 2024',
    tools: ['Python', 'Vision-Language Models', 'AI Evaluation Frameworks'],
    bullets: [
      'Coordinated directly with a startup co-founder to evaluate Vision-Language Models for workflow integration.',
      'Analyzed VLM use cases for content recognition and quality control, identifying automation opportunities.',
      'Delivered decision-ready recommendations outlining technical feasibility, implementation risks, and projected business impact.',
    ],
    accent: 'from-violet-500 to-purple-600',
    dot: 'bg-violet-500',
  },
  {
    company: 'Cognizant',
    role: 'Generative AI Extern',
    period: 'Jun 2024 – Jul 2024',
    tools: ['Python', 'Machine Learning Libraries'],
    bullets: [
      'Leveraged pre-trained AI models to build and refine image and text classification systems.',
      'Increased text classification accuracy from 49.4% to 82.2% by optimizing model training and fine-tuning strategies.',
      'Implemented structured testing and evaluation to validate model improvements and prevent performance regressions.',
    ],
    accent: 'from-cyan-500 to-indigo-500',
    dot: 'bg-cyan-500',
  },
  {
    company: 'Code Ninjas',
    role: 'Coding Instructor',
    period: 'Summers 2022 – 2023, Feb 2026 – Present',
    tools: ['Python', 'JavaScript', 'Scratch'],
    bullets: [
      'Mentored 50+ students in programming fundamentals through hands-on projects.',
      'Fostered an inclusive learning environment that improved collaboration, engagement, and peer-to-peer learning.',
      'Designed supplemental activities enabling students to explore advanced concepts beyond the standard curriculum.',
    ],
    accent: 'from-emerald-500 to-cyan-500',
    dot: 'bg-emerald-500',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-600 rounded mx-auto" />
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent hidden md:block" />

        <div className="space-y-8">
          {experiences.map(({ company, role, period, tools, bullets, dot }) => (
            <div key={company} className="md:pl-14 relative">
              {/* Timeline dot */}
              <div className={`absolute left-2.5 top-5 w-3 h-3 rounded-full ${dot} -translate-x-1/2 hidden md:block shadow-lg`} />

              <div className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-white text-lg">{company}</h3>
                    <p className="text-indigo-300 font-medium text-sm">{role}</p>
                  </div>
                  <span className="text-xs text-slate-400 glass px-3 py-1 rounded-full whitespace-nowrap">
                    {period}
                  </span>
                </div>

                <ul className="space-y-2 mb-4">
                  {bullets.map((b, i) => (
                    <li key={i} className="text-slate-300 text-sm leading-relaxed flex gap-2">
                      <span className="text-indigo-400 mt-1 flex-shrink-0">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
