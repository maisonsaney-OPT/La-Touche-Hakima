import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Gift, Instagram, Scissors, Shirt, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

const options = [
  {
    id: 'tenue',
    icon: Shirt,
    label: 'Composer une tenue',
    response: 'Commencez par les abayas, robes et khimars, puis choisissez la couleur ou la coupe qui correspond à votre journée.',
    href: '/collections',
    cta: 'Voir les arrivages',
  },
  {
    id: 'parfum',
    icon: Sparkles,
    label: 'Trouver un parfum',
    response: 'Passez par le rayon parfumerie pour comparer les senteurs, les brumes et les formats disponibles en boutique.',
    href: '/parfums',
    cta: 'Explorer les parfums',
  },
  {
    id: 'retouche',
    icon: Scissors,
    label: 'Ajuster une pièce',
    response: 'Pour un tombé plus net, contactez la boutique avec une photo ou passez directement pour parler retouche.',
    href: '/couture',
    cta: 'Voir l’atelier',
  },
  {
    id: 'cadeau',
    icon: Gift,
    label: 'Préparer un cadeau',
    response: 'Les parfums, brumes et petits accessoires sont les plus simples à offrir quand vous voulez une attention élégante.',
    href: 'https://www.instagram.com/latouche_hakima/',
    cta: 'Demander conseil',
  },
];

export function SmartGuide() {
  const [selected, setSelected] = useState('tenue');
  const selectedOption = options.find((option) => option.id === selected) ?? options[0];

  return (
    <section className="relative overflow-hidden bg-[#171412] py-20 text-white md:py-24">
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback
          src={Images.fabricColorsDetail}
          fallbackSrc={Fallbacks.fabric}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[#171412]/90"></div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#E5B95F]">Guide rapide</span>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-wide md:text-6xl">
            Que recherchez-vous aujourd'hui ?
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
            Choisissez votre intention et laissez la page vous emmener vers le bon rayon, sans perdre le fil.
          </p>
        </div>

        <div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`group flex min-h-[112px] items-center justify-between gap-4 rounded-md border p-5 text-left transition-all duration-300 ${
                selected === opt.id
                  ? 'border-[#E5B95F] bg-[#E5B95F] text-[#171412]'
                  : 'border-white/20 bg-white/[0.06] text-white/80 hover:border-white/40 hover:bg-white/[0.09]'
              }`}
            >
              <span className="flex items-center gap-4">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                    selected === opt.id ? 'bg-[#171412] text-white' : 'bg-white/10 text-[#E5B95F]'
                  }`}
                >
                  <opt.icon size={20} />
                </span>
                <span className="text-lg font-semibold leading-tight">{opt.label}</span>
              </span>
              <ChevronRight className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" size={20} />
            </button>
          ))}
          </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedOption.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-5 rounded-md border border-white/10 bg-white/[0.07] p-6 md:p-8"
          >
            <p className="max-w-2xl text-xl font-light leading-relaxed text-white/90 md:text-2xl">
              {selectedOption.response}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={selectedOption.href}
                target={selectedOption.href.startsWith('http') ? '_blank' : undefined}
                rel={selectedOption.href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E5B95F] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#171412] transition-colors hover:bg-white"
              >
                {selectedOption.href.startsWith('http') && <Instagram size={16} />}
                {selectedOption.cta}
              </a>
              <a
                href="tel:0603629885"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#171412]"
              >
                Appeler la boutique
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
