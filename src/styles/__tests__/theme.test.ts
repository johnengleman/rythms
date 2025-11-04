import { Theme } from '../theme';
import { Colors } from '../colors';
import { getTimeOfDay, getSkyGradient } from '@utils/timeBasedSky';

describe('Theme', () => {
  it('exports colors correctly', () => {
    expect(Theme.colors).toBeDefined();
    expect(Theme.colors.ui.cardBackground).toBe('#FFFFFF');
    expect(Theme.colors.ui.textPrimary).toBe('#1f2937');
  });

  it('exports spacing correctly', () => {
    expect(Theme.spacing.cardPadding).toBe(20);
    expect(Theme.spacing.xl).toBe(20);
  });

  it('enforces minimum border radius', () => {
    expect(Theme.borderRadius.sm).toBeGreaterThanOrEqual(12);
    expect(Theme.borderRadius.md).toBeGreaterThanOrEqual(16);
  });

  it('sky gradients have correct structure', () => {
    expect(Colors.sky.morning).toHaveLength(2);
    expect(Colors.sky.evening).toHaveLength(2);
  });

  it('shadows have correct properties', () => {
    expect(Theme.shadows.soft.shadowColor).toBe('#000');
    expect(Theme.shadows.soft.elevation).toBe(4);
  });

  it('typography styles are defined', () => {
    expect(Theme.typography.h1.fontSize).toBe(32);
    expect(Theme.typography.body.fontSize).toBe(16);
  });
});

describe('Time-based Sky', () => {
  it('getTimeOfDay returns valid time period', () => {
    const timeOfDay = getTimeOfDay();
    expect(['dawn', 'morning', 'afternoon', 'evening', 'night']).toContain(
      timeOfDay
    );
  });

  it('getSkyGradient returns array of two colors', () => {
    const gradient = getSkyGradient();
    expect(gradient).toHaveLength(2);
    expect(typeof gradient[0]).toBe('string');
    expect(typeof gradient[1]).toBe('string');
  });

  it('getSkyGradient colors start with #', () => {
    const gradient = getSkyGradient();
    expect(gradient[0]).toMatch(/^#[0-9A-F]{6}$/i);
    expect(gradient[1]).toMatch(/^#[0-9A-F]{6}$/i);
  });
});
