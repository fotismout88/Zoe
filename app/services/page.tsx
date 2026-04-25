import Image from 'next/image';
import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      id: "architecture",
      title: "Αρχιτεκτονικός Σχεδιασμός",
      shortDesc: "Από τη σύλληψη της κεντρικής ιδέας έως την οριστική μελέτη εφαρμογής.",
      features: [
        "Σχεδιασμός νέων κατοικιών και πολυκατοικιών",
        "Ογκοπλαστική Μελέτη (3D Modeling & Photorealism)",
        "Βιοκλιματικός σχεδιασμός",
        "Έκδοση οικοδομικών αδειών"
      ],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
    },
    {
      id: "renovation",
      title: "Ανακαινίσεις",
      shortDesc: "Ριζική ανανέωση υφιστάμενων χώρων, κατοικιών και διαμερισμάτων.",
      features: [
        "Μελέτη αναδιοργάνωσης εσωτερικών χώρων",
        "Σχεδιασμός custom επίπλων και ειδικών κατασκευών",
        "Μελέτη φωτισμού",
        "Επιλογή υλικών και υφών"
      ],
      image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2074&auto=format&fit=crop"
    },
    {
      id: "commercial",
      title: "Επαγγελματικοί Χώροι",
      shortDesc: "Tailor-made λύσεις για καταστήματα, χώρους εστίασης και γραφεία.",
      features: [
        "Brand identity translation σε χωρική εμπειρία",
        "Μελέτη εργονομίας",
        "Αδειοδοτήσεις καταστημάτων υγειονομικού ενδιαφέροντος",
        "Επίβλεψη και Project Management"
      ],
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1932&auto=format&fit=crop"
    }
  ];

  return (
    <div className="pt-40 pb-20 border-b border-brand-border">
      <div className="max-w-[1400px] mx-auto px-10">
        <h1 className="text-4xl md:text-5xl font-light uppercase tracking-[0.2em] mb-8">
          Οι Υπηρεσιες <span className="italic font-serif text-brand-accent lowercase normal-case opacity-90">Μας</span>
        </h1>
        <p className="text-lg md:text-xl text-brand-muted font-light max-w-3xl mb-24 border-l-2 border-brand-accent pl-6 leading-relaxed">
          Παρέχουμε ολοκληρωμένες υπηρεσίες αρχιτεκτονικού σχεδιασμού, καλύπτοντας κάθε στάδιο ενός έργου, από την αρχική ιδέα μέχρι την τελική παράδοση (turn-key solutions).
        </p>

        <div className="space-y-32">
          {services.map((service, index) => (
            <div key={service.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:pl-0' : ''}`}>
              <div className={`relative aspect-[4/3] w-full bg-[#111111] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover opacity-80 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-brand-accent tracking-[0.4em] uppercase text-[10px] mb-6 block">0{index + 1}</span>
                <h2 className="text-3xl font-light mb-6 tracking-wide">
                  {service.title}
                </h2>
                <p className="text-[#CFCFCF] text-[13px] font-light leading-relaxed mb-10 max-w-md">
                  {service.shortDesc}
                </p>
                <div className="pl-6 border-l border-brand-border">
                  <ul className="space-y-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="text-[#CFCFCF] text-xs font-light tracking-wide flex items-start gap-4">
                        <span className="text-brand-accent text-[10px] mt-0.5 opacity-60">■</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-32 pt-20 border-t border-brand-border text-center">
            <h3 className="text-2xl font-light mb-10">Θέλετε να συζητήσουμε <span className="italic font-serif text-brand-accent">τις ανάγκες</span> σας;</h3>
            <Link href="/contact" className="inline-block border border-white/20 px-8 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-brand-text hover:text-brand-bg transition-all">
              Κλειστε Ραντεβου
            </Link>
        </div>
      </div>
    </div>
  );
}
