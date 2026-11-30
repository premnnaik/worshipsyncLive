// Real-time Musical Chord Transposition Engine

export const SHARP_SCALE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const FLAT_SCALE  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

const ENHARMONIC_MAP = {
  'DB': 'C#',
  'EB': 'D#',
  'GB': 'F#',
  'AB': 'G#',
  'BB': 'A#',
  'CB': 'B',
  'FB': 'E',
  'E#': 'F',
  'B#': 'C'
};

const FLAT_ROOTS = new Set(['F', 'BB', 'EB', 'AB', 'DB', 'GB']);
const FLAT_MINOR_ROOTS = new Set(['D', 'G', 'C', 'F', 'BB', 'EB', 'AB']);

// Extract root note (e.g. "Em" -> "E", "C#m" -> "C#", "Bb" -> "Bb")
export function extractRootNote(chordStr) {
  if (!chordStr) return null;
  const match = chordStr.trim().match(/^([A-G][#b]?)/i);
  return match ? (match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase()) : null;
}

// Normalize note name to chromatic index 0-11
export function getNoteIndex(note) {
  if (!note) return -1;
  const upper = note.toUpperCase();
  const normalized = ENHARMONIC_MAP[upper] || upper;
  return SHARP_SCALE.indexOf(normalized);
}

// Check if a chord string represents a minor key (e.g. Cm, Gm, Am, Dm, Em)
export function isMinorKey(chordStr) {
  if (!chordStr) return false;
  const first = chordStr.trim().split(/[\s/-]+/)[0];
  return /^[A-G][#b]?m\b/.test(first) || (first.length >= 2 && first.endsWith('m') && !first.toLowerCase().includes('maj'));
}

// Check if target key should use flat scale (e.g. Cm, Fm, Gm, Dm, Bb, Eb, Ab, F)
export function shouldUseFlatScale(keyStr) {
  if (!keyStr) return false;
  const trimmed = keyStr.trim().split(/[\s/-]+/)[0];
  if (trimmed.includes('b')) return true;
  const root = extractRootNote(trimmed);
  if (!root) return false;
  const rootUpper = root.toUpperCase();
  const minor = isMinorKey(trimmed);
  if (minor) {
    return FLAT_MINOR_ROOTS.has(rootUpper);
  }
  return FLAT_ROOTS.has(rootUpper);
}

// Transpose a single chord token, e.g. "G" -> "C", "Am" -> "Dm", "D/F#" -> "G/B", "Esus/E7" -> "Gsus/G7", "Gm / G" -> "Cm / C"
export function transposeChordToken(token, semitones, preferFlats = false) {
  if (!token || typeof token !== 'string') return token;
  if (semitones === 0) return token;

  // Handle slash chords and compound/alternate chords (e.g. "D/F#" or "Esus/E7" or "Gm / G")
  if (token.includes('/')) {
    const parts = token.split('/');
    const separator = token.includes(' / ') ? ' / ' : (token.includes(' /') ? ' /' : (token.includes('/ ') ? '/ ' : '/'));
    const transposedParts = parts.map(part => {
      const p = part.trim();
      const match = p.match(/^([A-G][#b]?)(.*)$/i);
      if (!match) return p;
      const [, root, ext] = match;
      const rootIdx = getNoteIndex(root);
      if (rootIdx === -1) return p;
      const scale = preferFlats ? FLAT_SCALE : SHARP_SCALE;
      const newRootIdx = (rootIdx + semitones + 120) % 12;
      return scale[newRootIdx] + ext;
    });
    return transposedParts.join(separator);
  }

  const match = token.match(/^([A-G][#b]?)(.*)$/i);
  if (!match) return token;
  const [, root, ext] = match;
  const rootIdx = getNoteIndex(root);
  if (rootIdx === -1) return token;

  const scale = preferFlats ? FLAT_SCALE : SHARP_SCALE;
  const newRootIdx = (rootIdx + semitones + 120) % 12;
  return scale[newRootIdx] + ext;
}

// Check if a line is composed purely of chords (including slash and alternate chords like Esus/E7, D/F#, Gm / G)
const CHORD_TOKEN_REGEX = /^[A-G][#b]?(?:m|min|maj|dim|aug|sus|add)?[0-9]*(?:\/[A-G][#b]?(?:m|min|maj|dim|aug|sus|add)?[0-9]*)?$/i;

export function isChordLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (/[^\x00-\x7F]/.test(trimmed)) return false; // Non-ASCII (Kannada, Telugu, Hindi, etc.)
  if (/[[\].,!?|:;]/.test(trimmed)) return false;
  // Normalize whitespace around slashes (e.g. "Gm / G" -> "Gm/G")
  const normalized = trimmed.replace(/\s*\/\s*/g, '/');
  const tokens = normalized.split(/\s+/);
  return tokens.every(token => CHORD_TOKEN_REGEX.test(token));
}

// Transpose an entire chord line while preserving character positioning over words
export function transposeChordLine(line, semitones, targetKeyOrPreferFlats = false) {
  if (semitones === 0) return line;
  const preferFlats = typeof targetKeyOrPreferFlats === 'boolean'
    ? targetKeyOrPreferFlats
    : shouldUseFlatScale(targetKeyOrPreferFlats);

  // Match chord tokens including slash/alternate chords (with optional spaces around slash)
  const regex = /([A-G][#b]?(?:m|min|maj|dim|aug|sus|add)?[0-9]*(?:\s*\/\s*[A-G][#b]?(?:m|min|maj|dim|aug|sus|add)?[0-9]*)?)/gi;
  return line.replace(regex, (chord) => {
    return transposeChordToken(chord, semitones, preferFlats);
  });
}

// Calculate semitone shift between original base chord (e.g. "Em") and selected target chord (e.g. "Cm")
export function calculateSemitoneShift(originalChordStr, targetChordStr) {
  if (!originalChordStr || !targetChordStr) return 0;
  const origRoot = extractRootNote(originalChordStr);
  const targetRoot = extractRootNote(targetChordStr);

  if (!origRoot || !targetRoot) return 0;
  const origIdx = getNoteIndex(origRoot);
  const targetIdx = getNoteIndex(targetRoot);

  if (origIdx === -1 || targetIdx === -1) return 0;
  return (targetIdx - origIdx + 12) % 12;
}

// Detect original key from lyrics or song metadata
export function detectSongKey(song) {
  if (song?.originalKey) return song.originalKey;
  const text = song?.kannadaLyrics || song?.englishLyrics || song?.lyricsText || '';
  for (const line of text.split('\n')) {
    if (isChordLine(line)) {
      const match = line.trim().match(/^([A-G][#b]?(?:m|min|maj|dim|aug|sus|add)?[0-9]*)/);
      if (match) return match[1];
    }
  }
  return song?.chords || 'C';
}

// Extract primary Kannada title from metadata or lyrics
export function getKannadaTitle(song) {
  if (!song) return null;
  if (song.kannadaTitle) return song.kannadaTitle;
  const isEng = song.category === 'english' || song.id?.includes('way-maker') || song.id?.includes('10000');
  if (isEng) return null;
  const text = song.kannadaLyrics || song.lyricsText || '';
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (trimmed && !isChordLine(trimmed) && !(trimmed.startsWith('[') && trimmed.endsWith(']'))) {
      return trimmed.replace(/\s*\|\|\s*\d+/, '').replace(/\s*-\s*\d+/, '').trim();
    }
  }
  return null;
}

// Check if any word in text starts with prefix (word boundary matching)
export function hasWordStartingWith(text, prefix) {
  if (!text || !prefix) return false;
  return text.toLowerCase().split(/[\s,.:;!?'"()|/-]+/).some(w => w.startsWith(prefix.toLowerCase()));
}

// High-precision search scoring engine for church songs
export function getSearchScore(s, q) {
  if (!s || !q) return 1;
  const qLower = q.toLowerCase().trim();
  if (!qLower) return 1;
  const numClean = qLower.replace(/^#/, '');

  // 1. Exact song number match (Top priority: e.g. "6818", "702")
  if (s.songNumber && String(s.songNumber).trim() === numClean) return 100;

  // 2. Song number prefix match
  if (s.songNumber && String(s.songNumber).trim().startsWith(numClean) && numClean.length >= 2) return 90;

  const titleLower = (s.title || '').toLowerCase();
  const kannadaTitle = (s.kannadaTitle || '').toLowerCase();

  // 3. Title starts with query (Highest title relevance: e.g. "saa" -> "Saaguttiruva...")
  if (titleLower.startsWith(qLower) || kannadaTitle.startsWith(qLower)) return 80;

  // 4. Any word in Title starts with query (e.g. "Nee Maatra Saaku" matches "saa")
  if (hasWordStartingWith(titleLower, qLower) || hasWordStartingWith(kannadaTitle, qLower)) return 70;

  // 5. Title contains query
  if (titleLower.includes(qLower) || kannadaTitle.includes(qLower)) return 60;

  // 6. Chords / Key match (e.g. "Gm", "Em")
  if (s.chords && s.chords.toLowerCase() === qLower) return 50;
  if (s.originalKey && s.originalKey.toLowerCase() === qLower) return 50;

  // 7. Style number match
  if (s.styleNumber && String(s.styleNumber).trim() === qLower) return 50;

  // 8. Hook / First lyrics line has a word starting with query
  const firstKan = (s.kannadaLyrics || '').split('\n').map(l => l.trim()).find(l => l && !isChordLine(l) && !(l.startsWith('[') && l.endsWith(']'))) || '';
  const firstEng = (s.englishLyrics || '').split('\n').map(l => l.trim()).find(l => l && !isChordLine(l) && !(l.startsWith('[') && l.endsWith(']'))) || '';
  if (hasWordStartingWith(firstEng, qLower) || hasWordStartingWith(firstKan, qLower)) return 40;

  // 9. Deep lyrics match - ONLY for specific queries of at least 4 letters where a word starts with query
  // (Prevents short 2-3 letter words like "saa", "ye", "nin" from matching random verses across the whole database)
  if (qLower.length >= 4) {
    if (hasWordStartingWith(s.englishLyrics, qLower) || hasWordStartingWith(s.kannadaLyrics, qLower)) {
      return 20;
    }
  }

  return 0;
}
