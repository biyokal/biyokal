import { useEffect, useState } from 'react';
import { RouteId } from './types';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { getLocalizedData } from './data/translations';
import { CustomCursor } from './components/CustomCursor';
import { CurtainSplash } from './components/CurtainSplash';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { LatestPage } from './pages/LatestPage';
import { ContactPage } from './pages/ContactPage';
import { ApplicationPage } from './pages/ApplicationPage';
import { ZirvePage } from './pages/ZirvePage';
import { JaponyaPage } from './pages/JaponyaPage';
import { EthnoHerbaPage } from './pages/EthnoHerbaPage';

const ROUTE_MAP: Record<string, RouteId> = {
  '': 'home',
  home: 'home',
  projects: 'projects',
  'about-us': 'about',
  about: 'about',
  latest: 'latest',
  contact: 'contact',
  basvuru: 'basvuru',
  zirve: 'zirve',
  japonya: 'japonya',
  ethnoherba: 'ethnoherba',
};

const ROUTE_TO_HASH: Record<RouteId, string> = {
  home: '#/',
  projects: '#/projects',
  about: '#/about-us',
  latest: '#/latest',
  contact: '#/contact',
  basvuru: '#/basvuru',
  zirve: '#/zirve',
  japonya: '#/japonya',
  ethnoherba: '#/ethnoherba',
};

function parseRouteFromLocation(): RouteId {
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '').toLowerCase();
  if (hash && ROUTE_MAP[hash]) {
    return ROUTE_MAP[hash];
  }
  const path = window.location.pathname.replace(/^\/+/, '').replace(/\/$/, '').toLowerCase();
  if (path && ROUTE_MAP[path]) {
    return ROUTE_MAP[path];
  }
  return 'home';
}

function AppShell() {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const [route, setRoute] = useState<RouteId>(() => parseRouteFromLocation());
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = data.routeTitles[route];
  }, [route, data]);

  const navigate = (nextRoute: RouteId) => {
    if (nextRoute === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = ROUTE_TO_HASH[nextRoute];
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    switch (route) {
      case 'projects':
        return <ProjectsPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'latest':
        return <LatestPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'basvuru':
        return <ApplicationPage />;
      case 'zirve':
        return <ZirvePage onNavigate={navigate} />;
      case 'japonya':
        return <JaponyaPage onNavigate={navigate} />;
      case 'ethnoherba':
        return <EthnoHerbaPage onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F2A1D] text-[#EAF0EA] overflow-x-hidden">
      <CurtainSplash />
      <CustomCursor />
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

export default App;
