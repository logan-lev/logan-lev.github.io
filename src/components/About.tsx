export default function About() {
  return (
    <section id="about" className="section-padding max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-shrink-0">
          <img
            src="/headshot.jpeg"
            alt="Logan Levine"
            className="w-36 h-36 rounded-2xl object-cover shadow-2xl shadow-indigo-500/20 ring-2 ring-indigo-500/30"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-2">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-600 rounded mb-6" />
          <p className="text-slate-300 text-lg leading-relaxed mb-4">
            I'm a Computer Science graduate from the University of Delaware (GPA 3.6, 5× Dean's List)
            with a concentration in Artificial Intelligence and Robotics. I build full-stack web
            applications, AI-powered tools, and data pipelines. Most recently I built Dead Orbit, a
            daily murder mystery where every suspect is an LLM running entirely in your browser, and
            I co-founded ExoCollect, an educational gaming startup that ships to real users.
          </p>
          <p className="text-slate-400 leading-relaxed">
            My work spans from fine-tuning large language models and evaluating Vision-Language Models
            to crafting polished React UIs and scalable Django backends. I care deeply about writing
            clean, maintainable code and shipping products that actually solve problems.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            {[
              { label: 'loganlevine29@gmail.com', href: 'mailto:loganlevine29@gmail.com', icon: '✉' },
              { label: 'linkedin.com/in/logan-lev', href: 'https://www.linkedin.com/in/logan-lev', icon: '💼' },
              { label: 'github.com/logan-lev', href: 'https://github.com/logan-lev', icon: '🐙' },
            ].map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-indigo-300 hover:text-indigo-200 transition-colors glass px-3 py-1.5 rounded-full"
              >
                <span>{icon}</span>
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
