'use client';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-bg flex items-center justify-center">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
          alt="Modern Architecture"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Dark Overlay as requested */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0D0D0D] via-brand-bg/80 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 mt-32 flex flex-col items-start justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light uppercase leading-[1.1] tracking-tight mb-8">
            Σχεδιαζουμε<br/>
            <span className="text-brand-accent italic font-[family-name:var(--font-serif)] lowercase normal-case opacity-90 transform -translate-y-2 inline-block">το μέλλον</span><br/>
            Του Χωρου Σας
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-sm md:text-base text-brand-muted font-light max-w-xl mb-12 border-l-2 border-brand-accent pl-6 leading-relaxed"
          >
            Σύγχρονο αρχιτεκτονικό γραφείο στο Αγρίνιο με premium αισθητική. 
            Εξειδίκευση σε κατοικίες & ανακαινίσεις.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Link 
              href="/projects" 
              className="border border-white/20 px-8 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-brand-text hover:text-brand-bg transition-all"
            >
              Δειτε τα εργα
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-widest text-brand-muted writing-vertical-rl">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-muted to-transparent" />
      </motion.div>
    </section>
  );
}
