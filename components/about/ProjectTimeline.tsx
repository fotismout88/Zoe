'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const timelineEvents = [
  {
    year: '2021',
    title: 'Ίδρυση Γραφείου & Πρώτες Κατοικίες',
    description: 'Τα πρώτα βήματα του γραφείου, επικεντρωμένα στον ανθρωποκεντρικό σχεδιασμό ιδιωτικών κατοικιών στην ευρύτερη περιοχή του Αγρινίου.',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1974&auto=format&fit=crop',
    slug: 'summer-house'
  },
  {
    year: '2022',
    title: 'Γραφεία Tech Εταιρείας',
    description: 'Το πρώτο μεγάλο έργο επαγγελματικού χώρου που έθεσε τα θεμέλια της σχεδιαστικής μας προσέγγισης, μεταφράζοντας την εταιρική ταυτότητα σε χωρική εμπειρία.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    slug: 'tech-office'
  },
  {
    year: '2023',
    title: 'Βίλα στον Παναιτωλικό',
    description: 'Μια κατοικία ορόσημο που εναρμονίζεται πλήρως με το φυσικό τοπίο, αναδεικνύοντας τη διαχρονική αξία της βιοκλιματικής αρχιτεκτονικής και των φυσικών υλικών.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    slug: 'panaitolikos-villa'
  },
  {
    year: '2024',
    title: 'Minimal Life Renovation',
    description: 'Μια βραβευμένη ανακαίνιση που αποδεικνύει πώς οι καθαρές γραμμές και μια μελετημένη προσέγγιση φωτισμού μπορούν να μεταμορφώσουν έναν αστικό χώρο.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
    slug: 'minimal-life-renovation'
  }
];

export function ProjectTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeEvent = timelineEvents[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative">
      {/* Left: Timeline markers */}
      <div className="lg:col-span-5 relative flex flex-col justify-center">
        <div className="flex flex-col">
          {timelineEvents.map((event, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={event.year}
                onClick={() => setActiveIndex(idx)}
                className={`group w-full text-left pl-8 py-8 border-l transition-all duration-500 relative ${
                  isActive ? 'border-brand-accent' : 'border-white/5 hover:border-white/20'
                }`}
              >
                <h3
                  className={`text-3xl md:text-4xl font-light transition-colors duration-500 mb-2 ${
                    isActive ? 'text-brand-text' : 'text-[#555] group-hover:text-[#888]'
                  }`}
                >
                  {event.year}
                </h3>
                <p
                  className={`text-[10px] tracking-[0.3em] uppercase transition-colors duration-500 ${
                    isActive ? 'text-brand-accent' : 'text-[#555] group-hover:text-[#888]'
                  }`}
                >
                  {event.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Active Project Display */}
      <div className="lg:col-span-7">
        <div className="sticky top-40">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#111111] border border-brand-border p-6 md:p-10"
            >
              <div className="relative aspect-[16/10] w-full mb-8 bg-[#222] overflow-hidden group cursor-pointer border border-white/5">
                <Image
                  src={activeEvent.image}
                  alt={activeEvent.title}
                  fill
                  className="object-cover opacity-80 mix-blend-luminosity grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h4 className="text-xl md:text-2xl font-light mb-4 text-brand-text">
                {activeEvent.title}
              </h4>
              <p className="text-[#CFCFCF] text-sm font-light leading-relaxed mb-10 min-h-[80px] max-w-lg">
                {activeEvent.description}
              </p>
              <Link
                href={`/projects/${activeEvent.slug}`}
                className="inline-flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase hover:text-brand-accent transition-colors"
              >
                Προβολη Εργου <ArrowRight size={14} className="text-brand-accent" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
