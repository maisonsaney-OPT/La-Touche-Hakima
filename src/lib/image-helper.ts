export const Images = {
  logoInstagram: new URL('../../latouche_hakima_website_assets/logo-instagram-reference.jpg', import.meta.url).href,
  logoTiktok: new URL('../../latouche_hakima_website_assets/logo-tiktok-reference.jpg', import.meta.url).href,
  heroPerfumeShelves: new URL('../../latouche_hakima_website_assets/hero-perfume-shelves.jpg', import.meta.url).href,
  boutiqueOpeningPoster: new URL('../../latouche_hakima_website_assets/boutique-opening-poster.jpg', import.meta.url).href,
  boutiqueClothingRack: new URL('../../latouche_hakima_website_assets/boutique-clothing-rack.jpg', import.meta.url).href,
  collectionPoster: new URL('../../latouche_hakima_website_assets/collection-poster.jpg', import.meta.url).href,
  googleBusinessInfo: new URL('../../latouche_hakima_website_assets/google-business-info-reference.jpg', import.meta.url).href,
  greenAbayaLifestyle: new URL('../../latouche_hakima_website_assets/green-abaya-lifestyle.jpg', import.meta.url).href,
  abayaBlackFront: new URL('../../latouche_hakima_website_assets/abaya-black-front.jpg', import.meta.url).href,
  abayaBlackLook: new URL('../../latouche_hakima_website_assets/abaya-black-look.jpg', import.meta.url).href,
  abayaBlackDetail: new URL('../../latouche_hakima_website_assets/abaya-black-detail.jpg', import.meta.url).href,
  abayaBeigeFront: new URL('../../latouche_hakima_website_assets/abaya-beige-front.jpg', import.meta.url).href,
  abayaBeigeLook: new URL('../../latouche_hakima_website_assets/abaya-beige-look.jpg', import.meta.url).href,
  abayaBeigeDetail: new URL('../../latouche_hakima_website_assets/abaya-beige-detail.jpg', import.meta.url).href,
  abayaYellowLook: new URL('../../latouche_hakima_website_assets/abaya-yellow-look.jpg', import.meta.url).href,
  abayaYellowDetail: new URL('../../latouche_hakima_website_assets/abaya-yellow-detail.jpg', import.meta.url).href,
  abayaFabricRack: new URL('../../latouche_hakima_website_assets/abaya-fabric-rack.jpg', import.meta.url).href,
  fabricColorsRack: new URL('../../latouche_hakima_website_assets/fabric-colors-rack.jpg', import.meta.url).href,
  fabricColorsDetail: new URL('../../latouche_hakima_website_assets/fabric-colors-detail.jpg', import.meta.url).href,
  perfumeShelvesVertical: new URL('../../latouche_hakima_website_assets/perfume-shelves-vertical.jpg', import.meta.url).href,
  perfumeBlackBottle: new URL('../../latouche_hakima_website_assets/perfume-black-bottle.jpg', import.meta.url).href,
  perfumeKensBottles: new URL('../../latouche_hakima_website_assets/perfume-kens-bottles.jpg', import.meta.url).href,
  perfumeSpraysDisplay: new URL('../../latouche_hakima_website_assets/perfume-sprays-display.jpg', import.meta.url).href,
  bodyMistProducts: new URL('../../latouche_hakima_website_assets/body-mist-products.jpg', import.meta.url).href,
  sewingMachineAtelier: new URL('../../latouche_hakima_website_assets/sewing-machine-atelier.jpg', import.meta.url).href,
};

export function getImageUrl(localName: keyof typeof Images) {
  return Images[localName];
}

// Fallback Unsplash Images corresponding to the given local images:
export const Fallbacks = {
  hero: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop", // Perfume/boutique elegant background
  abaya1: "https://images.unsplash.com/photo-1610427329402-b23afc50059f?q=80&w=800&auto=format&fit=crop", // Elegant modest fashion
  abaya2: "https://images.unsplash.com/photo-1551483861-1ffb54cc3c38?q=80&w=800&auto=format&fit=crop",
  abaya3: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?q=80&w=800&auto=format&fit=crop",
  perfume1: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
  perfume2: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop",
  perfume3: "https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=800&auto=format&fit=crop",
  boutique: "https://images.unsplash.com/photo-1603574670812-d24560880212?q=80&w=1200&auto=format&fit=crop",
  couture: "https://images.unsplash.com/photo-1612423284934-2850a4eaea40?q=80&w=800&auto=format&fit=crop", // Sewing machine
  fabric: "https://images.unsplash.com/photo-1598282928502-bda506c9aed5?q=80&w=800&auto=format&fit=crop",
  gallery1: "https://images.unsplash.com/photo-1620807758376-7ba8b2fc82cd?q=80&w=600&auto=format&fit=crop",
  gallery2: "https://images.unsplash.com/photo-1611080922883-8aee1c40beee?q=80&w=600&auto=format&fit=crop",
  gallery3: "https://images.unsplash.com/photo-1565152203114-1b3a58d68dbd?q=80&w=600&auto=format&fit=crop",
  gallery4: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=600&auto=format&fit=crop"
};
