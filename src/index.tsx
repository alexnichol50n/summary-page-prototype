import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Import the Inter font from Google Fonts
const link = document.createElement('link');
link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap';
link.rel = 'stylesheet';
document.head.appendChild(link);

// Add Brandon Grotesque font face (this would typically be loaded from a CDN or local file)
const brandonFontFace = `
  @font-face {
    font-family: 'Brandon Grotesque';
    src: url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-400-normal.woff2') format('woff2'),
         url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-400-normal.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Brandon Grotesque';
    src: url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-500-normal.woff2') format('woff2'),
         url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-500-normal.woff') format('woff');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Brandon Grotesque';
    src: url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-700-normal.woff2') format('woff2'),
         url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-700-normal.woff') format('woff');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Brandon Grotesque';
    src: url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-900-normal.woff2') format('woff2'),
         url('https://cdn.jsdelivr.net/npm/@fontsource/brandon-grotesque@4.5.0/files/brandon-grotesque-latin-900-normal.woff') format('woff');
    font-weight: 900;
    font-style: normal;
    font-display: swap;
  }
`;

const style = document.createElement('style');
style.textContent = brandonFontFace;
document.head.appendChild(style);

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
