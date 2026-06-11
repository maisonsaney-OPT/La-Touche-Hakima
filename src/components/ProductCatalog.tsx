import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Filter, Instagram, SlidersHorizontal, X } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

type Product = {
  id: number;
  name: string;
  category: string;
  colors: string[];
  sizes: string[];
  status: string;
  image: string;
  fallback: string;
  note: string;
  badge?: string;
};

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Abaya noire fluide',
    category: 'Abayas',
    colors: ['Noir'],
    sizes: ['S', 'M', 'L', 'XL'],
    status: 'Prix sur demande',
    image: Images.abayaBlackFront,
    fallback: Fallbacks.abaya1,
    note: 'Coupe sobre, idéale pour le quotidien comme pour les occasions.',
    badge: 'Essentiel',
  },
  {
    id: 2,
    name: 'Abaya beige élégante',
    category: 'Abayas',
    colors: ['Beige'],
    sizes: ['S', 'M', 'L'],
    status: 'En boutique',
    image: Images.abayaBeigeFront,
    fallback: Fallbacks.abaya2,
    note: 'Une teinte douce facile à associer avec des accessoires naturels.',
  },
  {
    id: 3,
    name: 'Ensemble vert pastel',
    category: 'Khimars & jilbabs',
    colors: ['Vert'],
    sizes: ['Taille unique'],
    status: 'Selon arrivage',
    image: Images.greenAbayaLifestyle,
    fallback: Fallbacks.abaya3,
    note: 'Une silhouette douce et lumineuse pour les beaux jours.',
    badge: 'Inspiration',
  },
  {
    id: 4,
    name: 'Robe jaune lumineuse',
    category: 'Robes',
    colors: ['Jaune'],
    sizes: ['M', 'L'],
    status: 'Nouvel arrivage',
    image: Images.abayaYellowLook,
    fallback: Fallbacks.abaya1,
    note: 'Une pièce plus expressive, pensée pour illuminer une tenue.',
  },
  {
    id: 5,
    name: 'Sélection colorée',
    category: 'Khimars & jilbabs',
    colors: ['Vert', 'Rose', 'Beige', 'Bleu', 'Bordeaux'],
    sizes: ['Taille unique'],
    status: 'Plusieurs coloris',
    image: Images.fabricColorsRack,
    fallback: Fallbacks.fabric,
    note: 'Des matières et couleurs à choisir directement en boutique.',
  },
  {
    id: 6,
    name: 'Rayon abayas festives',
    category: 'Abayas',
    colors: ['Noir', 'Beige', 'Bordeaux', 'Bleu'],
    sizes: ['M', 'L', 'XL'],
    status: 'Arrivages réguliers',
    image: Images.abayaFabricRack,
    fallback: Fallbacks.fabric,
    note: 'Des modèles variés selon les saisons et les nouveautés reçues.',
  },
  {
    id: 7,
    name: 'Parfums Kenzie',
    category: 'Parfums',
    colors: [],
    sizes: ['50 ml', '100 ml'],
    status: 'En rayon',
    image: Images.perfumeKensBottles,
    fallback: Fallbacks.perfume1,
    note: 'Des senteurs orientales à tester sur place selon disponibilité.',
    badge: 'Parfum',
  },
  {
    id: 8,
    name: 'Brumes corporelles',
    category: 'Parfums',
    colors: [],
    sizes: ['250 ml'],
    status: 'Idée cadeau',
    image: Images.bodyMistProducts,
    fallback: Fallbacks.perfume2,
    note: 'Des brumes faciles à offrir, à porter seules ou avec un parfum.',
  },
  {
    id: 9,
    name: 'Flacon noir intense',
    category: 'Parfums',
    colors: [],
    sizes: ['100 ml'],
    status: 'À découvrir',
    image: Images.perfumeBlackBottle,
    fallback: Fallbacks.perfume3,
    note: 'Une présence plus marquée pour celles qui aiment les signatures profondes.',
  },
  {
    id: 10,
    name: 'Collection sprays',
    category: 'Parfums',
    colors: [],
    sizes: ['100 ml'],
    status: 'Plusieurs senteurs',
    image: Images.perfumeSpraysDisplay,
    fallback: Fallbacks.perfume1,
    note: 'Un rayon pratique pour comparer les senteurs et formats rapidement.',
  },
  {
    id: 11,
    name: 'Accessoires & finitions',
    category: 'Accessoires',
    colors: ['Noir', 'Beige', 'Rose'],
    sizes: ['Unique'],
    status: 'Selon stock',
    image: Images.boutiqueClothingRack,
    fallback: Fallbacks.boutique,
    note: 'Des détails utiles pour compléter une tenue ou préparer un cadeau.',
  },
];

const CATEGORIES = ['Tout', 'Abayas', 'Khimars & jilbabs', 'Robes', 'Parfums', 'Accessoires'];

const COLOR_SWATCH: Record<string, string> = {
  Noir: '#171412',
  Beige: '#d8c8ab',
  Vert: '#8aa36f',
  Jaune: '#e8c851',
  Rose: '#c7798a',
  Bleu: '#617b9d',
  Bordeaux: '#7f2438',
};

type ProductCatalogProps = {
  initialCategory?: string;
  eyebrow?: string;
  headline?: string;
  intro?: string;
  showCategoryTabs?: boolean;
};

export function ProductCatalog({
  initialCategory = 'Tout',
  eyebrow = 'Catalogue',
  headline = 'Arrivages, tailles et senteurs à demander en boutique.',
  intro = 'Le stock change régulièrement. Utilisez les filtres pour préparer votre visite, puis contactez la boutique pour confirmer une taille, une couleur ou une senteur.',
  showCategoryTabs = true,
}: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeColor, setActiveColor] = useState('');
  const [activeSize, setActiveSize] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    setActiveCategory(initialCategory);
    setActiveColor('');
    setActiveSize('');
    setIsFilterOpen(false);
  }, [initialCategory]);

  const productsForCategory = useMemo(() => {
    return PRODUCTS.filter((product) => activeCategory === 'Tout' || product.category === activeCategory);
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    return productsForCategory.filter((product) => {
      if (activeColor && !product.colors.includes(activeColor)) return false;
      if (activeSize && !product.sizes.includes(activeSize)) return false;
      return true;
    });
  }, [activeColor, activeSize, productsForCategory]);

  const availableColors = useMemo(() => {
    return Array.from(new Set(productsForCategory.flatMap((product) => product.colors)));
  }, [productsForCategory]);

  const availableSizes = useMemo(() => {
    return Array.from(new Set(productsForCategory.flatMap((product) => product.sizes)));
  }, [productsForCategory]);

  const resetFilters = () => {
    setActiveColor('');
    setActiveSize('');
  };

  return (
    <section id="collections" className="bg-[#FBFAF7] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">{eyebrow}</span>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-6xl">
              {headline}
            </h2>
          </div>
          <div className="max-w-sm text-sm leading-relaxed text-stone-600">
            {intro}
          </div>
        </div>

        {showCategoryTabs && (
        <div className="mb-8 flex gap-2 overflow-x-auto pb-3 hide-scrollbar">
          {CATEGORIES.map((category) => {
            const count = category === 'Tout' ? PRODUCTS.length : PRODUCTS.filter((product) => product.category === category).length;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  resetFilters();
                }}
                aria-pressed={activeCategory === category}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition ${
                  activeCategory === category
                    ? 'border-[#171412] bg-[#171412] text-white'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-[#8E4A55] hover:text-[#8E4A55]'
                }`}
              >
                {category}
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">{count}</span>
              </button>
            );
          })}
        </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <div className="lg:hidden">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-stone-200 bg-white px-5 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#171412]"
            >
              <Filter size={18} />
              Filtrer les résultats
            </button>
          </div>

          <aside className={`${isFilterOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="sticky top-28 rounded-md border border-stone-200 bg-white p-5">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4E9D0] text-[#8E4A55]">
                    <SlidersHorizontal size={18} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#171412]">Filtres</h3>
                    <p className="mt-1 text-xs text-stone-500">{filteredProducts.length} résultat(s)</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 lg:hidden"
                  aria-label="Fermer les filtres"
                >
                  <X size={16} />
                </button>
              </div>

              {availableColors.length > 0 && (
                <div className="border-t border-stone-100 py-6">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Couleur</h4>
                  <div className="flex flex-wrap gap-2">
                    {availableColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setActiveColor(activeColor === color ? '' : color)}
                        aria-pressed={activeColor === color}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                          activeColor === color
                            ? 'border-[#8E4A55] bg-[#8E4A55] text-white'
                            : 'border-stone-200 bg-[#FBFAF7] text-stone-700 hover:border-[#8E4A55]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: COLOR_SWATCH[color] ?? '#d6d3d1' }}
                        />
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {availableSizes.length > 0 && (
                <div className="border-t border-stone-100 py-6">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Taille / format</h4>
                  <div className="flex flex-wrap gap-2">
                    {availableSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setActiveSize(activeSize === size ? '' : size)}
                        aria-pressed={activeSize === size}
                        className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                          activeSize === size
                            ? 'border-[#171412] bg-[#171412] text-white'
                            : 'border-stone-200 bg-[#FBFAF7] text-stone-700 hover:border-[#8E4A55]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={resetFilters}
                disabled={!activeColor && !activeSize}
                className="w-full rounded-full border border-stone-200 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-stone-700 transition hover:border-[#8E4A55] hover:text-[#8E4A55] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Réinitialiser
              </button>
            </div>
          </aside>

          <div>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-stone-600">
                {filteredProducts.length} {filteredProducts.length > 1 ? 'pièces ou rayons trouvés' : 'pièce ou rayon trouvé'}
              </p>
              <a
                href="https://www.instagram.com/latouche_hakima/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#8E4A55] hover:text-[#171412]"
              >
                <Instagram size={16} />
                Demander une disponibilité
              </a>
            </div>

            {filteredProducts.length > 0 ? (
              <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 16 }}
                      transition={{ duration: 0.28 }}
                      key={product.id}
                      className="group overflow-hidden rounded-md border border-stone-200 bg-white"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                        <ImageWithFallback
                          src={product.image}
                          fallbackSrc={product.fallback}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/65 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95"></div>
                        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                          <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#171412] backdrop-blur">
                            {product.category}
                          </span>
                          {product.badge && (
                            <span className="rounded-full bg-[#8E4A55] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                              {product.badge}
                            </span>
                          )}
                        </div>
                        <a
                          href="https://www.instagram.com/latouche_hakima/"
                          target="_blank"
                          rel="noreferrer"
                          className="absolute inset-x-4 bottom-4 translate-y-3 rounded-full bg-white px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.18em] text-[#171412] opacity-0 transition-all duration-300 hover:bg-[#E5B95F] group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          Demander dispo
                        </a>
                      </div>
                      <div className="p-5">
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <h3 className="font-serif text-2xl font-semibold leading-tight text-[#171412]">
                            {product.name}
                          </h3>
                          <span className="shrink-0 text-right text-xs font-bold uppercase tracking-[0.16em] text-[#8E4A55]">
                            {product.status}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-stone-600">{product.note}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {product.colors.map((color) => (
                            <span key={color} className="inline-flex items-center gap-2 rounded-full bg-[#FBFAF7] px-3 py-1 text-xs text-stone-700">
                              <span
                                className="h-3 w-3 rounded-full border border-black/10"
                                style={{ backgroundColor: COLOR_SWATCH[color] ?? '#d6d3d1' }}
                              />
                              {color}
                            </span>
                          ))}
                          {product.sizes.slice(0, 3).map((size) => (
                            <span key={size} className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700">
                              {size}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="rounded-md border border-stone-200 bg-white px-6 py-16 text-center">
                <p className="font-serif text-3xl font-semibold text-[#171412]">Aucun résultat pour ces filtres.</p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-600">
                  Essayez une autre couleur ou contactez la boutique, certains arrivages ne restent pas longtemps en rayon.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-[#171412] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-[#8E4A55]"
                >
                  Réinitialiser
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
