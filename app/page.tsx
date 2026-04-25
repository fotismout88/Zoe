import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Building2, Home, PenTool, MapPin, Quote } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      
      {/* About Preview */}
      <section className="py-24 md:py-32 px-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 item-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-light leading-[1.1] mb-8 tracking-tight">
              Αρχιτεκτονική που <br/><span className="italic font-[family-name:var(--font-serif)] text-brand-accent">σέβεται</span> τον άνθρωπο και τον τόπο.
            </h2>
            <div className="space-y-6 text-brand-muted font-light text-sm leading-relaxed border-l-2 border-brand-accent pl-6">
              <p>
                Η φιλοσοφία μας βασίζεται στη δημιουργία χώρων που αναβαθμίζουν την καθημερινότητα. Εστιάζουμε στις καθαρές γραμμές, τη λειτουργικότητα και τη διαχρονική αισθητική.
              </p>
              <p>
                Κάθε έργο ξεκινά με την κατανόηση των αναγκών σας και ολοκληρώνεται με την παράδοση ενός χώρου που ξεπερνά τις προσδοκίες σας, συνδυάζοντας την καινοτομία με την τεχνική αρτιότητα.
              </p>
            </div>
            <div className="mt-12">
              <Link href="/about" className="group inline-flex items-center gap-4 text-[10px] tracking-[0.3em] uppercase transition-colors hover:text-brand-accent">
                Γνωρίστε το γραφείο
                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="relative h-[600px] w-full bg-[#111111] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
              alt="Αρχιτεκτονικός Σχεδιασμός"
              fill
              className="object-cover opacity-60 mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-brand-surface border-t border-brand-border">
        <div className="max-w-[1400px] mx-auto px-10">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-[10px] tracking-[0.5em] text-brand-accent uppercase">
              Υπηρεσίες
            </h2>
            <Link href="/services" className="text-[10px] tracking-[0.3em] uppercase text-brand-muted hover:text-brand-accent transition-colors">
              Όλες οι υπηρεσίες →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 border border-brand-border hover:bg-brand-bg transition-colors">
              <Home className="w-8 h-8 text-brand-accent mb-8" strokeWidth={1} />
              <h3 className="text-xs tracking-wider uppercase font-medium mb-4">Κατοικίες</h3>
              <p className="text-brand-muted font-light leading-relaxed text-sm">
                Σχεδιασμός και μελέτη ιδιωτικών κατοικιών προσαρμοσμένων στον σύγχρονο τρόπο ζωής, με έμφαση στο φυσικό φως και την εργονομία.
              </p>
            </div>
            
            <div className="p-10 border border-brand-border hover:bg-brand-bg transition-colors">
              <PenTool className="w-8 h-8 text-brand-accent mb-8" strokeWidth={1} />
              <h3 className="text-xs tracking-wider uppercase font-medium mb-4">Ανακαινίσεις</h3>
              <p className="text-brand-muted font-light leading-relaxed text-sm">
                Ολοκληρωμένες προτάσεις αναβάθμισης υφιστάμενων χώρων, αναδεικνύοντας τις δυνατότητές τους με σύγχρονα υλικά και λύσεις.
              </p>
            </div>
            
            <div className="p-10 border border-brand-border hover:bg-brand-bg transition-colors">
              <Building2 className="w-8 h-8 text-brand-accent mb-8" strokeWidth={1} />
              <h3 className="text-xs tracking-wider uppercase font-medium mb-4">Επαγγελματικοί Χώροι</h3>
              <p className="text-brand-muted font-light leading-relaxed text-sm">
                Λειτουργικός και αισθητικός σχεδιασμός καταστημάτων, γραφείων και χώρων εστίασης που ενισχύουν την εταιρική ταυτότητα.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Local Trust Section (Crucial) */}
      <section className="py-32 relative border-t border-brand-border bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <MapPin className="w-8 h-8 text-brand-accent mb-8" strokeWidth={1} />
            <h2 className="text-3xl md:text-4xl font-light leading-tight mb-8">
              Αρχιτεκτονική <span className="italic font-serif text-brand-accent">για το Αγρίνιο</span> κέντρο.
            </h2>
            <p className="text-sm text-brand-muted font-light leading-relaxed mb-12">
              Με έδρα το Αγρίνιο, σχεδιάζουμε χώρους που ανταποκρίνονται στις ανάγκες της σύγχρονης ζωής και στο τοπικό κλίμα. Συνδυάζουμε την επαγγελματική προσέγγιση μεγάλης κλίμακας με την προσωπική εξυπηρέτηση της τοπικής κοινωνίας.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full border-t border-brand-border pt-12">
              <div className="text-center">
                <p className="text-2xl font-light text-brand-text mb-2">15+</p>
                <p className="text-[9px] uppercase tracking-widest text-[#555]">Χρόνια Εμπειρίας</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-light text-brand-text mb-2">80+</p>
                <p className="text-[9px] uppercase tracking-widest text-[#555]">Έργα κατοικιών</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-light text-brand-text mb-2">45+</p>
                <p className="text-[9px] uppercase tracking-widest text-[#555]">Ανακαινίσεις</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-light text-brand-text mb-2">30+</p>
                <p className="text-[9px] uppercase tracking-widest text-[#555]">Επαγγελματικοί Χώροι</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-surface border-t border-brand-border">
        <div className="max-w-[1400px] mx-auto px-10">
          <h2 className="text-[10px] tracking-[0.5em] text-brand-accent uppercase text-center mb-16">
            Τι Λένε Για Εμάς
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="relative p-8 border border-brand-border hover:bg-brand-bg transition-colors">
              <Quote className="absolute top-6 left-6 text-brand-accent/20 w-12 h-12 -z-0" />
              <div className="relative z-10">
                <p className="text-sm font-light leading-relaxed mb-8 italic text-brand-muted">
                  "Η συνεργασία μας για την ανακαίνιση του σπιτιού στο Αγρίνιο ήταν άψογη. Κατάλαβαν αμέσως την αισθητική που θέλαμε και το αποτέλεσμα ξεπέρασε τις προσδοκίες μας. Επαγγελματισμός στο υψηλότερο επίπεδο."
                </p>
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-widest text-brand-text">Γ. Δημητρίου</span>
                  <span className="text-[10px] tracking-widest text-[#555] uppercase">Ιδιοκτήτης Κατοικίας</span>
                </div>
              </div>
            </div>
            
            <div className="relative p-8 border border-brand-border hover:bg-brand-bg transition-colors">
              <Quote className="absolute top-6 left-6 text-brand-accent/20 w-12 h-12 -z-0" />
              <div className="relative z-10">
                <p className="text-sm font-light leading-relaxed mb-8 italic text-brand-muted">
                  "Ο επανασχεδιασμός του επαγγελματικού μας χώρου έδωσε νέα πνοή στην επιχείρησή μας. Έξυπνες λύσεις, τήρηση χρονοδιαγραμμάτων και σύγχρονη ματιά που μας έκανε να ξεχωρίσουμε."
                </p>
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-widest text-brand-text">Μ. Παπαδοπούλου</span>
                  <span className="text-[10px] tracking-widest text-[#555] uppercase">Ιδιοκτήτρια Καταστήματος</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden border-t border-brand-border">
        <div className="absolute inset-0 bg-[#D6C3A3]/5" />
        <div className="relative max-w-4xl mx-auto px-10 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8">
            Ξεκινήστε το <span className="italic font-serif text-brand-accent">έργο</span> σας μαζί μας.
          </h2>
          <p className="text-sm text-brand-muted font-light mb-12 max-w-lg mx-auto leading-relaxed">
            Επικοινωνήστε μαζί μας για να συζητήσουμε τις ιδέες σας και πώς μπορούμε να τις μετουσιώσουμε σε πραγματικότητα.
          </p>
          <Link href="/contact" className="inline-block border border-white/20 px-8 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-brand-text hover:text-brand-bg transition-all">
            Επικοινωνια
          </Link>
        </div>
      </section>
    </>
  );
}
