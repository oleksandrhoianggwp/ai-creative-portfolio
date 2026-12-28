import { renderToString } from 'react-dom/server';
import { App } from './App';
export { routes, pageMeta, siteUrl } from './data';
export function render(pathname: string) {
  return renderToString(<App pathname={pathname} />);
}
