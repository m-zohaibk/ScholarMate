/**
 * Cleans generated text so it reads the way a student would write it.
 *
 * The generation prompts already ask for natural wording, but models slip
 * back into habits: dash punctuation everywhere and stock filler openers.
 * This scrub is the guarantee, applied to every generated output before it
 * is shown or saved. It only touches punctuation patterns and a short list
 * of filler phrases, never facts, numbers, dates or times.
 */

const FILLER_OPENERS =
  /(^|[.!?]\s+)(?:It is important to note that|It is worth noting that|It should be noted that|In conclusion|In summary),?\s+([a-z])/g;

export function scrubAiTells(text: string): string {
  if (!text) return text;
  let out = text;
  // Dash punctuation (em dash, en dash, spaced hyphen) becomes a comma.
  out = out.replace(/\s*[—–]\s*/g, ', ');
  out = out.replace(/\s+-\s+/g, ', ');
  // Common compound words are written as separate words.
  out = out.replace(/\bwell-known\b/gi, 'well known');
  out = out.replace(/\bstep-by-step\b/gi, 'step by step');
  out = out.replace(/\breal-time\b/gi, 'real time');
  // Stock filler openers are dropped, keeping the sentence itself.
  out = out.replace(FILLER_OPENERS, (_match, start: string, ch: string) => start + ch.toUpperCase());
  out = out.replace(/(^|[.!?]\s+)(?:Furthermore|Moreover),\s+/gi, '$1Also, ');
  // Tidy the punctuation artifacts the replacements can leave behind.
  out = out.replace(/\s+([,.!?;:])/g, '$1');
  out = out.replace(/,([.!?])/g, '$1');
  out = out.replace(/,\s*,+/g, ',');
  out = out.replace(/ {2,}/g, ' ');
  return out;
}

/** Applies scrubAiTells to every string inside a generated output object. */
export function scrubAiTellsDeep<T>(value: T): T {
  if (typeof value === 'string') return scrubAiTells(value) as T;
  if (Array.isArray(value)) return value.map((item) => scrubAiTellsDeep(item)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      out[key] = scrubAiTellsDeep(item);
    }
    return out as T;
  }
  return value;
}
