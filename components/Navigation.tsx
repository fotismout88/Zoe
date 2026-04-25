'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '/', label: 'Αρχική' },
    { href: '/about', label: 'Γραφείο' },
    { href: '/services', label: 'Υπηρεσίες' },
    { href: '/projects', label: 'Έργα' },
    { href: '/blog', label: 'Άρθρα' },
    { href: '/contact', label: 'Επικοινωνία' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-brand-bg/95 backdrop-blur-md border-brand-border py-4'
          : 'bg-transparent border-brand-border py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
        <Link href="/" className="group relative z-50 flex flex-col">
          <span className="text-xl font-light tracking-[0.2em] uppercase text-brand-text">
            Αλεξανδροπούλου Ζωή
          </span>
          <span className="text-[10px] tracking-[0.4em] text-brand-accent uppercase mt-1">
            Αρχιτεκτονικό Γραφείο — Αγρίνιο
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-widest uppercase opacity-80">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-brand-accent ${
                  isActive ? 'text-brand-accent font-medium' : 'text-brand-text'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden relative z-50 text-brand-text p-2 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 z-40 bg-brand-bg/98 backdrop-blur-xl flex flex-col items-center justify-center pt-20"
            >
              <nav className="flex flex-col items-center gap-8">
                {links.map((link) => {
                  const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-2xl font-[family-name:var(--font-heading)] uppercase tracking-widest ${
                        isActive ? 'text-brand-accent' : 'text-brand-muted'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
