import Image from 'next/image';
import Link from 'next/link';
import { projectsData } from '@/lib/data';

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="pt-40 pb-20 max-w-[1400px] mx-auto px-10 border-b border-brand-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-light uppercase tracking-[0.2em] mb-8">
            Τα <span className="italic font-serif text-brand-accent lowercase normal-case opacity-90">Εργα</span>
          </h1>
          <p className="text-sm md:text-base text-brand-muted font-light max-w-xl border-l-2 border-brand-accent pl-6 leading-relaxed">
            Από τον αρχικό σχεδιασμό μέχρι την τελική υλοποίηση, εξερευνήστε τα έργα μας σε κατοικίες, επαγγελματικούς χώρους και ανακαινίσεις.
          </p>
        </div>
        
        {/* Simple Filters visually only for now */}
        <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="px-6 py-3 border border-brand-accent text-brand-accent text-[9px] uppercase tracking-[0.3em] bg-brand-accent/5">
              Ολα
            </Link>
            <Link href="/projects?cat=residence" className="px-6 py-3 border border-brand-border text-brand-muted hover:border-brand-accent hover:text-brand-accent text-[9px] uppercase tracking-[0.3em] transition-colors">
              Κατοικιες
            </Link>
            <Link href="/projects?cat=renovation" className="px-6 py-3 border border-brand-border text-brand-muted hover:border-brand-accent hover:text-brand-accent text-[9px] uppercase tracking-[0.3em] transition-colors">
              Ανακαινισεις
            </Link>
            <Link href="/projects?cat=commercial" className="px-6 py-3 border border-brand-border text-brand-muted hover:border-brand-accent hover:text-brand-accent text-[9px] uppercase tracking-[0.3em] transition-colors">
              Επαγγελματικοι Χωροι
            </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
        {projectsData.map((project) => (
          <div key={project.id} className="group block cursor-pointer">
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
              <div className="flex flex-col gap-2 pt-2">
                <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-[#555]">
                  <span className="text-brand-accent">{project.category}</span>
                  <span>{project.location} • {project.year}</span>
                </div>
                <h3 className="text-sm font-medium tracking-wider uppercase mt-1">{project.title}</h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
