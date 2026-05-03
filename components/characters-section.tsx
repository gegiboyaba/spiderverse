"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { characters } from "@/lib/characters"
import { CharacterCard } from "./character-card"
import { Search } from "lucide-react"

export function CharactersSection() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUniverse, setSelectedUniverse] = useState<string | null>(null)

  const universes = [...new Set(characters.map((c) => c.universe))]

  const filteredCharacters = characters.filter((character) => {
    const matchesSearch =
      character.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      character.alias.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesUniverse = !selectedUniverse || character.universe === selectedUniverse
    return matchesSearch && matchesUniverse
  })

  return (
    <section id="characters" className="py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-secondary font-mono text-sm tracking-widest mb-2">
            THE WEB-WARRIORS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet the <span className="text-primary">Spiders</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            From the original Peter Parker to heroes from across infinite dimensions,
            discover the champions who wear the spider symbol.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-4 mb-12 justify-center items-center"
        >
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search characters..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
          </div>

          {/* Universe filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedUniverse(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !selectedUniverse
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              All Universes
            </button>
            {universes.slice(0, 4).map((universe) => (
              <button
                key={universe}
                onClick={() => setSelectedUniverse(universe)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedUniverse === universe
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {universe}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Characters grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCharacters.map((character, index) => (
            <CharacterCard
              key={character.id}
              character={character}
              index={index}
            />
          ))}
        </div>

        {filteredCharacters.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">
              No characters found matching your search.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
