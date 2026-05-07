import { motion } from 'framer-motion'

const STATS = [
  { label: 'Neural Activity', percent: 85 },
  { label: 'Network Proficiency', percent: 90 },
  { label: 'AI & ML', percent: 75 },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-[1400px] mx-auto relative">
      <div className="section-header">
        <span className="section-number">01</span>
        <h2 className="section-title">About Me</h2>
        <div className="section-line" />
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[300px] md:h-[400px]"
        >
          <div className="relative w-full h-full glass-card flex items-center justify-center overflow-hidden">
            <div className="flex flex-col items-center gap-4 text-white/40">
              <span className="text-6xl opacity-50">👤</span>
              <span className="text-xs tracking-widest">Your Photo Here</span>
            </div>
          </div>

          {/* Geometric decorations */}
          <div className="absolute -top-10 -right-10 w-[200px] h-[200px] border-2 border-white/10 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-[150px] h-[150px] border-2 border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse] pointer-events-none" />
          <div className="absolute top-1/2 -right-12 w-[100px] h-[100px] border-2 border-accent-pink/30 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none" />
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-xl md:text-2xl font-bold mb-6">
            IT Student & <span className="text-accent-pink">AI Enthusiast</span>
          </h3>
          <p className="text-white/60 leading-relaxed mb-8">
            I'm an active IT student with a concentration in Artificial Intelligence,
            passionate about exploring the intersection of intelligent systems and robust
            network infrastructure. My journey spans from configuring Cisco and MikroTik
            networks to crafting AI-powered IoT solutions and mastering the art of prompt
            engineering.
          </p>

          <div className="flex flex-col gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2">
                <span className="font-mono text-xs font-bold text-accent-pink tracking-widest">
                  {stat.label}
                </span>
                <div className="relative h-[6px] bg-white/5 rounded-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-pink to-accent-magenta opacity-20 rounded-full" />
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: `${stat.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.2, ease: 'easeOut' }}
                    className="relative h-full bg-gradient-to-r from-accent-pink to-accent-magenta rounded-full shadow-[0_0_15px_#ff2d95]"
                  />
                </div>
                <span className="font-mono text-xs text-accent-pink self-end">
                  {stat.percent}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
