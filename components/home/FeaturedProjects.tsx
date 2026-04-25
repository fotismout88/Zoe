'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Βίλα στον Παναιτωλικό',
    category: 'Κατοικία',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    slug: 'panaitolikos-villa',
    year: '2023'
  },
  {
    id: 2,
    title: 'Minimal Life',
    category: 'Ανακαίνιση Διαμερίσματος',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
    slug: 'minimal-life-renovation',
    year: '2024'
  },
  {
    id: 3,
    title: 'Boutique Hotel Concept',
    category: 'Επαγγελματικός Χώρος',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1974&auto=format&fit=crop',
    slug: 'boutique-hotel',
    year: '2023'
  }
];

export function FeaturedProjects() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-32 px-10 max-w-[1400px] mx-auto border-t border-brand-border" ref={containerRef}>
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] tracking-[0.5em] text-brand-accent uppercase mb-8"
          >
            Επιλεγμενα Εργα
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-brand-muted font-light text-lg"
          >
            Μια ματιά σε πρόσφατες υλοποιήσεις μας που αντανακλούν τη σχεδιαστική μας φιλοσοφία.
          </motion.p>
        </div>
        <motion.div
           initial={{ opacity: 0 }}
           animate={isInView ? { opacity: 1 } : { opacity: 0 }}
           transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link href="/projects" className="group inline-flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase hover:text-brand-accent transition-colors">
            Ολα τα εργα 
            <ArrowRight size={16} className="text-brand-accent group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
            className="group block cursor-pointer"
          >
            <Link href={`/projects/${project.slug}`}>
              <div className="relative aspect-[4/5] mb-4 bg-[#222] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="flex justify-between items-baseline pt-2">
                <h3 className="text-xs tracking-wider uppercase font-medium">{project.title}</h3>
                <span className="text-[10px] text-brand-muted italic">{project.year}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
