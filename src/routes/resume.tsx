import { marked } from 'marked'
import { createFileRoute, Link } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { Briefcase, GraduationCap, MapPin, Calendar, ArrowLeft, Download } from 'lucide-react'

export const Route = createFileRoute('/resume')({
  component: Resume,
})

const skillCategories = [
  {
    label: 'Frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'TanStack', 'Tailwind CSS', 'Framer Motion'],
    color: 'blue',
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs'],
    color: 'purple',
  },
  {
    label: 'Tools',
    skills: ['Git', 'Docker', 'AWS', 'Netlify', 'GitHub Actions', 'Jest'],
    color: 'blue',
  },
]

function Resume() {
  const sortedJobs = [...allJobs].sort((a, b) => {
    const dateA = a.endDate ? new Date(a.endDate).getTime() : Date.now()
    const dateB = b.endDate ? new Date(b.endDate).getTime() : Date.now()
    return dateB - dateA
  })

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="hero-bg border-b border-white/5 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm mb-8 transition-colors">
            <ArrowLeft size={14} />
            Back to Home
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Resume</p>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Experience & <span className="gradient-text">Education</span>
              </h1>
              <p className="text-gray-400 text-lg">
                4+ years building products that scale. Full-stack expertise with a frontend focus.
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all text-sm font-medium whitespace-nowrap"
            >
              <Download size={15} />
              Download CV
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {/* Summary */}
        <div className="gradient-border rounded-xl p-8">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-4">Professional Summary</h2>
              <p className="text-gray-400 leading-relaxed">
                Full-stack developer with 4+ years of experience building high-performance web applications.
                Passionate about clean architecture, developer experience, and products that make a real impact.
                I thrive in collaborative environments where quality and speed aren't mutually exclusive.
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <img
              src="/headshot-on-white.jpg"
              alt="Protik"
              className="w-28 h-32 rounded-xl object-cover border border-white/10 flex-shrink-0"
            />
          </div>
        </div>

        {/* Work Experience */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <Briefcase size={18} />
            </div>
            <h2 className="text-2xl font-bold text-white">Work Experience</h2>
          </div>

          <div className="relative space-y-6">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/40 via-purple-500/20 to-transparent ml-[7px] hidden sm:block" />

            {sortedJobs.map((job) => (
              <div key={job.jobTitle} className="sm:pl-10 relative">
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 w-3.5 h-3.5 rounded-full border-2 border-blue-500 bg-background hidden sm:block" />

                <div className="gradient-border rounded-xl p-6 group hover:glow-blue transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                        {job.jobTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-400">
                        <span className="font-medium text-gray-300">{job.company}</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 whitespace-nowrap bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                      <Calendar size={11} />
                      {new Date(job.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                      {' — '}
                      {job.endDate
                        ? new Date(job.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
                        : <span className="text-green-400">Present</span>
                      }
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{job.summary}</p>

                  {job.content && (
                    <div
                      className="text-sm text-gray-400 leading-relaxed mb-5 space-y-1 [&_ul]:list-none [&_li]:flex [&_li]:items-start [&_li]:gap-2 [&_li]:before:content-['▸'] [&_li]:before:text-blue-400 [&_li]:before:mt-0.5 [&_li]:before:flex-shrink-0"
                      dangerouslySetInnerHTML={{ __html: marked(job.content) }}
                    />
                  )}

                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-white/5 text-gray-400 border border-white/10">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <GraduationCap size={18} />
            </div>
            <h2 className="text-2xl font-bold text-white">Education</h2>
          </div>

          <div className="space-y-6">
            {allEducations.map((education) => (
              <div key={education.school} className="gradient-border rounded-xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <h3 className="text-lg font-bold text-white">{education.school}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 whitespace-nowrap bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                    <Calendar size={11} />
                    {new Date(education.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                    {' — '}
                    {education.endDate
                      ? new Date(education.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
                      : 'Present'
                    }
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{education.summary}</p>
                {education.content && (
                  <div
                    className="text-sm text-gray-400 leading-relaxed [&_ul]:list-none [&_li]:flex [&_li]:items-start [&_li]:gap-2 [&_li]:before:content-['▸'] [&_li]:before:text-purple-400 [&_li]:before:mt-0.5 [&_li]:before:flex-shrink-0"
                    dangerouslySetInnerHTML={{ __html: marked(education.content) }}
                  />
                )}
                {education.tags && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {education.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-white/5 text-gray-400 border border-white/10">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Skills summary */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-8">Skills Overview</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {skillCategories.map((cat) => (
              <div key={cat.label} className="gradient-border rounded-xl p-5">
                <h3 className={`text-sm font-semibold mb-4 ${cat.color === 'blue' ? 'text-blue-400' : 'text-purple-400'}`}>
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="skill-badge px-2.5 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10 cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
