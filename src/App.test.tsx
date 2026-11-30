import { render, screen } from '@testing-library/react';
import React from 'react';
import { expect, test } from 'vitest';

import App from './App';

test('mostra les tres vistes de la cistella', async () => {
  const { baseElement } = render(<App />);
  expect(baseElement).toBeDefined();
  expect(await screen.findByRole('heading', { name: 'Què falta a casa?' })).toBeInTheDocument();
  expect(screen.getByText('Llista')).toBeInTheDocument();
  expect(screen.getByText('Cerca')).toBeInTheDocument();
  expect(screen.getByText('Historial')).toBeInTheDocument();
});
