import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { PageXmlPage } from './PageXmlPage.tsx';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <PageXmlPage />
  </StrictMode>,
);
