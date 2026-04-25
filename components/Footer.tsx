import Link from 'next/link';

export function Footer() {
  return (
    <footer className="px-10 py-16 border-t border-brand-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="inline-flex flex-col mb-6">
              <span className="text-lg font-light tracking-[0.2em] uppercase text-brand-text">
                Αλεξανδροπούλου Ζωή
              </span>
              <span className="text-[10px] tracking-[0.4em] text-brand-accent uppercase mt-1">
                Αρχιτεκτονικό Γραφείο
              </span>
            </Link>
            <p className="text-[#CFCFCF] text-[11px] leading-loose max-w-sm">
              <span className="text-white block font-semibold mb-1">Αρχιτέκτονας Αγρίνιο —</span>
              Σύγχρονο αρχιτεκτονικό γραφείο. Εξειδίκευση σε κατοικίες, ανακαινίσεις και λειτουργικό design με καθαρές γραμμές.
            </p>
          </div>
          
          <div>
            <h3 className="text-[10px] tracking-[0.5em] text-brand-accent uppercase mb-8">
              Περιηγηση
            </h3>
            <ul className="flex flex-col gap-4 text-[11px] tracking-widest uppercase opacity-80">
              <li><Link href="/about" className="hover:text-brand-accent transition-colors">Το Γραφείο</Link></li>
              <li><Link href="/projects" className="hover:text-brand-accent transition-colors">Έργα</Link></li>
              <li><Link href="/services" className="hover:text-brand-accent transition-colors">Υπηρεσίες</Link></li>
              <li><Link href="/contact" className="hover:text-brand-accent transition-colors">Επικοινωνία</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-[10px] tracking-[0.5em] text-brand-accent uppercase mb-8">
              Επικοινωνια
            </h3>
            <ul className="flex flex-col gap-4 text-[11px] tracking-widest uppercase opacity-80">
              <li>Αγρίνιο, Ελλάδα</li>
              <li>
                <a href="mailto:info@zoealexandropoulou.gr" className="hover:text-brand-accent transition-colors">
                  <span className="text-brand-accent mr-2">E:</span> info@zoealexandropoulou.gr
                </a>
              </li>
              <li>
                <a href="tel:+302641000000" className="hover:text-brand-accent transition-colors">
                  <span className="text-brand-accent mr-2">T:</span> +30 26410 00000
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#555] text-[9px] uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Αλεξανδροπούλου Ζωή | Αρχιτεκτονικό Γραφείο
          </p>
          <div className="flex space-x-6 text-[9px] tracking-widest text-[#555] uppercase">
            <a href="#" className="hover:text-brand-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-accent transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
