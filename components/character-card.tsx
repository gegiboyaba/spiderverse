"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { Character } from "@/lib/characters"
import { X, Zap, Globe, BookOpen, Calendar } from "lucide-react"

interface CharacterCardProps {
  character: Character
  index: number
}

export function CharacterCard({ character, index }: CharacterCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true, margin: "-50px" }}
        onClick={() => setIsExpanded(true)}
        className="group relative cursor-pointer"
      >
        <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${character.color} p-[2px] transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20`}>
          <div className="relative h-full rounded-xl bg-card p-6 transition-all duration-300">
            {/* Universe badge */}
            <div className="absolute top-4 right-4">
              <span className="px-2 py-1 text-xs font-mono bg-muted rounded-full text-muted-foreground">
                {character.universe}
              </span>
            </div>

            {/* Character initial as placeholder */}
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${character.color} flex items-center justify-center mb-4`}>
              <span className="text-3xl font-bold text-white">
                {character.alias.charAt(0)}
              </span>
            </div>

            <h3 className={`text-xl font-bold mb-1 ${character.accentColor}`}>
              {character.alias}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {character.name}
            </p>

            {/* Powers preview */}
            <div className="flex flex-wrap gap-1 mb-4">
              {character.powers.slice(0, 2).map((power) => (
                <span
                  key={power}
                  className="px-2 py-0.5 text-xs bg-muted rounded text-muted-foreground"
                >
                  {power}
                </span>
              ))}
              {character.powers.length > 2 && (
                <span className="px-2 py-0.5 text-xs bg-muted rounded text-muted-foreground">
                  +{character.powers.length - 2} more
                </span>
              )}
            </div>

            {/* Click hint */}
            <p className="text-xs text-muted-foreground group-hover:text-secondary transition-colors">
              Click to read full story →
            </p>
          </div>
        </div>
      </motion.div>

      {/* Expanded modal */}
      <AnimatePresence>
        {isExpanded && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsExpanded(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[80vh] overflow-y-auto bg-card border border-border rounded-2xl z-50 animate-portal-pulse"
            >
              <div className={`h-2 bg-gradient-to-r ${character.color}`} />
              
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 md:p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${character.color} flex items-center justify-center shrink-0`}>
                    <span className="text-4xl font-bold text-white">
                      {character.alias.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h2 className={`text-3xl font-bold ${character.accentColor}`}>
                      {character.alias}
                    </h2>
                    <p className="text-xl text-muted-foreground">
                      {character.name}
                    </p>
                  </div>
                </div>

                {/* Info grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="w-4 h-4 text-secondary" />
                    <span className="text-muted-foreground">Universe:</span>
                    <span className="font-medium">{character.universe}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-secondary" />
                    <span className="text-muted-foreground">Debut:</span>
                    <span className="font-medium text-xs">{character.firstAppearance}</span>
                  </div>
                </div>

                {/* Powers */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Powers & Abilities</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {character.powers.map((power) => (
                      <span
                        key={power}
                        className={`px-3 py-1 text-sm bg-gradient-to-r ${character.color} bg-opacity-20 rounded-full text-foreground`}
                      >
                        {power}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Backstory */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Origin Story</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-pretty">
                    {character.backstory}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
