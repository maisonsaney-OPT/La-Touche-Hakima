import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

const faqs = [
  {
    q: 'Où se situe La Touche Hakima ?',
    a: 'La boutique se situe au 12 Rue Massenet, 34500 Béziers.',
  },
  {
    q: 'Peut-on commander à distance ?',
    a: 'Oui. Contactez la boutique par Instagram ou par téléphone pour confirmer les disponibilités, les tailles et les modalités d’envoi.',
  },
  {
    q: 'Proposez-vous la livraison ?',
    a: 'La boutique peut organiser des envois en France et en Europe selon la commande. Les frais et délais sont précisés au moment de l’échange.',
  },
  {
    q: 'Les collections sont-elles toujours disponibles ?',
    a: 'Les rayons fonctionnent par arrivages réguliers. Pour une pièce précise, le plus fiable est de demander directement la disponibilité.',
  },
  {
    q: 'Peut-on demander une retouche ?',
    a: 'Oui. L’atelier couture peut étudier les retouches, ajustements et demandes personnalisées en boutique.',
  },
  {
    q: 'Comment suivre les nouveautés ?',
    a: 'Instagram et TikTok sont les meilleurs canaux pour voir les nouveaux arrivages, inspirations, parfums et infos boutique.',
  },
];

function TikTokIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.05.88.14V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 15.68 6.34 6.34 0 0 0 11.35 22a6.32 6.32 0 0 0 6.33-6.32V8.9a8.03 8.03 0 0 0 4.38 1.33V6.75a4.77 4.77 0 0 1-2.47-.06Z"
      />
    </svg>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FBFAF7] py-20 text-[#171412] md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[0.78fr_1fr]">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">Questions fréquentes</span>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-wide md:text-6xl">
            Les infos utiles avant de passer ou d’écrire.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-stone-600">
            Le plus simple reste souvent un message Instagram avec la photo ou le rayon qui vous intéresse.
          </p>
        </div>

        <div className="divide-y divide-stone-200 rounded-md border border-stone-200 bg-white">
          {faqs.map((faq, index) => (
            <div key={faq.q}>
              <button
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left md:px-7"
                onClick={() => setOpenIndex(index === openIndex ? null : index)}
                aria-expanded={index === openIndex}
              >
                <span className="font-semibold tracking-wide text-[#171412]">{faq.q}</span>
                <ChevronDown
                  className={`shrink-0 text-[#8E4A55] transition-transform duration-300 ${
                    index === openIndex ? 'rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>
              <AnimatePresence>
                {index === openIndex && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-6 text-sm leading-relaxed text-stone-600 md:px-7">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#171412] py-24 text-white md:py-28">
      <div className="absolute inset-0">
        <ImageWithFallback
          src={Images.collectionPoster}
          fallbackSrc={Fallbacks.abaya1}
          alt="Inspiration collection La Touche Hakima"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#171412]/75"></div>
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center md:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#E5B95F]">La touche finale</span>
        <h2 className="mt-4 font-serif text-5xl font-semibold leading-[0.95] tracking-wide md:text-7xl">
          Venez choisir la pièce, la senteur ou l’ajustement.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-white/80">
          Passez en boutique à Béziers ou envoyez un message pour vérifier un arrivage, une couleur, une taille ou une disponibilité parfum.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="https://www.instagram.com/latouche_hakima/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E5B95F] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#171412] transition-colors hover:bg-white"
          >
            <Instagram size={16} />
            Écrire sur Instagram
          </a>
          <a
            href="https://maps.google.com/?q=12+Rue+Massenet,+34500+Béziers"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#171412]"
          >
            <MapPin size={16} />
            Itinéraire
          </a>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const actions = [
    {
      title: 'Instagram',
      text: 'Arrivages, stories, inspirations et réponses rapides.',
      href: 'https://www.instagram.com/latouche_hakima/',
      icon: Instagram,
      label: 'Ouvrir Instagram',
    },
    {
      title: 'TikTok',
      text: 'Aperçus vidéo, rayons et nouveautés en format court.',
      href: 'https://www.tiktok.com/@latouchehakima',
      icon: TikTokIcon,
      label: 'Ouvrir TikTok',
    },
    {
      title: 'Téléphone',
      text: 'Pour une question immédiate sur une taille, une retouche ou une commande.',
      href: 'tel:0603629885',
      icon: Phone,
      label: 'Appeler',
    },
  ];

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">Suivre les nouveautés</span>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-5xl">
              Les nouveaux arrivages vivent surtout sur les réseaux.
            </h2>
          </div>
          <a
            href="https://www.instagram.com/latouche_hakima/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#171412] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#8E4A55]"
          >
            <MessageCircle size={16} />
            Message direct
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {actions.map((action) => (
            <a
              key={action.title}
              href={action.href}
              target={action.href.startsWith('http') ? '_blank' : undefined}
              rel={action.href.startsWith('http') ? 'noreferrer' : undefined}
              className="group rounded-md border border-stone-200 bg-[#FBFAF7] p-6 transition hover:-translate-y-1 hover:border-[#8E4A55]/50 hover:shadow-xl hover:shadow-stone-900/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4E9D0] text-[#8E4A55]">
                <action.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#171412]">{action.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{action.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8E4A55] group-hover:text-[#171412]">
                {action.label} <ExternalLink size={13} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-[#171412] pb-24 pt-14 text-white/60 lg:pb-8">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={Images.logoInstagram}
                alt="Logo La Touche Hakima"
                className="h-14 w-14 rounded-full object-cover ring-1 ring-white/20"
              />
              <div>
                <h3 className="font-serif text-3xl font-semibold leading-none tracking-wide text-white">La Touche Hakima</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#E5B95F]">
                  Béziers
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed">
              Boutique de prêt-à-porter modeste, parfumerie orientale et atelier couture. Abayas, khimars, jilbabs, brumes, parfums et retouches selon arrivages.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/latouche_hakima/"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#171412]"
                aria-label="Instagram La Touche Hakima"
              >
                <Instagram size={19} />
              </a>
              <a
                href="https://www.tiktok.com/@latouchehakima"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#171412]"
                aria-label="TikTok La Touche Hakima"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-white">Navigation</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="/univers" className="hover:text-[#E5B95F]">Univers</a></li>
              <li><a href="/collections" className="hover:text-[#E5B95F]">Arrivages</a></li>
              <li><a href="/parfums" className="hover:text-[#E5B95F]">Parfums Dubai</a></li>
              <li><a href="/couture" className="hover:text-[#E5B95F]">Atelier couture</a></li>
              <li><a href="/boutique" className="hover:text-[#E5B95F]">Nous trouver</a></li>
              <li><a href="/contact" className="hover:text-[#E5B95F]">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-white">Contact</h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#E5B95F]" />
                <span>12 Rue Massenet<br />34500 Béziers</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={17} className="shrink-0 text-[#E5B95F]" />
                <a href="tel:0603629885" className="hover:text-[#E5B95F]">06 03 62 98 85</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} La Touche Hakima. Tous droits réservés.</p>
          <p className="text-white/40">Site vitrine conçu pour présenter les arrivages, la boutique et les contacts utiles.</p>
        </div>
      </div>
    </footer>
  );
}
