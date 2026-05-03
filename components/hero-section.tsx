"use client"

import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated web background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="web-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="1" fill="currentColor" className="text-primary" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" className="text-primary/50" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" className="text-primary/50" />
              <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.3" className="text-primary/30" />
              <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.3" className="text-primary/30" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#web-pattern)" />
        </svg>
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-secondary font-mono text-sm md:text-base tracking-widest mb-4">
            ACROSS THE MULTIVERSE
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-balance mb-6"
        >
          <span className="text-primary">SPIDER</span>
          <span className="text-foreground">-</span>
          <span className="text-secondary">VERSE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty"
        >
          Explore every Spider-Person across infinite realities. Discover their origins, 
          powers, and the threads that connect them all through the Web of Life and Destiny.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#characters"
            className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            Meet the Spiders
          </a>
          <a
            href="#multiverse"
            className="px-8 py-4 border border-secondary text-secondary font-semibold rounded-lg hover:bg-secondary/10 transition-all hover:scale-105 active:scale-95"
          >
            Explore the Multiverse
          </a>
        </motion.div>

        {/* Spider symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16"
        >
          <svg
            className="w-24 h-24 mx-auto text-primary/30 animate-web-swing"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <ellipse cx="50" cy="35" rx="15" ry="20" />
            <ellipse cx="50" cy="65" rx="12" ry="18" />
            {/* Legs */}
            <path d="M35 35 Q20 20 5 30" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M65 35 Q80 20 95 30" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M32 45 Q15 45 0 55" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M68 45 Q85 45 100 55" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M35 55 Q20 65 10 80" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M65 55 Q80 65 90 80" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M38 70 Q30 85 25 100" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M62 70 Q70 85 75 100" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs tracking-widest">SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 border-2 border-muted-foreground rounded-full flex justify-center"
          >
            <motion.div
              animate={{ opacity: [1, 0], y: [0, 12] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-muted-foreground rounded-full mt-1"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
