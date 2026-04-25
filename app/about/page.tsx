import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProjectTimeline } from '@/components/about/ProjectTimeline';

export default function AboutPage() {
  return (
    <>
      {/* Header section */}
      <section className="pt-40 pb-20 px-10 max-w-[1400px] mx-auto border-b border-brand-border">
        <h1 className="text-4xl md:text-5xl font-light uppercase tracking-[0.2em] mb-8">
          Το Γραφειο
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mt-16">
          <div className="text-lg md:text-xl font-light leading-relaxed text-brand-muted border-l-2 border-brand-accent pl-6">
            <p>
              Η Ζωή Αλεξανδροπούλου ίδρυσε το γραφείο στο Αγρίνιο με όραμα τη δημιουργία μιας αρχιτεκτονικής που <span className="text-brand-text italic font-serif">σέβεται τον άνθρωπο</span>, κατανοεί το περιβάλλον και ανταποκρίνεται στις σύγχρονες ανάγκες.
            </p>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] w-full bg-[#111111]">
            <Image
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop"
              alt="Ζωή Αλεξανδροπούλου - Αρχιτέκτων Μηχανικός"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80 mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Philosophy section */}
      <section className="py-24 bg-brand-surface border-b border-brand-border">
        <div className="max-w-[1400px] mx-auto px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-[10px] tracking-[0.5em] text-brand-accent uppercase mb-12">ΦΙΛΟΣΟΦΙΑ & ΠΡΟΣΕΓΓΙΣΗ</h2>
              <div className="space-y-6 text-brand-muted font-light leading-relaxed text-sm">
                <p>
                  Για εμάς, η αρχιτεκτονική δεν είναι απλώς ο σχεδιασμός κτιρίων, αλλά η <strong>σκηνοθεσία της καθημερινής ζωής</strong>. Κάθε έργο ξεκινά από έναν λευκό καμβά, όπου οι ανάγκες, οι επιθυμίες και το όραμα του πελάτη λειτουργούν ως τα βασικά χρώματα.
                </p>
                <p>
                  Αποφεύγουμε τις περιττές φλυαρίες στον σχεδιασμό. Πιστεύουμε στις καθαρές γραμμές, την ειλικρίνεια των υλικών (σκυρόδεμα, ξύλο, μέταλλο, γυαλί) και τον καθοριστικό ρόλο του φυσικού φωτός.
                </p>
              </div>
            </div>
            
            <div className="space-y-10">
              {[
                { title: 'Εξατομικευμένος Σχεδιασμός', desc: 'Κάθε έργο είναι μοναδικό και προσαρμόζεται στον τρόπο ζωής του εκάστοτε ιδιοκτήτη.' },
                { title: 'Υψηλή Αισθητική & Λειτουργικότητα', desc: 'Η ομορφιά μιας κατασκευής κρίνεται από το πόσο καλά λειτουργεί στην καθημερινότητα.' },
                { title: 'Τοπική Ένταξη', desc: 'Σεβασμός στο μικροκλίμα και τα μορφολογικά χαρακτηριστικά της Αιτωλοακαρνανίας.' },
                { title: 'Συνέπεια & Τεχνική Αρτιότητα', desc: 'Αυστηρή τήρηση χρονοδιαγραμμάτων και προϋπολογισμού σε όλα τα στάδια κατασκευής.' }
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-start pb-6 border-b border-white/5 last:border-0 last:pb-0">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-medium text-brand-text mb-2 tracking-widest uppercase text-[11px]">{item.title}</h3>
                    <p className="text-[#555] text-xs font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-[#0a0a0a] border-b border-brand-border">
        <div className="max-w-[1400px] mx-auto px-10">
          <div className="mb-20 text-center md:text-left">
             <h2 className="text-[10px] tracking-[0.5em] text-brand-accent uppercase mb-6">Ιστορικη Αναδρομη</h2>
             <h3 className="text-3xl md:text-4xl font-light">Σημαντικοί <span className="italic font-serif text-brand-accent">Σταθμοί</span></h3>
          </div>
          <ProjectTimeline />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-[1400px] mx-auto px-10 text-center">
        <h2 className="text-3xl font-light mb-12">Ετοιμοι να συζητησουμε <span className="italic font-serif text-brand-accent">το εργο</span> σας;</h2>
        <Link href="/contact" className="inline-block border border-white/20 px-8 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-brand-text hover:text-brand-bg transition-all">
          Επικοινωνηστε μαζι μας
        </Link>
      </section>
    </>
  );
}
