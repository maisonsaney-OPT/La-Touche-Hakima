import { motion } from 'motion/react';
import { Gift, MapPin, Package, Scissors, Shirt, Sparkles, Star } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

export function TrustBar() {
  const points = [
    { icon: MapPin, label: 'Boutique locale', text: '12 Rue Massenet, Béziers' },
    { icon: Star, label: 'Appréciée', text: '4,9/5 sur Google' },
    { icon: Package, label: 'À distance', text: 'Envoi France & Europe' },
    { icon: Scissors, label: 'Atelier', text: 'Couture et retouches' },
  ];

  return (
    <section className="border-y border-stone-200 bg-[#FBFAF7] py-5 text-[#171412]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, index) => (
            <motion.div
              key={point.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 border-l border-stone-200 bg-white/60 px-4 py-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4E9D0] text-[#8E4A55]">
                <point.icon className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#8E4A55]">
                  {point.label}
                </span>
                <span className="mt-1 block text-sm font-medium text-stone-700">{point.text}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Categories() {
  const categories = [
    {
      icon: Shirt,
      eyebrow: 'Mode modeste',
      title: 'Abayas, robes & ensembles',
      desc: 'Des coupes fluides, des couleurs choisies et des pièces faciles à porter.',
      image: Images.abayaBlackFront,
      fallback: Fallbacks.abaya1,
      href: '/collections',
    },
    {
      icon: Sparkles,
      eyebrow: 'Couleurs',
      title: 'Khimars & jilbabs',
      desc: 'Sélections selon arrivage, matière, couvrance et confort recherché.',
      image: Images.greenAbayaLifestyle,
      fallback: Fallbacks.abaya2,
      href: '/collections',
    },
    {
      icon: Gift,
      eyebrow: 'Parfumerie',
      title: 'Parfums Dubai & brumes',
      desc: 'Parfums, sprays, brumes corporelles et idées cadeaux à découvrir en rayon.',
      image: Images.perfumeBlackBottle,
      fallback: Fallbacks.perfume1,
      href: '/parfums',
    },
    {
      icon: Scissors,
      eyebrow: 'Atelier',
      title: 'Couture & retouche',
      desc: 'Ajustements, retouches et conseils pour un tombé plus juste.',
      image: Images.sewingMachineAtelier,
      fallback: Fallbacks.couture,
      href: '/couture',
    },
  ];
  const rollingCategories = [...categories, ...categories];

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">Nos univers</span>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-6xl">
              Une boutique, plusieurs façons de trouver votre touche.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-stone-600">
            Chaque rayon est pensé pour passer naturellement de la tenue au parfum, puis aux ajustements si une pièce mérite d'être parfaitement à vous.
          </p>
        </div>
      </div>

      <div className="rolling-tape" aria-label="Univers La Touche Hakima">
        <div className="rolling-track">
          {rollingCategories.map((cat, index) => {
            const isDuplicate = index >= categories.length;

            return (
            <a
              key={`${cat.title}-${index}`}
              href={cat.href}
              aria-hidden={isDuplicate}
              tabIndex={isDuplicate ? -1 : 0}
              className="rolling-card group flex flex-col overflow-hidden rounded-md border border-stone-200 bg-[#FBFAF7] transition duration-500 hover:-translate-y-2 hover:border-[#8E4A55]/40 hover:shadow-xl hover:shadow-stone-900/10"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src={cat.image}
                  fallbackSrc={cat.fallback}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/55 via-transparent to-transparent"></div>
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#8E4A55] backdrop-blur-sm">
                  <cat.icon size={20} />
                </span>
                <span className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-[0.22em] text-white/90">
                  {cat.eyebrow}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-2xl font-semibold leading-tight text-[#171412]">{cat.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{cat.desc}</p>
                <span className="mt-auto pt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#8E4A55] transition-colors group-hover:text-[#171412]">
                  Explorer
                </span>
              </div>
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
