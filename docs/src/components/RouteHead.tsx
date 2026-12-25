import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { headFor } from '../../site-meta';

const MANAGED = 'data-route-head';

/** Keeps the title and head tags correct after in-app navigation. */
export function RouteHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, tags } = headFor(pathname);
    document.title = title;
    document.head.querySelectorAll(`[${MANAGED}]`).forEach((element) => element.remove());
    for (const { tag, key, valueIn, value } of tags) {
      const element = document.createElement(tag);
      element.setAttribute(MANAGED, '');
      for (const [name, attribute] of Object.entries(key)) element.setAttribute(name, attribute);
      if (valueIn === 'text') element.textContent = value;
      else element.setAttribute(valueIn, value);
      document.head.append(element);
    }
  }, [pathname]);

  return null;
}
