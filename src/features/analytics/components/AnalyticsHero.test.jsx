import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AnalyticsHero from './AnalyticsHero';

describe('cabecera de Reportes', () => {
  it('cuando no hay entregas medibles, la raya viene explicada (no un «—» suelto)', () => {
    render(<AnalyticsHero totals={{ shipments: 3, onTimePct: null, avgDeliveryHours: null, incidents: 0 }} />);
    expect(screen.getByText('sin entregas medibles')).toBeInTheDocument();
    expect(screen.getByText('sin entregas en el período')).toBeInTheDocument();
  });
  it('con datos, muestra la cifra y su significado', () => {
    render(<AnalyticsHero totals={{ shipments: 3, onTimePct: 80, avgDeliveryHours: 2, incidents: 0 }} />);
    expect(screen.getByText('de las entregas con hora estimada')).toBeInTheDocument();
    expect(screen.getByText('desde el registro')).toBeInTheDocument();
  });
});
