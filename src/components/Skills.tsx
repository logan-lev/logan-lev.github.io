const skillGroups = [
  {
    label: 'Languages & Frameworks',
    icon: '⚡',
    color: 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/20',
    tagColor: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20',
    skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'SQL', 'HTML', 'CSS', 'React', 'Django', 'Spring Boot'],
  },
  {
    label: 'AI & Data',
    icon: '🤖',
    color: 'from-violet-500/20 to-violet-500/5 border-violet-500/20',
    tagColor: 'bg-violet-500/10 text-violet-300 border border-violet-500/20',
    skills: ['Hugging Face Transformers', 'Scikit-learn', 'PEFT', 'LoRA', 'Vision-Language Models', 'Model Fine-Tuning', 'Model Evaluation', 'WebLLM', 'WebGPU', 'Prompt Engineering'],
  },
  {
    label: 'Tools & Platforms',
    icon: '🛠️',
    color: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/20',
    tagColor: 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20',
    skills: ['Git', 'GitHub', 'REST APIs', 'Oracle DB', 'SQLite', 'Unit Testing', 'Vitest', 'GitHub Actions', 'Vite', 'Tailwind CSS', 'UI/UX'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-violet-600 rounded mx-auto" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {skillGroups.map(({ label, icon, color, tagColor, skills }) => (
          <div
            key={label}
            className={`glass rounded-2xl p-6 bg-gradient-to-br ${color}`}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">{icon}</span>
              <h3 className="font-semibold text-white text-sm">{label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className={`text-xs px-2.5 py-1 rounded-full font-medium ${tagColor}`}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
