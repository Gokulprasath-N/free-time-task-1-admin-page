import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders procure queues text', () => {
  render(<App />);
  const textElement = screen.getByText(/Procure Queues/i);
  expect(textElement).toBeInTheDocument();
});
