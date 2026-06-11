import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

const images = [
  { id: 1, src: Images.perfumeKensBottles, fallback: Fallbacks.perfume2, title: 'Parfums Dubai', span: 'col-span-2 row-span-2' },
  { id: 2, src: Images.abayaBeigeFront, fallback: Fallbacks.abaya1, title: 'Abaya beige', span: 'col-span-1 row-span-2' },
  { id: 3, src: Images.greenAbayaLifestyle, fallback: Fallbacks.abaya2, title: 'Inspiration verte', span: 'col-span-1 row-span-1' },
  { id: 4, src: Images.abayaYellowLook, fallback: Fallbacks.abaya3, title: 'Robe lumineuse', span: 'col-span-1 row-span-2' },
  { id: 5, src: Images.fabricColorsRack, fallback: Fallbacks.fabric, title: 'Nuancier de couleurs', span: 'col-span-1 row-span-1' },
  { id: 6, src: Images.sewingMachineAtelier, fallback: Fallbacks.couture, title: 'Atelier couture', span: 'col-span-2 row-span-1' },
  { id: 7, src: Images.boutiqueOpeningPoster, fallback: Fallbacks.boutique, title: 'Boutique à Béziers', span: 'col-span-1 row-span-2' },
  { id: 8, src: Images.bodyMistProducts, fallback: Fallbacks.perfume3, title: 'Brumes corporelles', span: 'col-span-1 row-span-1' },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<(typeof images)[number] | null>(null);

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">Galerie</span>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-6xl">
              Des photos réelles pour choisir avec plus d'assurance.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-stone-600">
            Un aperçu des rayons, des tissus, des parfums et des inspirations partagées par La Touche Hakima.
          </p>
        </div>

        <div className="grid auto-rows-[150px] grid-cols-2 gap-2 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
          {images.map((img, index) => (
            <motion.button
              key={img.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`group relative overflow-hidden rounded-md bg-stone-100 text-left ${img.span}`}
              onClick={() => setSelectedImage(img)}
            >
              <ImageWithFallback
                src={img.src}
                fallbackSrc={img.fallback}
                alt={img.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/75 via-[#171412]/10 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95"></div>
              <span className="absolute bottom-4 left-4 right-4 translate-y-2 text-sm font-bold uppercase tracking-[0.18em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {img.title}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#171412]/94 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#171412] transition-colors hover:bg-[#E5B95F]"
              onClick={(event) => {
                event.stopPropagation();
                setSelectedImage(null);
              }}
              aria-label="Fermer la galerie"
            >
              <X size={22} />
            </button>
            <figure className="w-full max-w-5xl">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="mx-auto max-h-[82vh] rounded-md object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-sm font-bold uppercase tracking-[0.22em] text-white/75">
                {selectedImage.title}
              </figcaption>
            </figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
