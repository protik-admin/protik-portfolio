import { HeadContent, Scripts, createRootRoute, Link } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: "Protik — Developer & Problem Solver",
      },
      {
        name: 'description',
        content: 'Full Stack Developer crafting high-performance web experiences. Available for hire.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Nav />
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-md bg-black/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold gradient-text">
          Protik
        </Link>
        <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="text-gray-400 hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/projects" className="text-gray-400 hover:text-white transition-colors">
            Projects
          </Link>
          <Link to="/resume" className="text-gray-400 hover:text-white transition-colors">
            Resume
          </Link>
          <Link to="/contact" className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90 transition-opacity text-sm">
            Hire Me
          </Link>
        </div>
        {/* Mobile nav */}
        <div className="flex sm:hidden items-center gap-3 text-sm">
          <Link to="/projects" className="text-gray-400 hover:text-white transition-colors">
            Work
          </Link>
          <Link to="/contact" className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs">
            Hire Me
          </Link>
        </div>
      </div>
    </nav>
  )
}
