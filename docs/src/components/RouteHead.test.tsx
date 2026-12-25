import { act, render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RouteHead } from './RouteHead';

const canonical = () => document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
const robots = () => document.head.querySelector('meta[name="robots"]')?.getAttribute('content');

describe('RouteHead', () => {
  it('replaces the head tags on navigation and marks unknown paths noindex', async () => {
    const router = createMemoryRouter([{ path: '*', element: <RouteHead /> }], {
      initialEntries: ['/docs/components/button/'],
    });
    render(<RouterProvider router={router} />);
    expect(document.title).toBe('Button - React Component | Darwin UI');
    expect(canonical()).toBe('https://darwin-ui.mandalsuraj.com/docs/components/button/');

    // In-app links have no trailing slash
    await act(() => router.navigate('/docs/components/card'));
    expect(document.title).toBe('Card - React Component | Darwin UI');
    expect(canonical()).toBe('https://darwin-ui.mandalsuraj.com/docs/components/card/');
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1);

    await act(() => router.navigate('/missing'));
    expect(robots()).toBe('noindex');
    expect(canonical()).toBeUndefined();
  });
});
