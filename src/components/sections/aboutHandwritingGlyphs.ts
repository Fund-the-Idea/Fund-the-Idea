/**
 * Single-stroke (and natural lifted-stroke) SVG handwriting glyph engine.
 *
 * Normalized glyph coordinate box:
 *   Cap / ascender top : y = 4
 *   x-height           : y = 14
 *   Baseline           : y = 30
 *   Descender bottom   : y = 40
 */

export interface GlyphDefinition {
  advance: number;
  strokes: string[];
}

export interface PositionedStroke {
  id: string;
  d: string;
  lineIndex: number;
}

export interface BuildHeadingStrokesOptions {
  startX?: number;
  lineYs?: [number, number] | number[];
  scale?: number;
  letterSpacing?: number;
  seedOffset?: number;
}

export const HANDWRITING_GLYPHS: Record<string, GlyphDefinition> = {
  ' ': {
    advance: 11,
    strokes: [],
  },
  A: {
    advance: 21,
    strokes: [
      'M 2 30 C 4 21, 7 12, 10.5 4 C 14 12, 17 21, 19 30',
      'M 4.5 21 C 8.5 20.4, 12.5 20.2, 16.8 20.6',
    ],
  },
  C: {
    advance: 19,
    strokes: [
      'M 16.8 8.5 C 14.5 4.2, 9.5 3.6, 5.8 6.8 C 1.8 10.5, 1.5 21.5, 5.6 26.8 C 9.2 30.8, 14.5 30.4, 17.4 26.5',
    ],
  },
  D: {
    advance: 21,
    strokes: [
      'M 3.2 4.5 C 3.4 13, 3.2 21.5, 3 30',
      'M 2.8 5.2 C 11 3.8, 18.2 7.5, 18.5 16.5 C 18.8 25.5, 11.5 30.4, 2.8 29.8',
    ],
  },
  E: {
    advance: 18,
    strokes: [
      'M 3.4 4.5 C 3.5 13, 3.3 21.5, 3.2 29.8 C 8 29.9, 12.6 29.7, 16.2 29.3',
      'M 3.4 4.8 C 8 4.4, 12.4 4.2, 15.8 4.6',
      'M 3.5 16.8 C 7.6 16.4, 11.4 16.4, 14.2 16.7',
    ],
  },
  G: {
    advance: 21,
    strokes: [
      'M 17.5 8.5 C 14.8 4, 9.4 3.6, 5.4 7.2 C 1.6 11, 1.4 21.8, 5.8 26.8 C 9.6 31, 15.6 30, 18.2 25.4 C 19 23.6, 18.8 20, 18.4 18.2 C 15.6 18.2, 13.2 18.4, 11.2 18.6',
    ],
  },
  O: {
    advance: 21,
    strokes: [
      'M 11.5 4.2 C 6.2 4.4, 2.2 10.2, 2.2 17.8 C 2.2 25.4, 6.4 30.2, 11.4 30 C 16.6 29.8, 19.6 24.4, 19.4 16.8 C 19.2 9.4, 16.2 4, 11.2 4.2',
    ],
  },
  T: {
    advance: 18,
    strokes: [
      'M 1.5 5.2 C 6.6 4.4, 11.8 4.3, 16.8 4.9',
      'M 9.2 4.8 C 9 13.4, 8.8 22, 8.9 30',
    ],
  },
  a: {
    advance: 17,
    strokes: [
      'M 13.5 16.4 C 11.4 13.8, 6.8 13.8, 4.2 17.2 C 1.8 20.5, 2 27.2, 5.5 29.4 C 8.6 31.2, 12.2 28.4, 13.6 22.8 C 13.8 19.8, 13.8 16.5, 13.7 14.8 C 13.4 21.4, 13.5 27.2, 15.2 29.8',
    ],
  },
  c: {
    advance: 15,
    strokes: [
      'M 13.2 17.4 C 11.5 14.2, 6.8 13.8, 4.2 16.8 C 1.6 20, 1.8 26.8, 5.4 29.2 C 8.4 31, 11.8 29.8, 13.8 27',
    ],
  },
  d: {
    advance: 17.5,
    strokes: [
      'M 13.6 17.2 C 11.2 14, 6.6 13.8, 4 17.2 C 1.6 20.6, 1.8 27.4, 5.4 29.4 C 8.8 31.2, 12.4 28.2, 13.8 22.2 C 14.2 15.8, 14.2 9.6, 14 4 C 13.8 13.4, 13.7 23.2, 15.2 29.8',
    ],
  },
  e: {
    advance: 15.5,
    strokes: [
      'M 2.8 22.2 C 6.8 22.4, 11.4 21.8, 13.4 19.2 C 14.6 17.2, 12.8 14.2, 9 14.2 C 4.8 14.2, 2.2 18.2, 2.5 23.6 C 2.8 28.2, 6.6 30.6, 10.6 29.8 C 12.5 29.4, 13.8 28.2, 14.6 26.8',
    ],
  },
  h: {
    advance: 17,
    strokes: [
      'M 3.2 4 C 3.3 12.8, 3 21.6, 3.1 30 C 3.4 24.2, 4.4 17.8, 8.8 15 C 12.2 13, 14.4 15.8, 14.2 21.4 C 14 25.4, 14.2 28.2, 15.2 29.8',
    ],
  },
  i: {
    advance: 9.5,
    strokes: [
      'M 4.8 14.6 C 4.6 19.6, 4.5 24.8, 5.2 29.8',
      'M 4.4 8.2 C 5.2 7.6, 6.2 8.2, 5.4 9.2 C 4.8 9.6, 4 8.8, 4.4 8.2',
    ],
  },
  l: {
    advance: 9.5,
    strokes: [
      'M 4.6 4.2 C 4.4 12.8, 4.2 21.6, 4.8 28.2 C 5.1 29.8, 6.2 30.2, 7.6 29.4',
    ],
  },
  m: {
    advance: 24,
    strokes: [
      'M 2.8 14.6 C 3 19.6, 2.8 24.8, 2.9 29.8 C 3.2 23.2, 4.6 16.4, 8 14.8 C 10.8 13.6, 12.2 16.8, 12.1 22.8 C 12 26, 12 28.4, 12.1 29.8 C 12.4 23.2, 14.2 16.2, 17.6 14.8 C 20.4 13.6, 21.6 16.8, 21.5 22.8 C 21.4 26.2, 21.6 28.6, 22.6 29.8',
    ],
  },
  n: {
    advance: 17,
    strokes: [
      'M 3 14.6 C 3.2 19.6, 3 24.8, 3.1 29.8 C 3.4 23.6, 5 16.6, 9 14.8 C 12.2 13.4, 14 16.4, 13.8 22.2 C 13.7 25.8, 13.9 28.4, 15 29.8',
    ],
  },
  o: {
    advance: 16.5,
    strokes: [
      'M 9 14.2 C 4.8 14.2, 2.2 17.8, 2.2 22.6 C 2.2 27.4, 5.2 30.2, 9 30 C 12.8 29.8, 15 26.4, 14.8 21.6 C 14.6 16.8, 12.4 14.2, 9 14.2',
    ],
  },
  p: {
    advance: 17,
    strokes: [
      'M 3.2 14.4 C 3.3 22.8, 3.1 31.4, 3.2 39.8',
      'M 3.4 18.2 C 5.4 14.6, 9.6 13.8, 12.6 16.2 C 15.2 18.4, 15.2 25.2, 12 28.4 C 9.2 30.8, 5.2 29.8, 3.4 26.4',
    ],
  },
  r: {
    advance: 13.5,
    strokes: [
      'M 3.2 14.8 C 3.4 19.8, 3.2 24.8, 3.3 29.8 C 3.8 23.2, 5.6 16.6, 9.4 14.8 C 10.8 14.2, 12 14.8, 12.6 16',
    ],
  },
  s: {
    advance: 14.5,
    strokes: [
      'M 12.2 16.6 C 10.6 14, 5.6 13.8, 3.6 16.6 C 2 19, 4.6 20.8, 8.2 21.8 C 11.8 22.8, 13.4 25, 12 27.8 C 10.4 30.6, 5 30.6, 2.6 27.6',
    ],
  },
  t: {
    advance: 12,
    strokes: [
      'M 5.6 6.2 C 5.4 13.8, 5.2 22.4, 5.8 27.8 C 6.2 29.8, 7.8 30.4, 9.8 29.2',
      'M 1.6 14.8 C 4.6 14.4, 7.6 14.2, 10.6 14.5',
    ],
  },
  u: {
    advance: 17,
    strokes: [
      'M 3 14.8 C 2.8 20.6, 3 26.8, 5.8 29.4 C 8.4 31.2, 11.8 28.4, 13.6 22.4 C 13.8 19.2, 13.8 16.4, 13.8 14.6 C 13.6 20.6, 13.8 26.6, 15.2 29.8',
    ],
  },
  v: {
    advance: 15.5,
    strokes: [
      'M 2.2 14.8 C 4.2 20, 6.2 25.2, 8 29.8 C 10 25, 12 19.8, 14 14.8',
    ],
  },
  y: {
    advance: 16,
    strokes: [
      'M 2.6 14.8 C 3.4 20.8, 4.8 27.4, 8 29.2 C 10.8 30.6, 12.8 26.4, 13.6 14.8 C 13.4 22.4, 12.8 31.4, 10.4 36.8 C 8.6 40.4, 4.8 40.6, 2.6 38.2',
    ],
  },
};

function deterministicJitter(index: number, seedOffset: number): number {
  const n = Math.sin((index + 1) * 12.9898 + (seedOffset + 1) * 78.233) * 43758.5453;
  const frac = n - Math.floor(n);
  return (frac - 0.5) * 0.72;
}

/**
 * Translates and scales absolute SVG path commands (M, L, C, Q) into the target coordinate space.
 */
export function transformSvgPath(
  d: string,
  offsetX: number,
  offsetY: number,
  scale: number
): string {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+/g);
  if (!tokens) return d;

  const out: string[] = [];
  let i = 0;

  while (i < tokens.length) {
    const token = tokens[i];
    if (/^[A-Za-z]$/.test(token)) {
      out.push(token);
      i += 1;
      continue;
    }

    const x = parseFloat(token);
    const y = parseFloat(tokens[i + 1] ?? '0');
    const tx = (offsetX + x * scale).toFixed(2);
    const ty = (offsetY + y * scale).toFixed(2);
    out.push(`${tx} ${ty}`);
    i += 2;
  }

  return out.join(' ').replace(/\s*,\s*/g, ', ');
}

/**
 * Builds positioned SVG strokes for a multi-line handwritten heading inside a 248x104 viewBox.
 * Pure & deterministic so SSR and client hydration produce identical path strings.
 */
export function buildHeadingStrokes(
  lines: string[],
  options: BuildHeadingStrokesOptions = {}
): PositionedStroke[] {
  const {
    startX = 10,
    lineYs = [10.4, 54.4],
    scale = 0.92,
    letterSpacing = 1.15,
    seedOffset = 0,
  } = options;

  const strokes: PositionedStroke[] = [];
  let charCounter = 0;

  lines.forEach((line, lineIndex) => {
    let cursorX = startX;
    const baseY = lineYs[lineIndex] ?? lineYs[0] + lineIndex * 44;

    for (let cIdx = 0; cIdx < line.length; cIdx++) {
      const ch = line[cIdx];
      const glyph = HANDWRITING_GLYPHS[ch] ?? HANDWRITING_GLYPHS[' '];
      const yJitter = ch === ' ' ? 0 : deterministicJitter(charCounter, seedOffset);

      glyph.strokes.forEach((rawPath, strokeIdx) => {
        strokes.push({
          id: `l${lineIndex}-c${cIdx}-s${strokeIdx}`,
          d: transformSvgPath(rawPath, cursorX, baseY + yJitter, scale),
          lineIndex,
        });
      });

      cursorX += glyph.advance * scale + (ch === ' ' ? 0 : letterSpacing);
      charCounter += 1;
    }
  });

  return strokes;
}
