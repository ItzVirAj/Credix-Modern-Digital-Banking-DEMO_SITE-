import { createRoot } from 'react-dom/client';
import App from './App';
import { initSmoothScroll } from './lib/smoothScroll';
import { ScrollTrigger } from './lib/gsap';
import 'lenis/dist/lenis.css';
import './index.css';

initSmoothScroll();

createRoot(document.getElementById('root')!).render(<App />);

// Web fonts change line heights, which moves every trigger start/end.
if (document.fonts?.ready) {
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
