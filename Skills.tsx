import { motion } from 'framer-motion'

const SKILLS = [
  { icon: '🌐', name: 'Networking', desc: 'Network design & infrastructure', percent: 90 },
  { icon: '🔷', name: 'Cisco', desc: 'Enterprise networking', percent: 85 },
  { icon: '🔴', name: 'MikroTik', desc: 'Router configuration', percent: 80 },
  { icon: '💬', name: 'Prompting', desc: 'AI model optimization', percent: 95 },
  { icon: '📡', name: 'IoT', desc: 'Connected devices', percent: 80 },
  { icon: '🤖', name: 'AI / ML', desc: 'Machine learning', percent: 75 },
]

function SkillRing({ percent }: { percent: number }) {
  const r = 45
  const circ = 2 * Math.PI * r
  const offset = circ - (percent / 100) * circ

  return (
    <div className="relative w-[120px] h-[120px] flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
        <motion.circle
          cx="50" cy="50" r={r}
          fill="none"
          stroke="#ff2d95"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: 'easeOut' }}
          style={{ filter: 'drop-shadow(0 0 8px #ff2d95)' }}
        />
      </svg>
      <span className="absolute font-mono font-bold text-accent-pink">{percent}%</span>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 md:px-8 max-w-[1400px] mx-auto relative">
      <div className="section-header">
        <span className="section-number">02</span>
        <h2 className="section-title">Skills &amp; Expertise</h2>
        <div className="section-line" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass-card p-6 md:p-8 flex flex-col items-center text-center cursor-pointer
                       hover:border-accent-pink hover:shadow-[0_8px_32px_rgba(255,45,149,0.15)]
                       hover:bg-accent-pink/5 hover:-translate-y-2 transition-all duration-300
                       [perspective:1000px]"
          >
            <motion.span
              className="text-5xl mb-4"
              whileHover={{ scale: 1.2, rotateZ: 10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {skill.icon}
            </motion.span>
            <h3 className="text-lg font-semibold mb-2">{skill.name}</h3>
            <p className="text-sm text-white/60 mb-6">{skill.desc}</p>
            <SkillRing percent={skill.percent} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
