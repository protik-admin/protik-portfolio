import { createFileRoute, Link } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github, ArrowRight, Code2, Layers, Server, Wrench, Star, Award, MessageSquare } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const frontendSkills = ['React', 'TypeScript', 'Next.js', 'TanStack', 'Tailwind CSS', 'HTML5', 'CSS3', 'Framer Motion']
const backendSkills = ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL', 'Prisma', 'Redis']
const toolsSkills = ['Git', 'Docker', 'AWS', 'Netlify', 'Vercel', 'GitHub Actions', 'Figma', 'Jest']
const otherSkills = ['TypeScript', 'Python', 'CI/CD', 'Agile', 'System Design', 'Performance Optimization']

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at TechCorp Solutions',
    body: "Protik is one of the most talented engineers I've worked with. He consistently delivers clean, performant code and brings creative solutions to complex problems. A true 10x developer.",
    stars: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Product Manager at Digital Agency Co.',
    body: 'Working with Protik transformed our product. He understood both the technical and business requirements deeply, and the results spoke for themselves — our load times dropped by 40%.',
    stars: 5,
  },
  {
    name: 'Aisha Patel',
    role: 'Lead Designer',
    body: "Protik's ability to translate designs into pixel-perfect, interactive experiences is remarkable. He's one of the rare developers who truly understands design.",
    stars: 5,
  },
]

const achievements = [
  { icon: <Code2 size={20} />, label: '4+ Years', sub: 'Professional Experience' },
  { icon: <Layers size={20} />, label: '30+ Projects', sub: 'Shipped to Production' },
  { icon: <Star size={20} />, label: '50k+ Users', sub: 'Products Served' },
  { icon: <Award size={20} />, label: '100% Client', sub: 'Satisfaction Rate' },
]

function SkillCategory({ icon, title, skills }: { icon: React.ReactNode; title: string; skills: string[] }) {
  return (
    <div className="gradient-border p-6 rounded-xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">{icon}</div>
        <h3 className="font-semibold text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="skill-badge px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

function Home() {
  const featuredProjects = allProjects.slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-bg grid-pattern min-h-screen flex items-center pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span>
              </span>
              Available for hire
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Hi, I'm{' '}
              <span className="gradient-text">Protik</span>
              <br />
              Developer &{' '}
              <span className="gradient-text">Problem Solver</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl">
              I build fast, beautiful, and scalable web applications that drive real business results.
              With 4+ years of full-stack experience, I turn complex ideas into elegant digital products.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:opacity-90 transition-all hover:scale-105"
              >
                View My Work
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-all hover:scale-105"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20">
            {achievements.map((a) => (
              <div key={a.label} className="gradient-border p-5 rounded-xl text-center">
                <div className="flex justify-center text-blue-400 mb-2">{a.icon}</div>
                <div className="text-2xl font-bold text-white">{a.label}</div>
                <div className="text-xs text-gray-500 mt-1">{a.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">About Me</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Crafting digital experiences that <span className="gradient-text">actually matter</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  I'm a full-stack developer with a passion for building high-performance web applications
                  that solve real problems. My journey started with a Computer Science degree and quickly
                  grew into a career delivering products used by tens of thousands of users.
                </p>
                <p>
                  I specialize in React, TypeScript, and Node.js — but what sets me apart is my obsession
                  with performance, clean architecture, and user experience. I don't just write code that
                  works; I write code that scales, is maintainable, and delights the people who use it.
                </p>
                <p>
                  When I'm not shipping features, I'm exploring new technologies, contributing to open
                  source, or writing about what I've learned.
                </p>
              </div>
              <div className="flex gap-4 mt-8">
                <a
                  href="https://github.com/protik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all text-sm"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/protik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all text-sm"
                >
                  LinkedIn
                </a>
                <Link
                  to="/resume"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-all text-sm"
                >
                  View Resume
                </Link>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-2xl blur-2xl" />
                <img
                  src="/headshot-on-white.jpg"
                  alt="Protik — Developer"
                  className="relative w-64 h-72 sm:w-80 sm:h-96 rounded-2xl object-cover border border-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Skills</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              My <span className="gradient-text">Tech Stack</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCategory icon={<Code2 size={18} />} title="Frontend" skills={frontendSkills} />
            <SkillCategory icon={<Server size={18} />} title="Backend" skills={backendSkills} />
            <SkillCategory icon={<Wrench size={18} />} title="Tools & DevOps" skills={toolsSkills} />
            <SkillCategory icon={<Layers size={18} />} title="Other" skills={otherSkills} />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Work</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Featured <span className="gradient-text">Projects</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="hidden sm:inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
            >
              View all projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project._meta.path}
                className="gradient-border rounded-xl p-6 flex flex-col group hover:glow-blue transition-all duration-300"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-white/5 text-gray-400 border-0">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 pt-4 border-t border-white/5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
                    >
                      <Github size={15} />
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="sm:hidden text-center mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
            >
              View all projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-purple-400 font-semibold text-sm uppercase tracking-widest mb-3">Social Proof</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              What People <span className="gradient-text">Say</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="gradient-border rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <MessageSquare size={20} className="text-blue-400/40 mb-3" />
                <p className="text-gray-400 text-sm leading-relaxed mb-6 italic">"{t.body}"</p>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
            Let's Build Something <span className="gradient-text">Amazing Together</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            I'm currently available for freelance projects, full-time roles, and consulting.
            Let's talk about how I can help bring your vision to life.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 glow-blue"
          >
            Let's Work Together
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-gray-500 text-sm">© 2024 Protik. All rights reserved.</span>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="https://github.com/protik" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://linkedin.com/in/protik" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="mailto:hello@protik.dev" className="hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
