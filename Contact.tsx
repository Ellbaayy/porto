import { useState } from 'react'
import { motion } from 'framer-motion'

const SOCIALS = [
  { icon: '🐙', label: 'GitHub', href: '#' },
  { icon: '💼', label: 'LinkedIn', href: '#' },
  { icon: '📸', label: 'Instagram', href: '#' },
  { icon: '✉️', label: 'Email', href: '#' },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ type: 'success', msg: 'Sending...' })

    setTimeout(() => {
      setStatus({ type: 'success', msg: "✓ Message sent successfully! I'll get back to you soon." })
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(null), 5000)
    }, 1500)
  }

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-[1400px] mx-auto relative">
      <div className="section-header">
        <span className="section-number">04</span>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-line" />
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16">
        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label className="text-accent-pink text-sm font-bold tracking-wider">Full Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your name"
              className="w-full p-4 bg-white/[0.03] border border-accent-pink/20 rounded-xl text-white
                         placeholder-white/40 focus:outline-none focus:border-accent-pink
                         focus:shadow-[0_0_20px_rgba(255,45,149,0.2)] transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-accent-pink text-sm font-bold tracking-wider">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              className="w-full p-4 bg-white/[0.03] border border-accent-pink/20 rounded-xl text-white
                         placeholder-white/40 focus:outline-none focus:border-accent-pink
                         focus:shadow-[0_0_20px_rgba(255,45,149,0.2)] transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-accent-pink text-sm font-bold tracking-wider">Message</label>
            <textarea
              required
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell me something..."
              className="w-full p-4 bg-white/[0.03] border border-accent-pink/20 rounded-xl text-white
                         placeholder-white/40 focus:outline-none focus:border-accent-pink
                         focus:shadow-[0_0_20px_rgba(255,45,149,0.2)] transition-all resize-none"
            />
          </div>

          <button type="submit" className="btn-primary self-start">
            Send Message ✦
          </button>

          {status && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`px-6 py-4 rounded-xl text-sm ${
                status.type === 'success'
                  ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                  : 'bg-red-500/10 border border-red-500/30 text-red-400'
              }`}
            >
              {status.msg}
            </motion.div>
          )}
        </motion.form>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex flex-col gap-6"
        >
          <h3 className="text-2xl font-bold">Let's Connect</h3>
          <p className="text-white/60 leading-relaxed">
            Feel free to reach out! I'm always open to new opportunities and collaborations.
          </p>

          <div className="flex gap-4 flex-wrap">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group relative w-[50px] h-[50px] flex items-center justify-center
                           glass-card rounded-full text-2xl no-underline
                           hover:border-accent-pink hover:shadow-[0_0_20px_rgba(255,45,149,0.4)]
                           hover:bg-accent-pink/10 hover:-translate-y-1 transition-all"
              >
                <span className="text-white/80 group-hover:text-accent-pink transition-colors">
                  {s.icon}
                </span>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-accent-pink text-white
                                 text-xs px-3 py-1.5 rounded-md whitespace-nowrap opacity-0
                                 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {s.label}
                </span>
              </a>
            ))}
          </div>

          {/* Geometric */}
          <div className="absolute right-0 bottom-0 w-[200px] h-[200px] pointer-events-none">
            <div className="absolute bottom-5 right-5 w-[150px] h-[150px] border-2 border-white/10 rounded-full animate-[spin_25s_linear_infinite]" />
            <div className="absolute bottom-10 right-10 w-[100px] h-[100px] border-2 border-accent-pink/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
