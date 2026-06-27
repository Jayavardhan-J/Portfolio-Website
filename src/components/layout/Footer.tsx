import { ArrowUp } from 'lucide-react'
import { scrollToId } from '../../lib/scroll'

export function Footer() {
  return (
    <footer className="border-t border-hair bg-void">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="font-mono text-[0.7rem] text-ink-faint">
            © 2026 Jayavardhan Jogottu · Mumbai / Bengaluru, IN
          </div>
          <div className="font-mono text-[0.7rem] text-ink-faint">
            Built with React · Vite · Framer Motion — designed as a trading terminal
          </div>
          <button
            onClick={() => scrollToId('hero')}
            className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-ink-dim transition-colors hover:text-mint"
            aria-label="Back to top"
          >
            <ArrowUp size={13} />
            TOP
          </button>
        </div>
        <div className="mt-5 border-t border-hair pt-5 font-mono text-[0.65rem] text-ink-faint">
          <span className="text-mint">// session</span> jayavardhan@portfolio:~$ exit — connection
          closed, eof
        </div>
      </div>
    </footer>
  )
}
