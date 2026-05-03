"use client"

import { motion } from "framer-motion"
import { multiverseInfo } from "@/lib/characters"
import { Sparkles, AlertTriangle, Users, Compass, Shield } from "lucide-react"

const icons = [Sparkles, AlertTriangle, Users, Compass, Shield]

export function MultiverseSection() {
  return (
    <section id="multiverse" className="py-24 px-4 md:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-widest mb-2">
            INFINITE REALITIES
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {multiverseInfo.title}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg text-pretty">
            {multiverseInfo.description}
          </p>
        </motion.div>

        {/* Concept cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {multiverseInfo.concepts.map((concept, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={concept.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative"
              >
                <div className="relative h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">
                    {concept.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">
                    {concept.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Timeline visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Key Multiverse <span className="text-secondary">Events</span>
          </h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />
            
            {/* Timeline events */}
            {[
              { year: "2014", event: "Spider-Verse Event", desc: "The Inheritors begin hunting Spider-Totems across all realities" },
              { year: "2015", event: "Secret Wars", desc: "The multiverse collapses and is reborn, merging Earth-616 and Earth-1610" },
              { year: "2018", event: "Into the Spider-Verse", desc: "Miles Morales meets Spider-People from across dimensions" },
              { year: "2023", event: "Across the Spider-Verse", desc: "The Spider-Society and canon events are revealed" },
            ].map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`relative flex items-center gap-4 mb-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
                }`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-primary border-4 border-background z-10" />
                <div className="ml-10 md:ml-0 md:w-1/2 p-4 rounded-lg bg-card border border-border">
                  <span className="text-primary font-mono text-sm">{item.year}</span>
                  <h4 className="font-bold text-lg">{item.event}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
