import { motion } from 'motion/react';
import { Gift, Instagram, Sparkles, SprayCan } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

export function Parfumerie() {
  const products = [
    { icon: Sparkles, title: 'Parfums Dubai', text: 'Signatures orientales, intenses ou plus douces.' },
    { icon: SprayCan, title: 'Brumes', text: 'Formats faciles à porter au quotidien.' },
    { icon: Gift, title: 'Cadeaux', text: 'Idées simples à offrir, selon les arrivages.' },
  ];

  return (
    <section id="parfums" className="overflow-hidden bg-[#171412] py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-[1fr_0.72fr] gap-4">
              <div className="overflow-hidden rounded-md">
                <ImageWithFallback
                  src={Images.perfumeShelvesVertical}
                  fallbackSrc={Fallbacks.perfume1}
                  alt="Rayon de parfums La Touche Hakima"
                  className="h-full min-h-[520px] w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-md">
                  <ImageWithFallback
                    src={Images.perfumeBlackBottle}
                    fallbackSrc={Fallbacks.perfume3}
                    alt="Flacon de parfum noir"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-md">
                  <ImageWithFallback
                    src={Images.bodyMistProducts}
                    fallbackSrc={Fallbacks.perfume2}
                    alt="Brumes corporelles"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#E5B95F]">Parfumerie</span>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-wide md:text-6xl">
              Senteurs orientales, brumes et petites attentions.
            </h2>
            <p className="mt-6 text-lg font-light leading-relaxed text-white/75">
              Le rayon parfum permet de tester, comparer et repartir avec une senteur qui complète la tenue. Les références changent selon les nouveautés reçues.
            </p>

            <div className="mt-9 grid gap-3">
              {products.map((item) => (
                <div key={item.title} className="flex gap-4 rounded-md border border-white/10 bg-white/[0.06] p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E5B95F] text-[#171412]">
                    <item.icon size={20} />
                  </span>
                  <span>
                    <span className="block font-serif text-2xl font-semibold leading-tight">{item.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/60">{item.text}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="/collections"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#171412] transition-colors hover:bg-[#E5B95F]"
              >
                Voir les parfums
              </a>
              <a
                href="https://www.instagram.com/latouche_hakima/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#171412]"
              >
                <Instagram size={16} />
                Demander conseil
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ModeModeste() {
  const items = ['Abayas', 'Jilbabs', 'Khimars', 'Robes', 'Ensembles', 'Accessoires'];

  return (
    <section className="bg-[#FBFAF7] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center md:px-8">
        <h2 className="font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-6xl">
          Abayas, khimars & tenues élégantes
        </h2>
        <p className="mx-auto mt-5 mb-14 max-w-2xl text-stone-600">
          Des pièces choisies pour allier pudeur, confort et élégance, avec plusieurs couleurs, coupes et styles selon les arrivages.
        </p>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
          {items.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group flex min-h-[120px] flex-col items-center justify-center rounded-md border border-stone-200 bg-white p-6 transition hover:border-[#8E4A55]/50 hover:shadow-lg hover:shadow-stone-900/10"
            >
              <h3 className="font-semibold text-[#171412] transition-colors group-hover:text-[#8E4A55]">{item}</h3>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-stone-500">
          Disponible selon arrivage • Prix sur demande
        </div>
      </div>
    </section>
  );
}
