import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="pt-0 pb-8 px-4 text-center border-t border-white/5">
      <div className="h-[2px] bg-gradient-to-r from-transparent via-accent-pink to-transparent mb-6 shadow-[0_0_20px_#ff2d95]" />
      <p className="text-white/40 text-sm tracking-wider">
        &copy; 2024 Gesang Hemas Bayu Sekti. Crafted with{' '}
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-block text-accent-pink"
        >
          ✦
        </motion.span>{' '}
        and neural networks.
      </p>
    </footer>
  )
}
