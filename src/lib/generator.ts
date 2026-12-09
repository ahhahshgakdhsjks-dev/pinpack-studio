import type { Niche, Tone } from './types';

// Curated hook patterns, seeded from real Pinterest packs.
// Rule: titles contain NO commas and NO word "Amazon".
// {kw} is the keyword, title-cased by the generator.
//
// Bank size: 12 patterns per niche x 5 niches = 60 patterns.
// Each generation picks `count` distinct patterns, so the same keyword
// can produce many different packs (shuffle / re-roll).
const HOOKS: Record<Niche, string[]> = {
  home: [
    '{kw} You Will Love Coming Home To',
    'Small Space {kw} That Feels Big',
    '{kw} Ideas For A Calmer Home',
    'Easy {kw} You Can Do This Weekend',
    'Cozy {kw} On A Small Budget',
    '{kw} That Makes Home Feel New',
    'Clever {kw} For Small Spaces',
    '{kw} Ideas That Feel Like A Fresh Start',
    'Simple {kw} Every Home Needs',
    '{kw} To Make Your Home Feel Cozy',
    'Smart {kw} That Saves You Time',
    'Beautiful {kw} For Real Life Homes',
  ],
  kitchen: [
    '{kw} That Actually Works',
    'Small Kitchen {kw} With Big Impact',
    'Easy {kw} For Busy Mornings',
    '{kw} Ideas You Will Use Every Day',
    'Smart {kw} For Small Kitchens',
    'Beautiful {kw} Without The Clutter',
    'Clever {kw} To Keep Your Kitchen Tidy',
    '{kw} That Makes Cooking Feel Easy',
    'Simple {kw} For Weeknight Dinners',
    '{kw} Ideas For A Happier Kitchen',
    'Genius {kw} You Wish You Knew Sooner',
    'Cozy {kw} For Slow Weekend Mornings',
  ],
  toddler: [
    '{kw} Your Toddler Will Love',
    'Easy {kw} For Busy Moms',
    'Gentle {kw} For Little Ones',
    '{kw} Ideas That Save Your Morning',
    'Simple {kw} For Toddlers Under 3',
    'Fun {kw} Without The Mess',
    'Calm {kw} For Fussy Days',
    '{kw} That Makes Mom Life Easier',
    'Sweet {kw} For Quiet Afternoons',
    '{kw} Ideas For Rainy Days At Home',
    'Practical {kw} Every Mom Needs',
    'Happy {kw} For Little Hands',
  ],
  fashion: [
    '{kw} You Will Wear On Repeat',
    'Easy {kw} For Every Day',
    'Chic {kw} On A Mom Budget',
    '{kw} Ideas That Feel Effortless',
    'Timeless {kw} For Women Over 30',
    'Soft {kw} For Spring Days',
    'Classic {kw} That Never Goes Out Of Style',
    '{kw} For A Polished Everyday Look',
    'Comfy {kw} That Still Looks Put Together',
    '{kw} Ideas For Busy School Mornings',
    'Elegant {kw} Without The High Price',
    'Fresh {kw} For A New Season',
  ],
  beauty: [
    '{kw} For Glowing Skin',
    'Simple {kw} For Busy Mornings',
    'Gentle {kw} You Can Trust',
    '{kw} Ideas For Natural Beauty',
    'Easy {kw} That Actually Works',
    'Fresh {kw} For Everyday Glow',
    'Soft {kw} For Sensitive Skin',
    '{kw} That Fits Into Five Minutes',
    'Clean {kw} For A Healthy Glow',
    '{kw} Ideas For A Calm Self Care Night',
    'Simple {kw} With Real Results',
    'Radiant {kw} For Every Skin Type',
  ],
};

const DESCRIPTIONS: Record<Niche, string[]> = {
  home: [
    'A calm home starts with small smart choices',
    'Simple ideas that make every room feel loved',
    'Little changes that bring warmth to every corner',
    'Practical ideas for a home that feels like you',
  ],
  kitchen: [
    'Cook smarter with less clutter and more joy',
    'Small changes that make cooking feel easy again',
    'Ideas that save time and keep the kitchen calm',
    'Smart finds for meals that come together fast',
  ],
  toddler: [
    'Gentle practical ideas for real mom life',
    'Made for busy days with little ones',
    'Simple ideas that keep little hands happy',
    'Calm and kind ideas for everyday toddler days',
  ],
  fashion: [
    'Effortless style that fits real life',
    'Look polished without trying too hard',
    'Comfort and style in one easy outfit',
    'Smart picks that work for every busy day',
  ],
  beauty: [
    'Simple care for healthy glowing skin',
    'Beauty that fits into a busy morning',
    'Gentle care that leaves skin soft and fresh',
    'Easy routines for a natural everyday glow',
  ],
};

const NICHE_TAGS: Record<Niche, string[]> = {
  home: ['#homeideas', '#homedecor', '#cozyhome', '#homefinds', '#smallspace', '#homestyle'],
  kitchen: ['#kitchenideas', '#kitchenfinds', '#homeorganization', '#cooking', '#mealprep', '#kitchendecor'],
  toddler: ['#toddlerlife', '#momlife', '#toddlerideas', '#momfinds', '#toddleractivities', '#busymom'],
  fashion: ['#fashionfinds', '#ootd', '#momstyle', '#affordablefashion', '#everydayoutfit', '#capsulewardrobe'],
  beauty: ['#beautyfinds', '#skincare', '#glowup', '#selfcare', '#cleanskincare', '#morningroutine'],
};

const BOARD_DESCRIPTIONS: Record<Niche, string[]> = {
  home: [
    'The best {kw} ideas for real life saved in one place',
    'Calm and clever {kw} ideas to love your home again',
  ],
  kitchen: [
    'The best {kw} ideas for real life saved in one place',
    'Smart and simple {kw} ideas for a kitchen that works hard for you',
  ],
  toddler: [
    'The best {kw} ideas for real life saved in one place',
    'Gentle {kw} ideas for busy moms and happy little ones',
  ],
  fashion: [
    'The best {kw} ideas for real life saved in one place',
    'Easy {kw} ideas for style that fits real mom life',
  ],
  beauty: [
    'The best {kw} ideas for real life saved in one place',
    'Simple {kw} ideas for skin that glows every day',
  ],
};

/** Total number of hook patterns in the bank (12 per niche x 5 niches). */
export const HOOK_COUNT = Object.values(HOOKS).reduce((n, list) => n + list.length, 0);

/** Total description variants (4 per niche x 5 niches). */
export const DESCRIPTION_COUNT = Object.values(DESCRIPTIONS).reduce((n, list) => n + list.length, 0);

export function titleCase(s: string): string {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Enforce Hana's rules: no commas, no word "Amazon" (case-insensitive). */
export function cleanText(s: string): string {
  return s.replace(/,/g, ' ').replace(/\bamazon\b/gi, 'find').replace(/\s+/g, ' ').trim();
}

/** Small string hash so a pack is reproducible from its keyword + roll. */
function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic PRNG (mulberry32) so a shuffle can be replayed. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(arr: T[], rand: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function boardNameFor(keyword: string, niche: Niche): string {
  const base: Record<Niche, string> = {
    home: 'Home Finds I Love',
    kitchen: 'Kitchen Ideas That Work',
    toddler: 'Toddler Ideas For Busy Moms',
    fashion: 'Fashion Finds For Real Life',
    beauty: 'Beauty Finds For Glowing Skin',
  };
  return `${titleCase(keyword)} | ${base[niche]}`;
}

export interface GeneratedPin {
  id: string;
  slot: number;
  title: string;
  description: string;
  hashtags: string[];
  imageChecklist: string[];
}

export function generatePack(
  keywordRaw: string,
  niche: Niche,
  tone: Tone,
  count = 5,
  roll = 0,
) {
  const keyword = cleanText(keywordRaw.trim()) || 'home ideas';
  const kw = titleCase(keyword);
  const rand = mulberry32(hashString(keyword + '|' + niche + '|' + roll));
  const hooks = shuffled(HOOKS[niche], rand);
  const descriptions = shuffled(DESCRIPTIONS[niche], rand);
  const tags = shuffled(NICHE_TAGS[niche], rand);
  const boardDescs = shuffled(BOARD_DESCRIPTIONS[niche], rand);
  const toneWord: Record<Tone, string> = { warm: 'cozy', minimal: 'simple', playful: 'fun' };
  const pins: GeneratedPin[] = hooks.slice(0, count).map((h, i) => {
    const title = cleanText(h.replace('{kw}', kw));
    const desc = cleanText(
      `${descriptions[i % descriptions.length]} for ${keyword} with a ${toneWord[tone]} touch`,
    );
    return {
      id: `pin-${i + 1}`,
      slot: i + 1,
      title,
      description: desc,
      hashtags: [...tags.slice(0, 4), '#ad', '#affiliate'],
      imageChecklist: [
        `Image ${i + 1}.png — 736px version`,
        'Convert to PNG and compress to max 100 KB',
        'Check no Amazon word or badge is visible in the image',
      ],
    };
  });
  return {
    keyword,
    niche,
    tone,
    boardName: boardNameFor(keyword, niche),
    boardDescription: cleanText(boardDescs[0].replace('{kw}', keyword)),
    pins,
  };
}

/**
 * Pick a fresh hook pattern for one pin, avoiding titles already in use.
 * Returns null only if every pattern in the niche is already used.
 */
export function replacementHook(
  niche: Niche,
  keyword: string,
  usedTitles: string[],
  roll = 0,
): { title: string; description: string; hashtags: string[] } | null {
  const kw = titleCase(cleanText(keyword));
  const rand = mulberry32(hashString(keyword + '|regen|' + roll + '|' + usedTitles.length));
  const unused = shuffled(HOOKS[niche], rand).filter(
    (h) => !usedTitles.includes(cleanText(h.replace('{kw}', kw))),
  );
  if (unused.length === 0) return null;
  const pattern = unused[0];
  const descPool = shuffled(DESCRIPTIONS[niche], rand);
  const tagPool = shuffled(NICHE_TAGS[niche], rand);
  return {
    title: cleanText(pattern.replace('{kw}', kw)),
    description: cleanText(`${descPool[0]} for ${keyword}`),
    hashtags: [...tagPool.slice(0, 4), '#ad', '#affiliate'],
  };
}
