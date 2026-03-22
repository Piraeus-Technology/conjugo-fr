import { conjugate, VerbData, Tense } from '../utils/conjugate';

function forms(infinitive: string, verb: VerbData, tense: Tense): string[] {
  return conjugate(infinitive, verb, tense).map(r => r.form);
}

// ============ REGULAR VERBS ============

describe('Regular -er verb: parler', () => {
  const verb: VerbData = { type: 'er', regular: true, translation: 'to speak' };

  test('present', () => {
    expect(forms('parler', verb, 'present')).toEqual([
      'parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent',
    ]);
  });

  test('imperfect', () => {
    expect(forms('parler', verb, 'imperfect')).toEqual([
      'parlais', 'parlais', 'parlait', 'parlions', 'parliez', 'parlaient',
    ]);
  });

  test('future', () => {
    expect(forms('parler', verb, 'future')).toEqual([
      'parlerai', 'parleras', 'parlera', 'parlerons', 'parlerez', 'parleront',
    ]);
  });

  test('conditional', () => {
    expect(forms('parler', verb, 'conditional')).toEqual([
      'parlerais', 'parlerais', 'parlerait', 'parlerions', 'parleriez', 'parleraient',
    ]);
  });
});

describe('Regular -ir verb: finir', () => {
  const verb: VerbData = { type: 'ir', regular: true, translation: 'to finish' };

  test('present', () => {
    expect(forms('finir', verb, 'present')).toEqual([
      'finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent',
    ]);
  });

  test('imperfect', () => {
    expect(forms('finir', verb, 'imperfect')).toEqual([
      'finissais', 'finissais', 'finissait', 'finissions', 'finissiez', 'finissaient',
    ]);
  });
});

describe('Regular -re verb: vendre', () => {
  const verb: VerbData = { type: 're', regular: true, translation: 'to sell' };

  test('present', () => {
    expect(forms('vendre', verb, 'present')).toEqual([
      'vends', 'vends', 'vend', 'vendons', 'vendez', 'vendent',
    ]);
  });

  test('future', () => {
    expect(forms('vendre', verb, 'future')).toEqual([
      'vendrai', 'vendras', 'vendra', 'vendrons', 'vendrez', 'vendront',
    ]);
  });
});

// ============ IRREGULAR VERBS ============

describe('être (to be)', () => {
  const verb: VerbData = {
    type: 're', regular: false, translation: 'to be',
    pattern: { irregularFutureStem: 'ser', irregularImperfectStem: 'ét' },
    overrides: {
      present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
      passé_simple: ['fus', 'fus', 'fut', 'fûmes', 'fûtes', 'furent'],
      subjunctive_present: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
      imperative: ['—', 'sois', '—', 'soyons', 'soyez', '—'],
    },
  };

  test('present', () => {
    expect(forms('être', verb, 'present')).toEqual([
      'suis', 'es', 'est', 'sommes', 'êtes', 'sont',
    ]);
  });

  test('imperfect', () => {
    expect(forms('être', verb, 'imperfect')).toEqual([
      'étais', 'étais', 'était', 'étions', 'étiez', 'étaient',
    ]);
  });

  test('future', () => {
    expect(forms('être', verb, 'future')).toEqual([
      'serai', 'seras', 'sera', 'serons', 'serez', 'seront',
    ]);
  });
});

describe('avoir (to have)', () => {
  const verb: VerbData = {
    type: 'ir', regular: false, translation: 'to have',
    pattern: { irregularFutureStem: 'aur' },
    overrides: {
      present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
      passé_simple: ['eus', 'eus', 'eut', 'eûmes', 'eûtes', 'eurent'],
      subjunctive_present: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
      imperative: ['—', 'aie', '—', 'ayons', 'ayez', '—'],
    },
  };

  test('present', () => {
    expect(forms('avoir', verb, 'present')).toEqual([
      'ai', 'as', 'a', 'avons', 'avez', 'ont',
    ]);
  });

  test('future', () => {
    expect(forms('avoir', verb, 'future')).toEqual([
      'aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront',
    ]);
  });
});

// ============ COMPOUND TENSES ============

describe('Compound tenses: parler', () => {
  const verb: VerbData = { type: 'er', regular: true, translation: 'to speak' };

  test('passé composé', () => {
    const result = forms('parler', verb, 'passé_composé');
    expect(result).toEqual([
      'ai parlé', 'as parlé', 'a parlé', 'avons parlé', 'avez parlé', 'ont parlé',
    ]);
  });
});

describe('Compound tenses with être: aller', () => {
  const verb: VerbData = {
    type: 'er', regular: false, translation: 'to go',
    pattern: { irregularFutureStem: 'ir' },
    overrides: {
      present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
      subjunctive_present: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
      imperative: ['—', 'va', '—', 'allons', 'allez', '—'],
    },
  };

  test('passé composé uses être', () => {
    const result = forms('aller', verb, 'passé_composé');
    expect(result).toEqual([
      'suis allé', 'es allé', 'est allé', 'sommes allé', 'êtes allé', 'sont allé',
    ]);
  });
});

// ============ GERUND & PARTICIPLE ============

describe('Gerund & Participle', () => {
  test('regular -er', () => {
    const verb: VerbData = { type: 'er', regular: true, translation: 'to speak' };
    const result = conjugate('parler', verb, 'gerund_participle');
    expect(result[0].form).toBe('parlant');
    expect(result[1].form).toBe('parlé');
  });

  test('regular -ir', () => {
    const verb: VerbData = { type: 'ir', regular: true, translation: 'to finish' };
    const result = conjugate('finir', verb, 'gerund_participle');
    expect(result[0].form).toBe('finissant');
    expect(result[1].form).toBe('fini');
  });

  test('irregular: faire', () => {
    const verb: VerbData = { type: 're', regular: false, translation: 'to do' };
    const result = conjugate('faire', verb, 'gerund_participle');
    expect(result[1].form).toBe('fait');
  });

  test('être', () => {
    const verb: VerbData = { type: 're', regular: false, translation: 'to be' };
    const result = conjugate('être', verb, 'gerund_participle');
    expect(result[0].form).toBe('étant');
    expect(result[1].form).toBe('été');
  });
});

// ============ VERB DATA VALIDATION ============

describe('verbs.json validation', () => {
  const verbsData = require('../data/verbs.json');

  test('has at least 2000 verbs', () => {
    expect(Object.keys(verbsData).length).toBeGreaterThanOrEqual(2000);
  });

  test('all verbs have required fields', () => {
    for (const [verb, data] of Object.entries(verbsData) as [string, any][]) {
      expect(['er', 'ir', 're']).toContain(data.type);
      expect(typeof data.regular).toBe('boolean');
      expect(data.translation).toBeDefined();
    }
  });

  test('all verbs have valid CEFR level', () => {
    const validLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    for (const [verb, data] of Object.entries(verbsData) as [string, any][]) {
      if (data.level) {
        expect(validLevels).toContain(data.level);
      }
    }
  });

  test('key irregular verbs exist', () => {
    const required = ['être', 'avoir', 'aller', 'faire', 'pouvoir', 'vouloir', 'devoir', 'savoir'];
    for (const verb of required) {
      expect(verbsData[verb]).toBeDefined();
      expect(verbsData[verb].regular).toBe(false);
    }
  });
});
