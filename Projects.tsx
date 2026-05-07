import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PROJECTS = [
  {
    tag: 'AI',
    title: 'Smart Recognition System',
    desc: 'AI-powered image recognition using deep learning models',
    placeholder: 'AI',
  },
  {
    tag: 'IoT',
    title: 'IoT Monitoring Dashboard',
    desc: 'Real-time sensor monitoring with predictive analytics',
    placeholder: 'IoT',
  },
  {
    tag: 'Network',
    title: 'Network Automation Tool',
    desc: 'Automated Cisco & MikroTik configuration manager',
    placeholder: 'NET',
  },
]

export default function Projects() {
  const [current, setCurrent] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval>>()

  const goTo = useCallback((i: number) => {
    setCurrent(i)
  }, [])

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % PROJECTS.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + PROJECTS.length) % PROJECTS.length)
  }, [])

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000)
    return () => clearInterval(intervalRef.current)
  }, [next])

  const p = PROJECTS[current]

  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-[1400px] mx-auto relative">
      <div className="section-header">
        <span className="section-number">03</span>
        <h2 className="section-title">Featured Projects</h2>
        <div className="section-line" />
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        <button
          onClick={prev}
          className="flex-shrink-0 w-10 h-10 md:w-[50px] md:h-[50px] flex items-center justify-center
                     glass-card rounded-full text-accent-pink text-xl md:text-2xl
                     hover:border-accent-pink hover:shadow-[0_0_20px_rgba(255,45,149,0.3)]
                     hover:bg-accent-pink/10 transition-all"
        >
          ‹
        </button>

        <div className="flex-1 overflow-hidden rounded-2xl">
          <div className="flex gap-6 md:gap-8 transition-transform duration-500"
            style={{ transform: `translateX(-${current * 100}%)`, width: `${PROJECTS.length * 100}%` }}
          >
            {PROJECTS.map((proj, i) => (
              <div key={i} className="min-w-full glass-card overflow-hidden
                                      hover:border-accent-pink hover:shadow-[0_8px_32px_rgba(255,45,149,0.15)]
                                      hover:-translate-y-2 transition-all duration-300">
                <div className="h-[200px] md:h-[250px] flex items-center justify-center relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #1a0a2e, #2d1b4e)' }}>
                  <span className="text-5xl font-bold font-mono text-white/10">{proj.placeholder}</span>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-accent-pink/10 backdrop-blur-sm flex items-center justify-center"
                  >
                    <span className="text-accent-pink font-semibold">{proj.title}</span>
                  </motion.div>
                </div>
                <div className="p-6">
                  <span className="inline-block bg-gradient-to-r from-accent-pink to-accent-magenta text-white
                                  text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {proj.tag}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{proj.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{proj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={next}
          className="flex-shrink-0 w-10 h-10 md:w-[50px] md:h-[50px] flex items-center justify-center
                     glass-card rounded-full text-accent-pink text-xl md:text-2xl
                     hover:border-accent-pink hover:shadow-[0_0_20px_rgba(255,45,149,0.3)]
                     hover:bg-accent-pink/10 transition-all"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2 justify-center mt-8">
        {PROJECTS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current
                ? 'bg-accent-pink shadow-[0_0_12px_#ff2d95] scale-125'
                : 'bg-white/10 border border-white/20'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
