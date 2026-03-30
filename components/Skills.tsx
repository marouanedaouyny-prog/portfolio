'use client'

export default function Skills() {
  const skills = [
    { name: '⚛️ React', color: 'hover:text-[#61DAFB]' },
    { name: '📘 TypeScript', color: 'hover:text-[#3178C6]' },
    { name: '🟢 Node.js', color: 'hover:text-[#339933]' },
    { name: '🎨 Figma', color: 'hover:text-[#F24E1E]' },
    { name: '💜 Next.js', color: 'hover:text-dark' },
    { name: '🐳 Docker', color: 'hover:text-[#2496ED]' },
    { name: '☁️ AWS', color: 'hover:text-[#FF9900]' },
    { name: '🗄️ PostgreSQL', color: 'hover:text-[#4169E1]' },
  ]

  return (
    <section className="w-full py-[120px] px-12 flex flex-col gap-12 bg-light">
      <div className="flex flex-col gap-4 items-center">
        <h2 className="text-4xl font-bold text-dark text-center">
          Skills &amp; Technologies
        </h2>
        <p className="text-lg text-text-secondary text-center">
          Tools and technologies I use to bring ideas to life
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="px-6 py-4 bg-gray-100 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all cursor-default"
          >
            <span className={`text-base font-medium text-dark ${skill.color} transition-colors`}>
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
