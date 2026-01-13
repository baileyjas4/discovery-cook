import { render, screen } from '@testing-library/react';
import App from './App';

test('renders recipe discovery app', () => {
  render(<App />);
  const linkElement = screen.getByText(/Recipe Discovery/i);
  expect(linkElement).toBeInTheDocument();
});
