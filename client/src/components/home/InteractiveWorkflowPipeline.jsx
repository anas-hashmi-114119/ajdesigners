import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Compass,
  Sparkles,
  SlidersHorizontal,
  CheckCircle2,
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'We understand your brand, audience, and creative goals.',
    icon: Search,
    iconColor: 'text-gold-400',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'We define the right creative direction for your project.',
    icon: Compass,
    iconColor: 'text-champagne',
  },
  {
    step: '03',
    title: 'Create',
    description: 'We bring your ideas to life through design and AI-powered production.',
    icon: Sparkles,
    iconColor: 'text-gold-400',
  },
  {
    step: '04',
    title: 'Refine',
    description: 'We refine the creative based on your feedback.',
    icon: SlidersHorizontal,
    iconColor: 'text-gold-300',
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'You receive polished, platform-ready creative assets.',
    icon: CheckCircle2,
    iconColor: 'text-gold-400',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const lineVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    originX: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function InteractiveWorkflowPipeline() {
  return (
    <section className="py-16 bg-[#09090d] border-y border-white/[0.08] relative overflow-hidden">
      {/* Subtle Ambient Glow (zero-cost radial gradient) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 45% 35% at 50% 50%, rgba(198, 147, 65, 0.06) 0%, transparent 72%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="eyebrow-glow inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>5-Step Process</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
            From Your Idea to Standout Creative.
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed">
            A simple, collaborative process designed to make great creative work easy.
          </p>
        </div>

        {/* 5-Step Visual Icon Pipeline */}
        <div className="relative">
          {/* Horizontal Track Line running behind step icons */}
          <div className="hidden md:block absolute top-[44px] left-[8%] right-[8%] h-[2px] bg-white/[0.08] z-0" />
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.25 }}
            className="hidden md:block absolute top-[44px] left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-[#8A5D20] via-[#C69440] to-[#F5D791] shadow-glow-gold z-0"
          />

          {/* 5-Column Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 relative z-10"
          >
            {WORKFLOW_STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  variants={cardVariants}
                  className="p-5 sm:p-6 rounded-2xl bg-[#111116] border border-white/[0.08] hover:border-gold-500/50 hover:shadow-glow-gold hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center group cursor-default"
                >
                  {/* Top: Glassmorphic Icon Badge + Step Pill */}
                  <div className="flex flex-col items-center mb-4 relative">
                    <div className="w-12 h-12 rounded-2xl bg-[#15151c] border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-gold-400/40 group-hover:bg-[#1a1610] transition-all duration-300 shadow-md">
                      <Icon className={`w-5 h-5 ${s.iconColor} transition-transform duration-300 group-hover:rotate-6`} />
                    </div>
                    <span className="mt-2.5 text-[10px] font-mono font-bold uppercase tracking-wider text-gold-300 bg-gold-500/10 px-2.5 py-0.5 rounded-full border border-gold-500/25 group-hover:border-gold-400/50 transition-colors">
                      Step {s.step}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-display font-bold text-white group-hover:text-[#C69440] transition-colors leading-snug">
                      {s.title}
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
