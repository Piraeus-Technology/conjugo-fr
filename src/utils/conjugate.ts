const pronouns = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];

// ============ REGULAR ENDINGS ============

const regularEndings: Record<string, Record<string, string[]>> = {
  present: {
    er: ['e', 'es', 'e', 'ons', 'ez', 'ent'],
    ir: ['is', 'is', 'it', 'issons', 'issez', 'issent'],
    re: ['s', 's', '', 'ons', 'ez', 'ent'],
  },
  imperfect: {
    er: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
    ir: ['issais', 'issais', 'issait', 'issions', 'issiez', 'issaient'],
    re: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
  },
  passé_simple: {
    er: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
    ir: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
    re: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
  },
  future: {
    er: ['erai', 'eras', 'era', 'erons', 'erez', 'eront'],
    ir: ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'],
    re: ['rai', 'ras', 'ra', 'rons', 'rez', 'ront'],
  },
  conditional: {
    er: ['erais', 'erais', 'erait', 'erions', 'eriez', 'eraient'],
    ir: ['irais', 'irais', 'irait', 'irions', 'iriez', 'iraient'],
    re: ['rais', 'rais', 'rait', 'rions', 'riez', 'raient'],
  },
  subjunctive_present: {
    er: ['e', 'es', 'e', 'ions', 'iez', 'ent'],
    ir: ['isse', 'isses', 'isse', 'issions', 'issiez', 'issent'],
    re: ['e', 'es', 'e', 'ions', 'iez', 'ent'],
  },
  imperative: {
    er: ['—', 'e', '—', 'ons', 'ez', '—'],
    ir: ['—', 'is', '—', 'issons', 'issez', '—'],
    re: ['—', 's', '—', 'ons', 'ez', '—'],
  },
};

// ============ COMPOUND TENSES (with avoir) ============

const avoirForms: Record<string, string[]> = {
  passé_composé: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
  plus_que_parfait: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'],
  futur_antérieur: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'],
  conditionnel_passé: ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'],
};

// être forms for verbs that use être as auxiliary
const êtreForms: Record<string, string[]> = {
  passé_composé: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
  plus_que_parfait: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'],
  futur_antérieur: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'],
  conditionnel_passé: ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'],
};

// ============ IRREGULAR PARTICIPLES ============

const irregularParticiples: Record<string, string> = {
  être: 'été',
  avoir: 'eu',
  faire: 'fait',
  dire: 'dit',
  écrire: 'écrit',
  prendre: 'pris',
  mettre: 'mis',
  ouvrir: 'ouvert',
  offrir: 'offert',
  couvrir: 'couvert',
  souffrir: 'souffert',
  découvrir: 'découvert',
  voir: 'vu',
  devoir: 'dû',
  pouvoir: 'pu',
  savoir: 'su',
  vouloir: 'voulu',
  lire: 'lu',
  boire: 'bu',
  connaître: 'connu',
  paraître: 'paru',
  apparaître: 'apparu',
  disparaître: 'disparu',
  vivre: 'vécu',
  croire: 'cru',
  plaire: 'plu',
  résoudre: 'résolu',
  suivre: 'suivi',
  naître: 'né',
  mourir: 'mort',
  venir: 'venu',
  tenir: 'tenu',
  courir: 'couru',
  conduire: 'conduit',
  produire: 'produit',
  construire: 'construit',
  traduire: 'traduit',
  détruire: 'détruit',
  peindre: 'peint',
  craindre: 'craint',
  joindre: 'joint',
  atteindre: 'atteint',
  recevoir: 'reçu',
  apercevoir: 'aperçu',
  asseoir: 'assis',
  acquérir: 'acquis',
  vaincre: 'vaincu',
  rire: 'ri',
  suffire: 'suffi',
};

function getIrregularParticiple(infinitive: string): string | null {
  if (irregularParticiples[infinitive]) return irregularParticiples[infinitive];
  for (const [base, participle] of Object.entries(irregularParticiples)) {
    if (infinitive.endsWith(base) && infinitive !== base) {
      const prefix = infinitive.slice(0, -base.length);
      return prefix + participle;
    }
  }
  return null;
}

// Verbs that use être as auxiliary in compound tenses
const êtreVerbs = new Set([
  'aller', 'venir', 'arriver', 'partir', 'entrer', 'sortir',
  'monter', 'descendre', 'naître', 'mourir', 'rester', 'tomber',
  'retourner', 'passer', 'devenir', 'revenir', 'rentrer',
]);

function usesÊtre(infinitive: string): boolean {
  if (êtreVerbs.has(infinitive)) return true;
  // Reflexive verbs (se ...) use être — handled via prefix
  for (const v of êtreVerbs) {
    if (infinitive.endsWith(v) && infinitive !== v) return true;
  }
  return false;
}

// ============ TYPE EXPORTS ============

export type SimpleTense = keyof typeof regularEndings;
export type CompoundTense = keyof typeof avoirForms;
export type Tense = SimpleTense | CompoundTense | 'gerund_participle';

export const allTenses: Tense[] = [
  'present',
  'imperfect',
  'passé_simple',
  'future',
  'conditional',
  'subjunctive_present',
  'imperative',
  'passé_composé',
  'plus_que_parfait',
  'futur_antérieur',
  'conditionnel_passé',
  'gerund_participle',
];

export const tenseNames: Record<Tense, string> = {
  present: 'Présent',
  imperfect: 'Imparfait',
  passé_simple: 'Passé Simple',
  future: 'Futur Simple',
  conditional: 'Conditionnel',
  subjunctive_present: 'Subjonctif Présent',
  imperative: 'Impératif',
  passé_composé: 'Passé Composé',
  plus_que_parfait: 'Plus-que-parfait',
  futur_antérieur: 'Futur Antérieur',
  conditionnel_passé: 'Conditionnel Passé',
  gerund_participle: 'Participes',
};

export const imperativeTenses: Tense[] = ['imperative'];

export type VerbLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface IrregularPattern {
  irregularFutureStem?: string; // e.g. "aur" for avoir → j'aurai
  irregularImperfectStem?: string; // for irregular imperfect stems
  irregularSubjunctiveStem?: string;
  spellingChange?: 'ger_ge' | 'cer_ç' | 'yer_i' | 'eler_èl' | 'eter_èt' | 'é_è';
  fullOverrides?: Partial<Record<SimpleTense, string[]>>;
}

export interface VerbData {
  type: 'er' | 'ir' | 're';
  regular: boolean;
  translation: string;
  level?: VerbLevel;
  examples?: string[];
  pattern?: IrregularPattern;
  overrides?: Partial<Record<SimpleTense, string[]>>;
}

export interface ConjugationResult {
  pronoun: string;
  form: string;
  disabled?: boolean;
}

// ============ HELPER FUNCTIONS ============

function getPastParticiple(infinitive: string, type: string): string {
  const irregular = getIrregularParticiple(infinitive);
  if (irregular) return irregular;
  const stem = infinitive.slice(0, -2);
  switch (type) {
    case 'er': return stem + 'é';
    case 'ir': return stem + 'i';
    case 're': return stem + 'u';
    default: return stem + 'é';
  }
}

function getPresentParticiple(infinitive: string, type: string, verb: VerbData): string {
  // Check overrides for irregular present participle stems
  if (infinitive === 'être') return 'étant';
  if (infinitive === 'avoir') return 'ayant';
  if (infinitive === 'savoir') return 'sachant';

  const stem = getImperfectStem(infinitive, type, verb);
  return stem + 'ant';
}

function getImperfectStem(infinitive: string, type: string, verb: VerbData): string {
  if (verb.pattern?.irregularImperfectStem) return verb.pattern.irregularImperfectStem;

  // Imperfect stem = nous form of present minus -ons
  // For regular verbs, this is predictable
  const stem = infinitive.slice(0, -2);

  switch (type) {
    case 'er': return stem;
    case 'ir': return stem + 'iss';
    case 're': return stem;
    default: return stem;
  }
}

// ============ SPELLING CHANGE HELPERS ============

function applySpellingChange(stem: string, ending: string, pattern: IrregularPattern | undefined): string {
  if (!pattern?.spellingChange) return stem + ending;

  const startsWithSoftVowel = /^[eéèêië]/.test(ending);
  const startsWithAO = /^[aoâô]/.test(ending);

  switch (pattern.spellingChange) {
    case 'ger_ge':
      // manger: mange- before a/o (mangeons, not *mangons)
      if (startsWithAO) return stem + 'e' + ending;
      return stem + ending;
    case 'cer_ç':
      // commencer: commenç- before a/o (commençons)
      if (startsWithAO) return stem.slice(0, -1) + 'ç' + ending;
      return stem + ending;
    case 'yer_i':
      // envoyer: envoi- before mute e (envoie, envoies)
      if (ending === 'e' || ending === 'es' || ending === 'ent') {
        return stem.slice(0, -1) + 'i' + ending;
      }
      return stem + ending;
    case 'eler_èl':
      // appeler: appèl- before mute e
      if (ending === 'e' || ending === 'es' || ending === 'ent') {
        const lastE = stem.lastIndexOf('e');
        if (lastE >= 0) {
          return stem.slice(0, lastE) + 'è' + stem.slice(lastE + 1) + ending;
        }
      }
      return stem + ending;
    case 'eter_èt':
      // acheter: achèt- before mute e
      if (ending === 'e' || ending === 'es' || ending === 'ent') {
        const lastE = stem.lastIndexOf('e');
        if (lastE >= 0) {
          return stem.slice(0, lastE) + 'è' + stem.slice(lastE + 1) + ending;
        }
      }
      return stem + ending;
    case 'é_è':
      // préférer: préfèr- before mute e
      if (ending === 'e' || ending === 'es' || ending === 'ent') {
        const lastAccented = stem.lastIndexOf('é');
        if (lastAccented >= 0) {
          return stem.slice(0, lastAccented) + 'è' + stem.slice(lastAccented + 1) + ending;
        }
      }
      return stem + ending;
    default:
      return stem + ending;
  }
}

// ============ CONJUGATION ENGINE ============

function makeResult(pronoun: string, form: string, disabled: boolean): ConjugationResult {
  return { pronoun, form, disabled };
}

function conjugateSimple(
  infinitive: string,
  verb: VerbData,
  tense: SimpleTense,
): ConjugationResult[] {
  const isImperative = imperativeTenses.includes(tense);

  // Check full overrides first
  const overrides = verb.overrides?.[tense] ?? verb.pattern?.fullOverrides?.[tense];
  if (overrides) {
    return pronouns.map((pronoun, i) =>
      makeResult(pronoun, overrides[i], isImperative && (i === 0 || i === 2 || i === 5))
    );
  }

  const stem = infinitive.slice(0, -2);
  const endings = regularEndings[tense]?.[verb.type];
  if (!endings) {
    return pronouns.map((p) => makeResult(p, infinitive, false));
  }

  return pronouns.map((pronoun, i) => {
    const disabled = isImperative && (i === 0 || i === 2 || i === 5);

    // Future/conditional use full infinitive (minus -e for -re verbs) as stem
    if (tense === 'future' || tense === 'conditional') {
      if (verb.pattern?.irregularFutureStem) {
        const futCondEndings = tense === 'future'
          ? ['ai', 'as', 'a', 'ons', 'ez', 'ont']
          : ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
        return makeResult(pronoun, verb.pattern.irregularFutureStem + futCondEndings[i], disabled);
      }
      // Regular: infinitive + endings (for -re, drop the e)
      const futureStem = verb.type === 're' ? infinitive.slice(0, -1) : infinitive;
      const futCondEndings = tense === 'future'
        ? ['ai', 'as', 'a', 'ons', 'ez', 'ont']
        : ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
      return makeResult(pronoun, futureStem + futCondEndings[i], disabled);
    }

    // Imperfect uses special stem
    if (tense === 'imperfect') {
      const impStem = getImperfectStem(infinitive, verb.type, verb);
      const impEndings = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
      return makeResult(pronoun, impStem + impEndings[i], disabled);
    }

    // Apply spelling changes for present, subjunctive, imperative
    if (verb.pattern?.spellingChange && ['present', 'subjunctive_present', 'imperative'].includes(tense)) {
      const form = applySpellingChange(stem, endings[i], verb.pattern);
      return makeResult(pronoun, form, disabled);
    }

    // Elision: je → j' before vowel
    let finalPronoun = pronoun;
    const form = stem + endings[i];
    if (i === 0 && /^[aeéèêiîoôuûyh]/.test(form)) {
      finalPronoun = "j'";
    }

    return makeResult(finalPronoun, form, disabled);
  });
}

// ============ MAIN EXPORT ============

export function conjugate(
  infinitive: string,
  verb: VerbData,
  tense: Tense,
): ConjugationResult[] {
  if (tense === 'gerund_participle') {
    return [
      { pronoun: 'Participe présent', form: getPresentParticiple(infinitive, verb.type, verb) },
      { pronoun: 'Participe passé', form: getPastParticiple(infinitive, verb.type) },
    ];
  }

  if (tense in avoirForms) {
    const participle = getPastParticiple(infinitive, verb.type);
    const auxiliary = usesÊtre(infinitive) ? êtreForms : avoirForms;
    const auxForms = auxiliary[tense as CompoundTense];
    return pronouns.map((pronoun, i) => {
      let p = pronoun;
      if (i === 0 && /^[aeéèêiîoôuûyh]/.test(auxForms[i])) {
        p = "j'";
      }
      return { pronoun: p, form: `${auxForms[i]} ${participle}` };
    });
  }

  return conjugateSimple(infinitive, verb, tense as SimpleTense);
}
