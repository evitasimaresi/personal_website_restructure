import type { ReactNode } from 'react'
import { Link } from 'react-router'

type FullLayoutProps = {
  children: ReactNode
}

function FullLayout({ children }: FullLayoutProps) {
  return (
    <div className="min-h-screen bg-stone-50 text-slate-950">
      <header className="border-b border-slate-200">
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
          aria-label="Primary navigation"
        >
          <Link className="text-lg font-semibold tracking-tight" to="/">
            Evita Simaresi
          </Link>
          <span className="text-sm text-slate-500">Architecture &amp; design</span>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}

export default FullLayout
