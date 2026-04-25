import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-40 pb-20 max-w-[1400px] mx-auto px-10 border-b border-brand-border">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 item-start">
        
        <div>
          <h1 className="text-4xl md:text-5xl font-light uppercase tracking-[0.2em] mb-8">
            Επικοινωνια
          </h1>
          <p className="text-lg text-brand-muted font-light leading-relaxed mb-16 border-l-2 border-brand-accent pl-6">
            Είτε πρόκειται για τον σχεδιασμό της νέας σας κατοικίας, είτε για την ανακαίνιση του επαγγελματικού σας χώρου, βρισκόμαστε στη <span className="text-brand-text italic font-serif">διάθεσή σας</span> για να συζητήσουμε τις ιδέες σας.
          </p>

          <div className="space-y-10 border-t border-brand-border pt-10">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-0.5 opacity-60" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-brand-text mb-2 tracking-widest uppercase text-[11px]">Διεύθυνση Γραφείου</h3>
                <p className="text-[#555] font-light text-xs leading-relaxed uppercase tracking-widest">
                  Ηρώων Πολυτεχνείου & Ανώνυμη Οδός<br />
                  Αγρίνιο, 30131<br />
                  Ελλάδα
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-brand-accent shrink-0 mt-0.5 opacity-60" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-brand-text mb-2 tracking-widest uppercase text-[11px]">Τηλέφωνο</h3>
                <a href="tel:+302641000000" className="text-[#555] font-light text-xs uppercase tracking-widest hover:text-brand-accent transition-colors">
                  +30 26410 00000
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-brand-accent shrink-0 mt-0.5 opacity-60" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-brand-text mb-2 tracking-widest uppercase text-[11px]">Email</h3>
                <a href="mailto:info@zoealexandropoulou.gr" className="text-[#555] font-light text-xs uppercase tracking-widest hover:text-brand-accent transition-colors">
                  info@zoealexandropoulou.gr
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-brand-accent shrink-0 mt-0.5 opacity-60" strokeWidth={1.5} />
              <div>
                <h3 className="font-medium text-brand-text mb-2 tracking-widest uppercase text-[11px]">Ωράριο Λειτουργίας</h3>
                <p className="text-[#555] font-light text-xs leading-relaxed uppercase tracking-widest">
                  Δευτέρα - Παρασκευή: 09:00 - 17:00<br />
                  Σάββατο: Με ραντεβού
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-brand-surface border border-brand-border p-8 md:p-12">
          <h2 className="text-[10px] tracking-[0.5em] text-brand-accent uppercase mb-12">
            Φορμα Επικοινωνιας
          </h2>
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="name" className="text-[9px] uppercase tracking-widest text-[#555]">Ονοματεπωνυμο</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-brand-bg border-b border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors font-light text-[#CFCFCF]"
                  placeholder="Το όνομά σας"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-[9px] uppercase tracking-widest text-[#555]">Τηλεφωνο</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full bg-brand-bg border-b border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors font-light text-[#CFCFCF]"
                  placeholder="Το τηλέφωνό σας"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-[9px] uppercase tracking-widest text-[#555]">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-brand-bg border-b border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors font-light text-[#CFCFCF]"
                placeholder="Το email σας"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="text-[9px] uppercase tracking-widest text-[#555]">Θεμα</label>
              <select 
                id="subject" 
                className="w-full bg-brand-bg border-b border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors text-brand-muted font-light appearance-none"
              >
                <option value="">Επιλέξτε θέμα...</option>
                <option value="residence">Σχεδιασμός Κατοικίας</option>
                <option value="renovation">Ανακαίνιση</option>
                <option value="commercial">Επαγγελματικός Χώρος</option>
                <option value="other">Άλλο</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-[9px] uppercase tracking-widest text-[#555]">Μηνυμα</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full bg-brand-bg border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors resize-none font-light text-[#CFCFCF] mt-2"
                placeholder="Περιγράψτε μας το έργο που έχετε στο μυαλό σας..."
              ></textarea>
            </div>

            <button 
              type="button" 
              className="w-full border border-white/20 py-4 uppercase tracking-[0.3em] text-[10px] hover:bg-brand-text hover:text-brand-bg transition-all mt-4"
            >
              Αποστολη Μηνυματος
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
