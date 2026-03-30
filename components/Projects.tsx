'use client'

interface Project {
  id: number
  title: string
  description: string
  icon: string
  color: string
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: 1,
      title: 'AI Customer Support Bot',
      description: 'A customizable chatbot that provides automated 24/7 support using Gemini API.',
      icon: '🤖',
      color: 'bg-blue-600',
    },
    {
      id: 2,
      title: 'AI Image Captioner',
      description: 'Analyze images and generate descriptive alt-text, captions, and tags for SEO.',
      icon: '🖼️',
      color: 'bg-purple-600',
    },
    {
      id: 3,
      title: 'AI SEO Content Generator',
      description: 'Automate SEO-optimized blog posts with metadata and headers using Gemini.',
      icon: '✍️',
      color: 'bg-emerald-600',
    },
    {
      id: 4,
      title: 'Automated Invoice System',
      description: 'Cloud-based tool that automates invoice creation and distribution.',
      icon: '📄',
      color: 'bg-amber-600',
    },
    {
      id: 5,
      title: 'Automated Lead Gen Tool',
      description: 'Scrapes LinkedIn and websites to build client lists based on specific criteria.',
      icon: '🎯',
      color: 'bg-indigo-600',
    },
    {
      id: 6,
      title: 'Automated Report Generator',
      description: 'Fetches data and generates visually appealing PDF reports for stakeholders.',
      icon: '📊',
      color: 'bg-rose-600',
    },
    {
      id: 7,
      title: 'Automated Social Scheduler',
      description: 'Automates content fetching, optimization, and peak-time posting across platforms.',
      icon: '📅',
      color: 'bg-sky-600',
    },
    {
      id: 8,
      title: 'Crypto Portfolio Tracker',
      description: 'Real-time updates on asset performance and total portfolio value via exchange APIs.',
      icon: '💰',
      color: 'bg-orange-600',
    },
    {
      id: 9,
      title: 'Custom CRM for Freelancers',
      description: 'Lightweight CRM for lead tracking, project status, and communication history.',
      icon: '👥',
      color: 'bg-teal-600',
    },
    {
      id: 10,
      title: 'E-com Competitor Tracker',
      description: 'Price monitoring engine that tracks competitor price drops and stock status.',
      icon: '🛒',
      color: 'bg-cyan-600',
    },
    {
      id: 11,
      title: 'Expense Tracker SaaS',
      description: 'Tracks income, expenses, and budget goals with interactive charts.',
      icon: '💸',
      color: 'bg-red-600',
    },
    {
      id: 12,
      title: 'Fitness Tracker SaaS',
      description: 'Manage client workouts, track progress, and provide personalized coaching.',
      icon: '🏋️',
      color: 'bg-lime-600',
    },
    {
      id: 13,
      title: 'Inventory Management API',
      description: 'REST API for handling complex inventory tracking and stock movements.',
      icon: '📦',
      color: 'bg-gray-600',
    },
    {
      id: 14,
      title: 'Job Application Autofiller',
      description: 'Automatically fills out job application forms on LinkedIn and company portals.',
      icon: '📝',
      color: 'bg-blue-500',
    },
    {
      id: 15,
      title: 'Real-Estate Data Aggregator',
      description: 'Compiles property listings from multiple sources on a map-based dashboard.',
      icon: '🏠',
      color: 'bg-yellow-600',
    },
    {
      id: 16,
      title: 'SaaS Analytics Dashboard',
      description: 'Visualizes MRR, Churn Rate, and LTV metrics from Stripe accounts.',
      icon: '📈',
      color: 'bg-violet-600',
    },
    {
      id: 17,
      title: 'SaaS Boilerplate Pro',
      description: 'Comprehensive starter kit with auth, billing, and essential UI components.',
      icon: '⚡',
      color: 'bg-fuchsia-600',
    },
    {
      id: 18,
      title: 'SaaS Waitlist Page',
      description: 'High-conversion landing page for pre-launch products with email collection.',
      icon: '⏳',
      color: 'bg-pink-600',
    },
    {
      id: 19,
      title: 'Sentiment Analysis Dashboard',
      description: 'Scrapes reviews and uses Gemini to visualize customer feedback sentiment.',
      icon: '😊',
      color: 'bg-green-600',
    },
    {
      id: 20,
      title: 'Video Metadata Optimizer',
      description: 'Uses Gemini to generate SEO-friendly YouTube titles, descriptions, and tags.',
      icon: '🎥',
      color: 'bg-red-500',
    },
  ]

  return (
    <section id="projects" className="w-full py-[120px] px-12 flex flex-col gap-12 bg-gray-100">
      <div className="flex flex-col gap-4 items-center">
        <h2 className="text-4xl font-bold text-dark text-center">
          Featured Projects
        </h2>
        <p className="text-lg text-text-secondary text-center">
          A selection of my recent work
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col rounded-2xl bg-white overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-shadow"
          >
            <div className={`w-full h-[220px] ${project.color} flex items-center justify-center`}>
              <span className="text-[80px]">{project.icon}</span>
            </div>
            <div className="flex flex-col gap-3 p-6">
              <h3 className="text-xl font-semibold text-dark">{project.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
