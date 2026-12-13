import { usePage } from '../lib/page';
import { Btn, Eyebrow } from '../components/ui';
export default function NotFound() {
  const ref = usePage('/404', { title: 'Page not found · Swiss Garniers', description: 'The page you are looking for has moved.' });
  return (
    <div ref={ref}><section className="phero notfound"><div className="wrap"><Eyebrow accent>404</Eyebrow><h1 className="d-xl">This page has moved.</h1><p className="lead" style={{ margin: '30px 0' }}>The page may have a new address on our redesigned website.</p><div className="hero-ctas"><Btn to="/" kind="pri">Go to home</Btn><Btn to="/contact">Contact us</Btn></div></div></section></div>
  );
}
