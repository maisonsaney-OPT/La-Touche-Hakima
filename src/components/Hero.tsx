import { motion } from 'motion/react';
import { Instagram, MapPin, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

export function Hero() {
  const details = [
    { icon: Star, label: '4,9 sur Google' },
    { icon: MapPin, label: '12 Rue Massenet, Béziers' },
    { icon: Sparkles, label: 'Arrivages mode & parfums' },
  ];

  return (
    <section id="top" className="relative flex min-h-[86svh] items-center overflow-hidden pt-24 pb-14">
      <div className="absolute inset-0 h-full w-full">
        <ImageWithFallback
          src={Images.heroPerfumeShelves}
          fallbackSrc={Fallbacks.hero}
          alt="Rayons de parfums dans la boutique La Touche Hakima"
          className="h-full w-full object-cover object-[62%_center]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,16,14,0.92)_0%,rgba(18,16,14,0.76)_42%,rgba(18,16,14,0.26)_100%)]"></div>
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#FBFAF7] via-[#FBFAF7]/35 to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-6xl font-semibold leading-[0.9] tracking-wide md:text-8xl lg:text-9xl"
          >
            La Touche Hakima
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-white/90 md:text-2xl"
          >
            Boutique de prêt-à-porter modeste, parfumerie orientale et atelier couture à Béziers. Des abayas, khimars, jilbabs, parfums Dubai et retouches pensées pour une élégance simple au quotidien.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="/collections"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E5B95F] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-[#171412] transition-colors hover:bg-white"
            >
              <ShoppingBag size={18} />
              Voir les arrivages
            </a>
            <a
              href="https://www.instagram.com/latouche_hakima/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/35 px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#171412]"
            >
              <Instagram size={18} />
              Commander en DM
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 grid max-w-3xl grid-cols-1 gap-3 text-sm sm:grid-cols-3"
          >
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex items-center gap-3 border-l border-white/25 bg-white/[0.06] px-4 py-3 backdrop-blur-sm"
              >
                <detail.icon className="h-4 w-4 shrink-0 text-[#E5B95F]" />
                <span className="font-medium text-white/90">{detail.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
