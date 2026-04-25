import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: 'Αρχιτεκτονικός σύμβουλος: Πότε τον χρειάζεστε για την ανακαίνιση στο Αγρίνιο;',
      excerpt: 'Η ανακαίνιση ενός χώρου είναι μια πολύπλοκη διαδικασία. Μάθετε γιατί η συμβολή ενός αρχιτέκτονα είναι καθοριστική για το τελικό αποτέλεσμα.',
      date: '24 Οκτ 2024',
      category: 'Ανακαινίσεις',
      image: 'https://images.unsplash.com/photo-1542621334-a254cf47733d?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Οι τάσεις στο design κατοικιών για το 2025',
      excerpt: 'Από τα βιώσιμα υλικά μέχρι τους γήινους τόνους, ανακαλύψτε τις τάσεις που θα κυριαρχήσουν στον αρχιτεκτονικό σχεδιασμό.',
      date: '12 Σεπ 2024',
      category: 'Design & Trends',
      image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Βιοκλιματικός Σχεδιασμός: Το μέλλον της κατοικίας',
      excerpt: 'Πώς ο σωστός αρχιτεκτονικός σχεδιασμός μπορεί να μειώσει το ενεργειακό αποτύπωμα και να βελτιώσει την ποιότητα ζωής σας.',
      date: '05 Αυγ 2024',
      category: 'Βιωσιμότητα',
      image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1927&auto=format&fit=crop'
    }
  ];

  return (
    <div className="pt-40 pb-20 max-w-[1400px] mx-auto px-10 border-b border-brand-border">
      <div className="mb-24">
        <h1 className="text-4xl md:text-5xl font-light uppercase tracking-[0.2em] mb-8">
          Αρθρα & <span className="italic font-serif text-brand-accent lowercase normal-case opacity-90">Νεα</span>
        </h1>
        <p className="text-lg text-brand-muted font-light max-w-xl border-l-2 border-brand-accent pl-6 leading-relaxed">
          Απόψεις, συμβουλές και τάσεις γύρω από την αρχιτεκτονική, τον σχεδιασμό και την κατασκευή. 
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <article key={article.id} className="group border border-brand-border bg-[#111111] flex flex-col h-full hover:border-[#D6C3A3]/20 transition-colors">
            <Link href="#" className="flex-1 flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#222]">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 mix-blend-luminosity grayscale hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-10 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-[9px] uppercase tracking-widest mb-6 border-b border-white/5 pb-4">
                  <span className="text-brand-accent">{article.category}</span>
                  <span className="text-[#555]">{article.date}</span>
                </div>
                <h2 className="text-lg mb-4 font-light leading-snug">
                  {article.title}
                </h2>
                <p className="text-[#CFCFCF] text-sm font-light leading-relaxed mb-8 flex-1">
                  {article.excerpt}
                </p>
                <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] hover:text-brand-accent transition-colors">
                  Περισσοτερα
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-brand-accent" />
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
