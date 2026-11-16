import { render, screen } from '@testing-library/react';
import { createRoutesStub } from 'react-router';
import { describe, expect, it } from 'vitest';
import MainLayout from './main-layout';

describe('MainLayout', () => {
  it('renders the matched page inside the main template', async () => {
    const Stub = createRoutesStub([
      { Component: MainLayout, children: [{ path: '/', Component: () => <h1>Some page</h1> }] },
    ]);
    render(<Stub initialEntries={['/']} />);

    const heading = await screen.findByRole('heading', { level: 1, name: 'Some page' });
    expect(screen.getByRole('main')).toContainElement(heading);
  });
});
