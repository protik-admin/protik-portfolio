import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Send, Github, Linkedin, ArrowLeft, MessageSquare, Clock, CheckCircle2 } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Message Sent!</h2>
          <p className="text-gray-400 mb-8">
            Thanks for reaching out. I typically respond within 24 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all text-sm font-medium"
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="hero-bg border-b border-white/5 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm mb-8 transition-colors">
            <ArrowLeft size={14} />
            Back to Home
          </Link>
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Contact</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Let's Work <span className="gradient-text">Together</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Have a project in mind, a role to fill, or just want to connect?
            I'd love to hear from you. Let's build something great.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-white mb-6">Get in Touch</h2>
              <div className="space-y-4">
                <a
                  href="mailto:protik_3802095@bscse.puc.ac.bd"
                  className="flex items-center gap-4 p-4 gradient-border rounded-xl hover:glow-blue transition-all group"
                >
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">Email</div>
                    <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                      protik_3802095@bscse.puc.ac.bd
                    </div>
                  </div>
                </a>
                <a
                  href="https://linkedin.com/in/protik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 gradient-border rounded-xl hover:glow-purple transition-all group"
                >
                  <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">LinkedIn</div>
                    <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                      linkedin.com/in/protik
                    </div>
                  </div>
                </a>
                <a
                  href="https://github.com/protik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 gradient-border rounded-xl hover:glow-blue transition-all group"
                >
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                    <Github size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-0.5">GitHub</div>
                    <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                      github.com/protik
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="gradient-border rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <Clock size={16} className="text-blue-400" />
                <span className="text-sm font-medium text-white">Response Time</span>
              </div>
              <p className="text-sm text-gray-400">
                I typically respond to messages within <span className="text-white font-medium">24 hours</span>.
                For urgent inquiries, reach out via LinkedIn.
              </p>
            </div>

            <div className="gradient-border rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <MessageSquare size={16} className="text-purple-400" />
                <span className="text-sm font-medium text-white">Currently Available</span>
              </div>
              <p className="text-sm text-gray-400">
                Open to <span className="text-white font-medium">freelance projects</span>,{' '}
                <span className="text-white font-medium">full-time roles</span>, and{' '}
                <span className="text-white font-medium">consulting</span>.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="gradient-border rounded-xl p-8">
              <h2 className="text-xl font-bold text-white mb-6">Send a Message</h2>
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={(e) => {
                  e.preventDefault()
                  const form = e.currentTarget
                  const formData = new FormData(form)
                  fetch('/contact.html', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(
                      formData as unknown as Record<string, string>,
                    ).toString(),
                  }).then(() => setSubmitted(true))
                }}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p hidden>
                  <label>
                    Don't fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                      Name <span className="text-blue-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                      Email <span className="text-blue-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all text-sm"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                    Message <span className="text-blue-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none text-sm"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
