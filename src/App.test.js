import { render, screen } from '@testing-library/react';
import App from './App';

test('renders workflow builder title', () => {
  render(<App />);
  const titleElement = screen.getByText(/workflow builder/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders start node', () => {
  render(<App />);
  const startNode = screen.getByText(/start/i);
  expect(startNode).toBeInTheDocument();
});