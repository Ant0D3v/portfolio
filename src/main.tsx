import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/global.css';

// index.html è la pagina italiana, en/index.html quella inglese.
const lingua = document.documentElement.lang === 'en' ? 'en' : 'it';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App lingua={lingua} />
  </StrictMode>,
);
