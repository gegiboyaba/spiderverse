export function Footer() {
  return (
    <footer className="py-12 px-4 md:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle cx="12" cy="8" r="4" />
                <circle cx="12" cy="16" r="3" />
              </svg>
            </div>
            <span className="font-bold">
              <span className="text-primary">Spider</span>
              <span className="text-secondary">-Verse</span>
            </span>
          </div>

          {/* Quote */}
          <p className="text-muted-foreground text-sm text-center italic">
            {'"With great power comes great responsibility."'}
          </p>

          {/* Copyright */}
          <p className="text-muted-foreground text-xs">
            Fan project. Characters © Marvel Comics
          </p>
        </div>
      </div>
    </footer>
  )
}
