import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Expertise = lazy(() => import('./pages/Expertise'));
const Pharmaceuticals = lazy(() => import('./pages/Pharmaceuticals'));
const Nutraceuticals = lazy(() => import('./pages/Nutraceuticals'));
const RnD = lazy(() => import('./pages/RnD'));
const Manufacturing = lazy(() => import('./pages/Manufacturing'));
const Plant = lazy(() => import('./pages/Plant'));
const Quality = lazy(() => import('./pages/Quality'));
const Global = lazy(() => import('./pages/Global'));
const CSR = lazy(() => import('./pages/CSR'));
const Resources = lazy(() => import('./pages/Resources'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Permanent mappings from the current website's URLs (also configured as 301s in vercel.json / _redirects). */
const LEGACY: Record<string, string> = {
  'about-us': '/about', 'our-expertise': '/expertise', 'r-and-d': '/research-development', 'manufacturing-plants': '/manufacturing',
  accreditations: '/quality', international: '/global-presence', nutraceuticals: '/nutraceuticals', pharmaceuticals: '/pharmaceuticals', 'contact-us': '/contact',
};
function Legacy() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/index\.php\//, '').replace(/\/$/, '');
  return <Navigate to={LEGACY[slug] ?? '/'} replace />;
}

function ReducedMotionFlag() {
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => document.documentElement.classList.toggle('rm', mq.matches);
    set(); mq.addEventListener('change', set); return () => mq.removeEventListener('change', set);
  }, []);
  return null;
}

export default function App() {
  const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter;
  return (
    <Router>
      <ReducedMotionFlag />
      <Layout>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/expertise" element={<Expertise />} />
            <Route path="/pharmaceuticals" element={<Pharmaceuticals />} />
            <Route path="/nutraceuticals" element={<Nutraceuticals />} />
            <Route path="/research-development" element={<RnD />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/manufacturing/:id" element={<Plant />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/global-presence" element={<Global />} />
            <Route path="/csr-esg" element={<CSR />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/index.php/*" element={<Legacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}
