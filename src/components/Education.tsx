export default function Education() {
  return (
    <section id="education" className="section-padding max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">
          <span className="gradient-text">Education</span>
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-600 rounded mx-auto" />
      </div>

      <div className="glass rounded-2xl p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">University of Delaware</h3>
            <p className="text-indigo-300 font-medium mt-1">
              B.S. Computer Science — AI &amp; Robotics Concentration
            </p>
          </div>
          <div className="text-right">
            <span className="glass px-4 py-1.5 rounded-full text-sm text-slate-300">
              Graduated May 2025
            </span>
            <p className="text-indigo-400 font-semibold mt-2">GPA: 3.6</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {['5× Dean\'s List', 'AI & Robotics', 'Full-Stack Dev', 'Machine Learning'].map((badge) => (
            <span
              key={badge}
              className="text-sm px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Capstone */}
        <div className="border-t border-white/10 pt-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-base">
              🔬
            </div>
            <div>
              <h4 className="font-semibold text-white">Capstone Project — Center for Clean Hydrogen</h4>
              <p className="text-slate-400 text-sm">University of Delaware · Sep 2024 – May 2025</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {['Python', 'BeautifulSoup', 'HTML', 'Data Cleaning'].map((t) => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {t}
              </span>
            ))}
          </div>

          <ul className="space-y-2">
            {[
              'Designed and built a scalable web scraper to aggregate hydrogen-related course data from 50+ U.S. university catalogs, enabling nationwide program analysis.',
              'Standardized and cleaned academic program data to reduce manual research effort and improve consistency across institutions.',
              'Delivered a structured dataset that supported outreach strategy and informed curriculum development for clean energy initiatives.',
            ].map((b, i) => (
              <li key={i} className="text-slate-300 text-sm leading-relaxed flex gap-2">
                <span className="text-emerald-400 mt-1 flex-shrink-0">›</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
