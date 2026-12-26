import { beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ComponentShowcaseSection } from './ComponentShowcaseSection';

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <span {...props}>{children}</span>,
  },
  useInView: () => true,
  AnimatePresence: ({ children }: React.PropsWithChildren) => children,
}));

describe('ComponentShowcaseSection', () => {
  beforeEach(() => {
    render(<ComponentShowcaseSection />, { wrapper: MemoryRouter });
  });

  it('renders the section title', () => {
    expect(screen.getByText('Beautiful Components')).toBeInTheDocument();
  });

  it('describes the number of components shown in All', () => {
    const cards = screen.getAllByRole('link').filter(link => link.getAttribute('href')?.startsWith('/docs/components/'));
    expect(screen.getByText(/production-ready components/)).toHaveTextContent(
      `${cards.length} production-ready components`
    );
  });

  it('renders category filter tabs', () => {
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Form Controls')).toBeInTheDocument();
    expect(screen.getByText('Data Display')).toBeInTheDocument();
    expect(screen.getByText('Feedback')).toBeInTheDocument();
    expect(screen.getByText('Navigation')).toBeInTheDocument();
    expect(screen.getByText('Charts')).toBeInTheDocument();
    expect(screen.getByText('Layout')).toBeInTheDocument();
    expect(screen.getByText('Rich Content')).toBeInTheDocument();
  });

  it('renders button component card', () => {
    expect(screen.getByRole('link', { name: 'Button' })).toHaveAttribute('href', '/docs/components/button');
  });

  it('renders input component card', () => {
    expect(screen.getByRole('link', { name: 'Input' })).toHaveAttribute('href', '/docs/components/input');
  });

  it('renders badge component card', () => {
    expect(screen.getByRole('link', { name: 'Badge' })).toHaveAttribute('href', '/docs/components/badge');
  });

  it('filters components when category is selected', () => {
    // Click on Charts category
    const chartsButton = screen.getByText('Charts');
    fireEvent.click(chartsButton);

    // Should show chart components
    expect(screen.getByText('AreaChart')).toBeInTheDocument();
    expect(screen.getByText('BarChart')).toBeInTheDocument();
    expect(screen.getByText('LineChart')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Button' })).not.toBeInTheDocument();
  });

  it('shows all components when "All" is selected', () => {
    // Click on Form Controls first
    const formControlsButton = screen.getByText('Form Controls');
    fireEvent.click(formControlsButton);
    expect(screen.queryByRole('link', { name: 'Badge' })).not.toBeInTheDocument();

    // Then click on All
    const allButton = screen.getByText('All');
    fireEvent.click(allButton);

    // Should show components from multiple categories
    expect(screen.getByText('Button')).toBeInTheDocument();
    expect(screen.getByText('Badge')).toBeInTheDocument();
    expect(screen.getByText('Alert')).toBeInTheDocument();
  });

  it('renders link to documentation', () => {
    const link = screen.getByText(/Explore all components in documentation/);
    expect(link).toBeInTheDocument();
    expect(link.closest('a')).toHaveAttribute('href', '/docs');
  });
});
