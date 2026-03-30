'use client'

export default function About() {
  const stats = [
    { value: '50+', label: 'Projects Completed' },
    { value: '5+', label: 'Years Experience' },
    { value: '30+', label: 'Happy Clients' },
  ]

  return (
    <section id="about" className="w-full py-[120px] px-12 flex justify-between items-center gap-16 bg-light">
      <div className="hidden lg:flex w-[450px] h-[350px] rounded-2xl bg-gray-100 items-center justify-center">
        <span className="text-[150px]">🚀</span>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <h2 className="text-4xl font-bold text-dark">
          About Me
        </h2>
        <p className="text-base text-text-secondary leading-relaxed">
          I am a dedicated Automation & Data Engineer with a mission to transform complex manual 
          processes into intelligent, autonomous digital systems. My expertise lies at the 
          intersection of **AI Integration**, **Web Scraping**, and **Full-stack Development**.
        </p>
        <p className="text-base text-text-secondary leading-relaxed">
          This portfolio showcases my **Elite 20 Collection**—a series of high-performance 
          applications and APIs designed to demonstrate the power of modern automation. 
          From AI-driven content engines to complex inventory APIs, every project is 
          built with scalability and real-world utility in mind.
        </p>

        <div className="flex gap-12 pt-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-4xl font-bold text-primary">{stat.value}</span>
              <span className="text-sm font-medium text-text-secondary">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
