import { VerbData } from '../utils/conjugate';
import verbs from '../data/verbs.json';

const verbEntries = Object.entries(verbs as Record<string, VerbData>);

describe('French verb database validation', () => {
  test('has at least 2000 verbs', () => {
    expect(verbEntries.length).toBeGreaterThanOrEqual(2000);
  });

  test('all verbs have required fields', () => {
    for (const [infinitive, data] of verbEntries) {
      expect(['er', 'ir', 're']).toContain(data.type);
      expect(typeof data.regular).toBe('boolean');
      expect(typeof data.translation).toBe('string');
      expect(data.translation.length).toBeGreaterThan(0);
    }
  });

  test('all verbs have valid CEFR level', () => {
    const validLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    for (const [infinitive, data] of verbEntries) {
      if (data.level) {
        expect(validLevels).toContain(data.level);
      }
    }
  });

  test('key irregular verbs exist with overrides', () => {
    const required = ['être', 'avoir', 'aller', 'faire', 'pouvoir', 'vouloir', 'devoir', 'savoir'];
    for (const verb of required) {
      expect(verbs as Record<string, VerbData>).toHaveProperty(verb);
      const data = (verbs as Record<string, VerbData>)[verb];
      expect(data.regular).toBe(false);
      expect(data.overrides || data.pattern).toBeDefined();
    }
  });

  test('irregular verbs have pattern or overrides', () => {
    for (const [infinitive, data] of verbEntries) {
      if (!data.regular) {
        const hasPatternOrOverrides = data.pattern || data.overrides;
        expect(hasPatternOrOverrides).toBeTruthy();
      }
    }
  });
});
