import { motion } from 'motion/react';
import { BadgeCheck, ExternalLink, Heart, MapPin, Phone, Scissors, Sparkles, Star } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Fallbacks, Images } from '../lib/image-helper';

export function Couture() {
  const services = [
    { name: 'Retouches simples', detail: 'Longueur, aisance, ajustement' },
    { name: 'Ajustements tenue', detail: 'Pour un tombé plus net' },
    { name: 'Conseil matière', detail: 'Coupe, couleur, entretien' },
    { name: 'Création sur demande', detail: 'À voir directement en boutique' },
  ];

  return (
    <section id="couture" className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="grid grid-cols-[0.72fr_1fr] gap-4"
        >
          <div className="overflow-hidden rounded-md">
            <ImageWithFallback
              src={Images.fabricColorsDetail}
              fallbackSrc={Fallbacks.fabric}
              alt="Détail des tissus disponibles"
              className="h-full min-h-[440px] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-md">
            <ImageWithFallback
              src={Images.sewingMachineAtelier}
              fallbackSrc={Fallbacks.couture}
              alt="Machine à coudre de l'atelier"
              className="h-full min-h-[520px] w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">
            <Scissors size={16} />
            Atelier couture
          </span>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-6xl">
            Une pièce se remarque encore plus quand elle tombe juste.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
            L'atelier accompagne les achats et les pièces déjà dans votre dressing : ajustements, retouches, conseils de coupe et demandes personnalisées.
          </p>

          <div className="mt-9 divide-y divide-stone-200 border-y border-stone-200">
            {services.map((service) => (
              <div key={service.name} className="grid gap-2 py-4 sm:grid-cols-[0.8fr_1fr] sm:items-center">
                <span className="font-serif text-2xl font-semibold text-[#171412]">{service.name}</span>
                <span className="text-sm leading-relaxed text-stone-600">{service.detail}</span>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:0603629885"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#171412] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#8E4A55]"
            >
              <Phone size={16} />
              Demander une retouche
            </a>
            <a
              href="/boutique"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#171412] transition-colors hover:border-[#8E4A55] hover:text-[#8E4A55]"
            >
              Venir en boutique
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section id="boutique" className="bg-[#FBFAF7] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">Boutique à Béziers</span>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-6xl">
            Passez voir les matières, les tailles et les parfums sur place.
          </h2>

          <div className="mt-8 space-y-5 text-stone-700">
            <p className="flex items-start gap-4 text-lg">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#8E4A55]" />
              <span>
                <strong className="font-semibold text-[#171412]">La Touche Hakima</strong>
                <br />
                12 Rue Massenet
                <br />
                34500 Béziers
              </span>
            </p>
            <p className="flex items-center gap-4 text-lg">
              <Phone className="h-5 w-5 shrink-0 text-[#8E4A55]" />
              <a href="tel:0603629885" className="font-semibold text-[#171412] hover:text-[#8E4A55]">
                06 03 62 98 85
              </a>
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://maps.google.com/?q=12+Rue+Massenet,+34500+Béziers"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#171412] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#8E4A55]"
            >
              <MapPin size={16} />
              Itinéraire
            </a>
            <a
              href="tel:0603629885"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-stone-300 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#171412] transition-colors hover:border-[#8E4A55] hover:text-[#8E4A55]"
            >
              <Phone size={16} />
              Appeler
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="grid grid-cols-[1fr_0.72fr] gap-4"
        >
          <a
            href="https://maps.google.com/?q=12+Rue+Massenet,+34500+Béziers"
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden rounded-md"
          >
            <ImageWithFallback
              src={Images.googleBusinessInfo}
              fallbackSrc={Fallbacks.boutique}
              alt="Informations Google de La Touche Hakima"
              className="h-full min-h-[540px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-4 left-4 right-4 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#171412]">
              Ouvrir Google Maps <ExternalLink size={14} />
            </span>
          </a>
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-md">
              <ImageWithFallback
                src={Images.boutiqueOpeningPoster}
                fallbackSrc={Fallbacks.boutique}
                alt="Affiche de réouverture La Touche Hakima"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-md">
              <ImageWithFallback
                src={Images.boutiqueClothingRack}
                fallbackSrc={Fallbacks.boutique}
                alt="Rayon de vêtements de la boutique"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const highlights = [
  {
    icon: Heart,
    title: 'Accueil & conseils',
    text: "Une expérience de boutique où l'on peut demander une taille, une matière ou une idée de composition.",
  },
  {
    icon: Sparkles,
    title: 'Arrivages vivants',
    text: 'Mode modeste, parfums, brumes et accessoires évoluent selon les nouveautés partagées sur les réseaux.',
  },
  {
    icon: BadgeCheck,
    title: 'Service utile',
    text: 'La couture et les retouches ajoutent une vraie valeur quand une pièce demande un ajustement précis.',
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8E4A55]">Pourquoi venir</span>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-wide text-[#171412] md:text-6xl">
              Les détails qui rendent la visite plus simple.
            </h2>
          </div>
          <div className="flex items-center gap-2 text-[#E5B95F]" aria-label="Note Google 4,9 sur 5">
            {[...Array(5)].map((_, index) => (
              <Star key={index} className="h-5 w-5 fill-current" />
            ))}
            <span className="ml-2 text-sm font-bold uppercase tracking-[0.18em] text-stone-700">4,9 Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="rounded-md border border-stone-200 bg-[#FBFAF7] p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4E9D0] text-[#8E4A55]">
                <item.icon size={21} />
              </span>
              <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight text-[#171412]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
