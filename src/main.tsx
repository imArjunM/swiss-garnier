import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/space-grotesk/300.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/jetbrains-mono/400.css';
import './styles/global.css';
import App from './App';

if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('rm');
const root = document.getElementById('root')!;
root.innerHTML = ''; // discard prerendered markup; React renders the live page
createRoot(root).render(<StrictMode><App /></StrictMode>);
requestAnimationFrame(() => document.documentElement.classList.remove('js-boot'));
