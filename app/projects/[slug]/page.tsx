import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { projectsData } from '@/lib/data';

export default async function ProjectPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const project = projectsData.find(p => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="pt-32 pb-20 border-b border-brand-border">
      <div className="max-w-[1400px] mx-auto px-10 mb-16">
        <Link href="/projects" className="inline-flex items-center gap-3 text-brand-muted hover:text-brand-accent transition-colors text-[9px] uppercase tracking-[0.3em] mb-16">
          <ArrowLeft size={14} className="text-brand-accent" />
          Πίσω στα έργα
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-5xl md:text-6xl font-light uppercase tracking-[0.1em] leading-tight mb-6">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2">
            <ul className="space-y-4 border-t border-brand-border pt-6 text-sm">
              <li className="grid grid-cols-2 gap-4">
                <span className="text-[#555] uppercase tracking-[0.3em] text-[9px]">Κατηγορια</span>
                <span className="font-light text-xs text-[#CFCFCF] tracking-wide uppercase">{project.category}</span>
              </li>
              <li className="grid grid-cols-2 gap-4">
                <span className="text-[#555] uppercase tracking-[0.3em] text-[9px]">Τοποθεσια</span>
                <span className="font-light text-xs text-[#CFCFCF] tracking-wide uppercase">{project.location}</span>
              </li>
              <li className="grid grid-cols-2 gap-4">
                <span className="text-[#555] uppercase tracking-[0.3em] text-[9px]">Ετος</span>
                <span className="font-light text-xs text-[#CFCFCF] tracking-wide uppercase">{project.year}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="w-full relative h-[60vh] md:h-[80vh] bg-[#111111] mb-20 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover opacity-80 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-700"
          priority
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-4xl mx-auto px-10">
        <div className="text-2xl md:text-3xl font-light leading-relaxed mb-16 text-center italic font-serif text-brand-accent px-8">
          "Στόχος του σχεδιασμού ήταν η δημιουργία ενός χώρου που συνδιαλέγεται με το φυσικό περιβάλλον και προσφέρει μια εμπειρία ηρεμίας και ισορροπίας, με έμφαση στα φυσικά υλικά."
        </div>

        <div className="space-y-6 text-brand-muted font-light leading-relaxed mb-32 text-sm max-w-2xl mx-auto text-justify">
          <p>
            Η σύνθεση αναπτύσσεται με γνώμονα τη βέλτιστη εκμετάλλευση του φυσικού φωτισμού και αερισμού. Οι όγκοι του κτιρίου τοποθετήθηκαν με τέτοιο τρόπο ώστε να δημιουργούνται ενδιαφέρουσες θεάσεις και ανοίγματα προς τον ορίζοντα.
          </p>
          <p>
            Εσωτερικά, επιλέχθηκαν υλικά δανεισμένα από τη φύση. Ξύλο δρυός, εμφανές σκυρόδεμα και φυσικά πετρώματα δημιουργούν έναν καμβά που λειτουργεί ως υπόβαθρο για την ανάδειξη του τοπίου. 
            Η επίπλωση ακολουθεί minimal γραμμές, αποφεύγοντας τον οπτικό θόρυβο.
          </p>
        </div>
      </div>

      {/* Mock gallery */}
      <div className="max-w-[1400px] mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="relative aspect-square bg-[#111111] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop"
              alt={`${project.title} Detail 1`}
              fill
              className="object-cover opacity-80 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative aspect-square bg-[#111111] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2053&auto=format&fit=crop"
              alt={`${project.title} Detail 2`}
              fill
              className="object-cover opacity-80 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="relative aspect-[21/9] bg-[#111111] mt-8 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
              alt={`${project.title} Wide View`}
              fill
              className="object-cover opacity-80 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
        </div>
      </div>
      
      {/* Next project snippet block */}
      <div className="mt-32 pt-20 border-t border-brand-border text-center pb-10">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-accent mb-6">Επομενο Εργο</h3>
            <Link href="/projects" className="inline-block text-3xl font-light hover:text-brand-accent transition-colors uppercase tracking-[0.1em]">
              Επιστροφή στη <span className="italic font-serif text-brand-accent lowercase normal-case opacity-90">Συλλογή</span>
            </Link>
      </div>

    </article>
  );
}
