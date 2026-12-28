import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { normalizePath, pageMeta } from './data';
import '@fontsource-variable/mona-sans/standard.css';
import '@fontsource/caprasimo/400.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource-variable/darker-grotesque';
import '@fontsource/young-serif/400.css';
import '@fontsource-variable/schibsted-grotesk';
import '@fontsource-variable/bricolage-grotesque/standard.css';
import './styles.css';
import './rooms.css';

const pathname = normalizePath(window.location.pathname);
const root = document.getElementById('root')!;
if (root.firstElementChild) {
  hydrateRoot(root, <App pathname={pathname} />);
} else {
  document.title = pageMeta(pathname).title;
  createRoot(root).render(<App pathname={pathname} />);
}
