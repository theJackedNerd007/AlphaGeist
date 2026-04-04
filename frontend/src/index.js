import React    from 'react';
import ReactDOM from 'react-dom/client';
import App      from './App';

// Global base styles (injected once here, avoids needing a separate CSS file)
const globalStyles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #080808;
    color: #c8c8c8;
    font-family: "Space Grotesk", sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track  { background: transparent; }
  ::-webkit-scrollbar-thumb  { background: #2a2a2a; border-radius: 2px; }

  /* Badge utility classes (used by getBadgeClass) */
  .badge {
    border-radius: 3px;
    padding: 2px 8px;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: "IBM Plex Mono", monospace;
    display: inline-block;
  }
  .badge-green { background: #00e5a022; color: #00e5a0; border: 1px solid #00e5a033; }
  .badge-red   { background: #ff4d6d22; color: #ff4d6d; border: 1px solid #ff4d6d33; }
  .badge-amber { background: #f5a62322; color: #f5a623; border: 1px solid #f5a62333; }
  .badge-blue  { background: #4d9fff22; color: #4d9fff; border: 1px solid #4d9fff33; }
  .badge-muted { background: #22222290; color: #555;    border: 1px solid #2a2a2a;   }

  /* Live dot pulse */
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }

  /* Loader bar */
  @keyframes loader {
    0%   { width: 0%;  margin-left: 0; }
    50%  { width: 80%; margin-left: 10%; }
    100% { width: 0%;  margin-left: 100%; }
  }

  /* Responsive: hide sidebar on small screens */
  @media (max-width: 860px) {
    aside { display: none !important; }
    .results-grid { grid-template-columns: 1fr !important; }
  }
`;

// Inject global styles
const styleEl = document.createElement('style');
styleEl.textContent = globalStyles;
document.head.appendChild(styleEl);

// Mount app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
