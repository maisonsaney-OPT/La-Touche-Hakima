import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories, TrustBar } from './components/Categories';
import { SmartGuide } from './components/SmartGuide';
import { Gallery } from './components/Gallery';
import { Parfumerie } from './components/Products';
import { Couture, Location, Testimonials } from './components/InfoSections';
import { FAQ, FinalCTA, Footer, Newsletter } from './components/FooterSections';
import { ProductCatalog } from './components/ProductCatalog';

const routes = ['/', '/univers', '/collections', '/parfums', '/couture', '/boutique', '/contact'];
const pageTitles: Record<string, string> = {
  '/': 'La Touche Hakima - Boutique, Parfumerie & Couture à Béziers',
  '/univers': 'Univers - La Touche Hakima',
  '/collections': 'Arrivages & Catalogue - La Touche Hakima',
  '/parfums': 'Parfums Dubai & Brumes - La Touche Hakima',
  '/couture': 'Atelier Couture & Retouche - La Touche Hakima',
  '/boutique': 'Boutique à Béziers - La Touche Hakima',
  '/contact': 'Contact - La Touche Hakima',
};

function normalizePath(pathname: string) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  return routes.includes(cleanPath) ? cleanPath : '/';
}

function usePathname() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => setPathname(normalizePath(window.location.pathname));

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const link = target?.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;

      const url = new URL(link.href);
      const targetPath = url.pathname.replace(/\/+$/, '') || '/';
      if (url.origin !== window.location.origin || !routes.includes(targetPath)) return;

      event.preventDefault();
      const nextPath = normalizePath(targetPath);
      if (nextPath !== normalizePath(window.location.pathname)) {
        window.history.pushState({}, '', nextPath);
        setPathname(nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return pathname;
}

function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Categories />
      <SmartGuide />
      <FinalCTA />
    </>
  );
}

function UniversPage() {
  return (
    <>
      <Categories />
      <Gallery />
      <SmartGuide />
    </>
  );
}

function CollectionsPage() {
  return <ProductCatalog />;
}

function ParfumsPage() {
  return (
    <>
      <Parfumerie />
      <ProductCatalog
        initialCategory="Parfums"
        showCategoryTabs={false}
        eyebrow="Parfums en rayon"
        headline="Parfums, brumes et formats à confirmer avec la boutique."
        intro="Un aperçu des senteurs disponibles selon les arrivages. Contactez La Touche Hakima pour vérifier une référence précise."
      />
    </>
  );
}

function CouturePage() {
  return (
    <>
      <Couture />
      <FAQ />
    </>
  );
}

function BoutiquePage() {
  return (
    <>
      <Location />
      <Testimonials />
      <Newsletter />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <FAQ />
      <Newsletter />
      <FinalCTA />
    </>
  );
}

export default function App() {
  const pathname = usePathname();

  useEffect(() => {
    document.title = pageTitles[pathname] ?? pageTitles['/'];
  }, [pathname]);

  const page = {
    '/': <HomePage />,
    '/univers': <UniversPage />,
    '/collections': <CollectionsPage />,
    '/parfums': <ParfumsPage />,
    '/couture': <CouturePage />,
    '/boutique': <BoutiquePage />,
    '/contact': <ContactPage />,
  }[pathname];

  return (
    <div className="font-sans antialiased text-stone-950 bg-[#FBFAF7]">
      <Header forceSolid={pathname !== '/'} />
      <main>
        {page}
      </main>
      <Footer />
    </div>
  );
}
