import { useState, useEffect } from 'react';
import { Instagram, MapPin, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { Images } from '../lib/image-helper';

type HeaderProps = {
  forceSolid?: boolean;
};

export function Header({ forceSolid = false }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const solidHeader = forceSolid || isScrolled;
  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'Univers', href: '/univers' },
    { label: 'Arrivages', href: '/collections' },
    { label: 'Parfums', href: '/parfums' },
    { label: 'Atelier', href: '/couture' },
    { label: 'Boutique', href: '/boutique' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          solidHeader
            ? 'border-stone-200/80 bg-[#FBFAF7]/95 py-3 shadow-sm backdrop-blur-xl'
            : 'border-white/10 bg-[#171412]/20 py-4 text-white backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8">
          <a href="/" className="flex min-w-0 items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
            <img
              src={Images.logoInstagram}
              alt="Logo La Touche Hakima"
              className={`h-11 w-11 rounded-full object-cover ring-1 transition ${
                solidHeader ? 'ring-stone-200' : 'ring-white/50'
              }`}
            />
            <span className="flex min-w-0 flex-col">
              <span
                className={`truncate font-serif text-2xl font-semibold leading-none tracking-wide md:text-3xl ${
                  solidHeader ? 'text-[#171412]' : 'text-white'
                }`}
              >
                La Touche Hakima
              </span>
              <span
                className={`hidden text-[11px] font-semibold uppercase tracking-[0.24em] md:block ${
                  solidHeader ? 'text-[#8E4A55]' : 'text-white/75'
                }`}
              >
                Mode modeste • Parfums • Couture
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-[13px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  solidHeader
                    ? 'text-stone-700 hover:text-[#8E4A55]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="https://www.instagram.com/latouche_hakima/"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                solidHeader
                  ? 'border-stone-200 text-stone-800 hover:border-[#8E4A55] hover:text-[#8E4A55]'
                  : 'border-white/30 text-white hover:bg-white hover:text-stone-950'
              }`}
              aria-label="Instagram La Touche Hakima"
            >
              <Instagram size={18} />
            </a>
            <a
              href="/collections"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[12px] font-bold uppercase tracking-[0.18em] transition-colors ${
                solidHeader
                  ? 'bg-[#171412] text-white hover:bg-[#8E4A55]'
                  : 'bg-white text-stone-950 hover:bg-[#E5B95F]'
              }`}
            >
              <ShoppingBag size={16} />
              Arrivages
            </a>
          </div>

          <button
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
              solidHeader ? 'border-stone-200 text-stone-950' : 'border-white/40 text-white'
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col bg-[#FBFAF7] px-6 pt-28 transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden`}
      >
        <nav className="mt-4 flex flex-col divide-y divide-stone-200">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center justify-between py-5 font-serif text-3xl font-semibold tracking-wide text-[#171412]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
              <span className="text-base text-[#8E4A55]">→</span>
            </a>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3 pb-24">
          <a
            href="https://www.instagram.com/latouche_hakima/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#171412] px-5 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white"
          >
            <Instagram size={18} /> Instagram
          </a>
          <a
            href="https://maps.google.com/?q=12+Rue+Massenet,+34500+Béziers"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-stone-300 px-5 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#171412]"
          >
            <MapPin size={18} /> Itinéraire
          </a>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-white/10 bg-[#171412] text-white shadow-2xl lg:hidden">
        <a
          href="tel:0603629885"
          className="flex flex-1 items-center justify-center gap-2 py-4 text-[12px] font-bold uppercase tracking-[0.16em]"
        >
          <Phone size={16} />
          Appeler
        </a>
        <a
          href="https://www.instagram.com/latouche_hakima/"
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 border-l border-white/10 py-4 text-[12px] font-bold uppercase tracking-[0.16em]"
        >
          <Instagram size={16} />
          Instagram
        </a>
        <a
          href="https://maps.google.com/?q=12+Rue+Massenet,+34500+Béziers"
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 border-l border-white/10 py-4 text-[12px] font-bold uppercase tracking-[0.16em]"
        >
          <MapPin size={16} />
          Route
        </a>
      </div>
    </>
  );
}
