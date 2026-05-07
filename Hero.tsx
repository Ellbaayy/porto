import { motion } from 'framer-motion'
import { useTypeEffect } from '../hooks/useTypeEffect'
import NeuralNetwork from './NeuralNetwork'

export default function Hero() {
  const typedText = useTypeEffect()

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a2e 50%, #0a0a0a 100%)' }}
    >
      <NeuralNetwork />

      <div className="absolute inset-0 z-[2]" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)' }} />

      <div className="relative z-[3] text-center max-w-[900px] px-8">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-accent-cyan font-mono text-sm tracking-widest mb-2"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4"
        >
          Gesang Hemas{' '}
          <span className="text-gradient neon-glow">Bayu Sekti</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-lg md:text-xl text-accent-pink min-h-[2rem] mb-6"
        >
          {typedText}
          <span className="animate-pulse">|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/60 text-base md:text-lg mb-8"
        >
          IT Student &bull; Artificial Intelligence Concentration
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <button onClick={() => scrollTo('#projects')} className="btn-primary">
            View My Projects
          </button>
          <button onClick={() => scrollTo('#contact')} className="btn-secondary">
            Get In Touch
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-accent-pink/80 text-sm z-[3]"
      >
        <span>Scroll to explore</span>
        <span className="text-xl">↓</span>
      </motion.div>
    </section>
  )
}
