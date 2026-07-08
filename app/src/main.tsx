import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

// HashRouter is used (instead of BrowserRouter) so this app works when
// published directly to GitHub Pages: GitHub Pages serves static files with
// no server-side rewrite rules, so a BrowserRouter path like "/work" would
// 404 on a hard refresh or direct link. HashRouter keeps all routing after
// the "#", which GitHub Pages always serves correctly.
createRoot(document.getElementById('root')!).render(
  <HashRouter>
    <App />
  </HashRouter>,
)
