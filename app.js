const STORAGE_KEY = "fluxbox-fb2084-v1";
const BANK_STORAGE_KEY = "fluxbox-fb2084-pattern-banks-v1";
const PATTERN_BANK_NAMES = ["A", "B", "C", "D"];
const DEFAULT_STEP_COUNT = 16;
const MAX_STEP_COUNT = 64;
const STEP_LENGTHS = [16, 32, 64];
const NOTE_INDEX_MIN = -7;
const NOTE_INDEX_MAX = 6;
const DEFAULT_KEY = 9;
const DEFAULT_SCALE = "minor";
const KEY_NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const SCALE_INTERVALS = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
};
const SCALE_NAMES = {
  major: "MAYOR",
  minor: "MENOR",
  dorian: "DÓRICO",
  mixolydian: "MIXOLIDIO",
  phrygian: "FRIGIO",
};
const NOTE_TRACK_IDS = new Set(["bass", "stab"]);
const MIN_BPM = 40;
const MAX_BPM = 240;
const MIN_VELOCITY = 20;
const MAX_VELOCITY = 128;
const MIN_GATE = 10;
const HISTORY_LIMIT = 50;
const LOOKAHEAD_SECONDS = 0.12;
const SCHEDULER_INTERVAL_MS = 25;
const STEP_EDITOR_CONFIG = [
  { selector: "#step-velocity", output: "#step-velocity-value", field: "velocities", min: MIN_VELOCITY, max: MAX_VELOCITY, suffix: "" },
  { selector: "#step-probability", output: "#step-probability-value", field: "probabilities", min: 0, max: 100, suffix: "%" },
  { selector: "#step-ratchets", output: "#step-ratchets-value", field: "ratchets", min: 1, max: 4, suffix: "×" },
  { selector: "#step-gate", output: "#step-gate-value", field: "gateLengths", min: MIN_GATE, max: 100, suffix: "%" },
];

const TRACKS = [
  { id: "kick", name: "KICK", voice: "kick", color: "amber" },
  { id: "snare", name: "SNARE", voice: "snare", color: "pink" },
  { id: "clap", name: "CLAP", voice: "clap", color: "pink" },
  { id: "closedHat", name: "CLOSED HAT", voice: "hatClosed", color: "ice" },
  { id: "openHat", name: "OPEN HAT", voice: "hatOpen", color: "ice" },
  { id: "bass", name: "BASS", voice: "bass", color: "cyan" },
  { id: "stab", name: "MIN7 STAB", voice: "chord", color: "violet" },
  { id: "fx", name: "NOISE FX", voice: "sweep", color: "coral" },
];

const PAD_BANKS = {
  core: [
    { voice: "kick", name: "KICK", detail: "909 · SUB", color: "pad-kick" },
    { voice: "snare", name: "SNARE", detail: "NOISE · BODY", color: "pad-snare" },
    { voice: "clap", name: "CLAP", detail: "ROOM SNAP", color: "pad-clap" },
    { voice: "hatClosed", name: "CLOSED HAT", detail: "SHORT NOISE", color: "pad-hat" },
    { voice: "bass", name: "BASS", detail: "FILTER PLUCK", color: "pad-bass" },
    { voice: "chord", name: "MIN7 STAB", detail: "FILTERED", color: "pad-chord" },
    { voice: "lead", name: "DETUNE", detail: "DUAL SAW", color: "pad-lead" },
    { voice: "burst", name: "NOISE FX", detail: "WHITE BURST", color: "pad-fx" },
  ],
  percussion: [
    { voice: "kickDeep", name: "DEEP KICK", detail: "SUB · THUMP", color: "pad-kick" },
    { voice: "rim", name: "RIMSHOT", detail: "TONE · SNAP", color: "pad-snare" },
    { voice: "tomLow", name: "LOW TOM", detail: "PITCH DROP", color: "pad-tom" },
    { voice: "tomHigh", name: "HIGH TOM", detail: "PITCH DROP", color: "pad-tom" },
    { voice: "cowbell", name: "COWBELL", detail: "DUAL SQUARE", color: "pad-chord" },
    { voice: "ride", name: "RIDE", detail: "METAL · LONG", color: "pad-hat" },
    { voice: "shaker", name: "SHAKER", detail: "HIGH NOISE", color: "pad-hat" },
    { voice: "crash", name: "CRASH", detail: "NOISE SWELL", color: "pad-fx" },
  ],
  synthfx: [
    { voice: "acidBass", name: "ACID BASS", detail: "RESONANT PLUCK", color: "pad-bass" },
    { voice: "subDrop", name: "SUB DROP", detail: "SINE · FALL", color: "pad-bass" },
    { voice: "major7", name: "MAJ7 STAB", detail: "WARM CHORD", color: "pad-chord" },
    { voice: "minor9", name: "MIN9 STAB", detail: "DREAM CHORD", color: "pad-chord" },
    { voice: "supersaw", name: "SUPER SAW", detail: "5 VOICES", color: "pad-lead" },
    { voice: "laser", name: "LASER", detail: "PITCH ZAP", color: "pad-fx" },
    { voice: "sweep", name: "RISER", detail: "FILTER SWEEP", color: "pad-fx" },
    { voice: "bell", name: "METAL PING", detail: "INHARMONIC", color: "pad-hat" },
  ],
  synth: [
    { voice: "reese", name: "REESE", detail: "DETUNED SUB", color: "pad-bass" },
    { voice: "fmPluck", name: "FM PLUCK", detail: "BRIGHT · DECAY", color: "pad-chord" },
    { voice: "organ", name: "ORGAN", detail: "DRAWBAR STACK", color: "pad-chord" },
    { voice: "brass", name: "BRASS", detail: "SAW · FILTER", color: "pad-lead" },
    { voice: "glass", name: "GLASS KEYS", detail: "SINE PARTIALS", color: "pad-hat" },
    { voice: "arp", name: "ARP RISE", detail: "5 NOTE RUN", color: "pad-lead" },
    { voice: "vocal", name: "VOCAL PAD", detail: "FORMANT STACK", color: "pad-chord" },
    { voice: "pulseLead", name: "PULSE LEAD", detail: "SQUARE · RESO", color: "pad-fx" },
  ],
  modfx: [
    { voice: "impact", name: "IMPACT", detail: "SUB · NOISE", color: "pad-kick" },
    { voice: "reverse", name: "REVERSE", detail: "NOISE RISE", color: "pad-fx" },
    { voice: "downlifter", name: "DOWNLIFTER", detail: "FILTER FALL", color: "pad-fx" },
    { voice: "zap", name: "ZAP", detail: "PITCH DROP", color: "pad-fx" },
    { voice: "siren", name: "SIREN", detail: "DUAL SWEEP", color: "pad-lead" },
    { voice: "stutter", name: "STUTTER", detail: "NOISE GATE", color: "pad-hat" },
    { voice: "vinylStop", name: "VINYL STOP", detail: "PITCH DIVE", color: "pad-snare" },
    { voice: "metalHit", name: "METAL HIT", detail: "INHARMONIC", color: "pad-hat" },
  ],
  lowanalog: [
    { voice: "deepLead", name: "DEEP LEAD", detail: "A2 · DUAL SAW", color: "pad-lead" },
    { voice: "subPulse", name: "SUB PULSE", detail: "E2 · RESONANT", color: "pad-bass" },
    { voice: "fmBass", name: "FM BASS", detail: "E2 · FM SNAP", color: "pad-bass" },
    { voice: "softKeys", name: "SOFT KEYS", detail: "E3 · DECAY", color: "pad-chord" },
    { voice: "lowArp", name: "LOW ARP", detail: "A2 · 5 NOTE", color: "pad-lead" },
    { voice: "warmPad", name: "WARM PAD", detail: "C3 · SUSTAIN", color: "pad-chord" },
    { voice: "analogSquare", name: "SQUARE LEAD", detail: "A2 · PULSE", color: "pad-fx" },
    { voice: "deepChord", name: "DEEP MIN7", detail: "C3 · LOW STAB", color: "pad-chord" },
  ],
};
const PAD_BANK_LABELS = {
  core: "CORE",
  percussion: "PERC",
  synthfx: "SYNTH / FX",
  synth: "SYNTH",
  modfx: "MOD FX",
  lowanalog: "LOW / ANALOG",
};

const TRACK_EXTRA_VOICES = [
  { voice: "hatOpen", name: "OPEN HAT" },
];
const AVAILABLE_VOICES = new Set([
  ...Object.values(PAD_BANKS).flatMap((bank) => bank.map((pad) => pad.voice)),
  ...TRACK_EXTRA_VOICES.map((voice) => voice.voice),
]);
const OSCILLATOR_TYPES = new Set(["original", "sine", "triangle", "sawtooth", "square"]);
const FILTER_TYPES = new Set(["lowpass", "highpass", "bandpass"]);
const DEFAULT_SOUND_PATCH = {
  oscillator: "original",
  octave: 0,
  filterType: "lowpass",
  cutoff: 20000,
  resonance: 0.7,
  decay: 100,
  drive: 0,
  volume: 100,
};

const PRESETS = {
  discoteque: {
    name: "DISCOTEQUE",
    bpm: 118,
    swing: 12,
    master: { cutoff: 14200, resonance: 0.8, drive: 17, volume: 72 },
    effects: { delay: 19, division: 0.5, phaser: 14, pump: true },
    noise: { level: 20, textures: {} },
    steps: {
      kick: [0, 4, 8, 12], snare: [4, 12], clap: [4, 12],
      closedHat: [2, 6, 10, 14], openHat: [6, 14],
      bass: [0, 3, 7, 8, 11, 15], stab: [2, 10], fx: [15],
    },
  },
  nebulosa: {
    name: "NEBULOSA",
    bpm: 104,
    swing: 23,
    master: { cutoff: 7800, resonance: 2.4, drive: 9, volume: 68 },
    effects: { delay: 34, division: 1, phaser: 46, pump: false },
    noise: { level: 31, textures: { space: true } },
    steps: {
      kick: [0, 7, 10], snare: [4, 12], clap: [12],
      closedHat: [2, 5, 6, 10, 13, 14], openHat: [7, 15],
      bass: [0, 5, 8, 11, 14], stab: [3, 7, 11, 15], fx: [6, 14],
    },
  },
  cinta: {
    name: "CINTA",
    bpm: 92,
    swing: 31,
    master: { cutoff: 5100, resonance: 1.6, drive: 27, volume: 74 },
    effects: { delay: 13, division: 0.5, phaser: 8, pump: true },
    noise: { level: 38, textures: { tape: true, vinyl: true } },
    steps: {
      kick: [0, 6, 8, 14], snare: [4, 12], clap: [12],
      closedHat: [1, 3, 5, 7, 9, 11, 13, 15], openHat: [7, 15],
      bass: [0, 2, 6, 8, 10, 14], stab: [4, 11], fx: [3, 15],
    },
  },
  overdrive: {
    name: "OVERDRIVE",
    bpm: 126,
    swing: 8,
    stepCount: 16,
    master: { cutoff: 11800, resonance: 1.1, drive: 31, volume: 74 },
    effects: { delay: 16, division: 0.5, phaser: 18, pump: true },
    noise: { level: 18, textures: {} },
    steps: {
      kick: [0, 4, 8, 12], snare: [4, 12], clap: [4, 12],
      closedHat: [2, 6, 10, 14], openHat: [6, 14],
      bass: [0, 3, 7, 8, 11, 15], stab: [2, 6, 10, 14], fx: [15],
    },
  },
  acidRun: {
    name: "ACID RUN",
    bpm: 130,
    swing: 17,
    stepCount: 32,
    master: { cutoff: 6800, resonance: 4.2, drive: 28, volume: 70 },
    effects: { delay: 24, division: 0.5, phaser: 12, pump: true },
    noise: { level: 15, textures: { vinyl: true } },
    steps: {
      kick: [0, 4, 8, 12, 16, 20, 24, 28], snare: [4, 12, 20, 28], clap: [4, 12, 28],
      closedHat: [2, 6, 10, 14, 18, 22, 26, 30], openHat: [6, 14, 22, 30],
      bass: [0, 3, 7, 8, 11, 15, 16, 19, 23, 24, 27, 31],
      stab: [2, 10, 18, 26], fx: [15, 31],
    },
  },
  dreamwave: {
    name: "DREAMWAVE",
    bpm: 96,
    swing: 19,
    stepCount: 32,
    master: { cutoff: 5400, resonance: 1.8, drive: 8, volume: 68 },
    effects: { delay: 42, division: 1, phaser: 53, pump: false },
    noise: { level: 34, textures: { space: true, rain: true } },
    steps: {
      kick: [0, 10, 16, 26], snare: [8, 24], clap: [24],
      closedHat: [2, 6, 10, 14, 18, 22, 26, 30], openHat: [14, 30],
      bass: [0, 6, 10, 16, 22, 26], stab: [4, 12, 20, 28], fx: [15, 31],
    },
  },
  brokenBeat: {
    name: "BROKEN BEAT",
    bpm: 112,
    swing: 29,
    stepCount: 32,
    master: { cutoff: 9200, resonance: 2.2, drive: 17, volume: 72 },
    effects: { delay: 21, division: 0.5, phaser: 24, pump: false },
    noise: { level: 22, textures: { tape: true } },
    steps: {
      kick: [0, 6, 8, 14, 16, 22, 24, 30], snare: [4, 12, 20, 28], clap: [12, 28],
      closedHat: [1, 3, 7, 9, 11, 15, 17, 19, 23, 25, 27, 31], openHat: [7, 15, 23, 31],
      bass: [0, 3, 6, 8, 11, 14, 16, 19, 22, 24, 27, 30],
      stab: [2, 10, 18, 26], fx: [7, 31],
    },
  },
  warehouse: {
    name: "WAREHOUSE",
    bpm: 134,
    swing: 5,
    stepCount: 64,
    master: { cutoff: 7600, resonance: 3.1, drive: 35, volume: 74 },
    effects: { delay: 12, division: 0.5, phaser: 9, pump: true },
    noise: { level: 24, textures: { vinyl: true } },
    steps: {
      kick: [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60],
      snare: [4, 12, 20, 28, 36, 44, 52, 60], clap: [4, 12, 28, 36, 52, 60],
      closedHat: [2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 62],
      openHat: [6, 14, 22, 30, 38, 46, 54, 62],
      bass: [0, 3, 7, 8, 11, 15, 16, 19, 23, 24, 27, 31, 32, 35, 39, 40, 43, 47, 48, 51, 55, 56, 59, 63],
      stab: [2, 10, 18, 26, 34, 42, 50, 58], fx: [15, 31, 47, 63],
    },
  },
};

const audioStatus = document.querySelector("#audio-status");
const audioLight = document.querySelector("#audio-light");
const meter = document.querySelector(".meter");
const meterSegments = [...meter.children];
const stepButtons = [];
let audio = null;
let meterFrame = 0;
let meterTimer = 0;
let meterLitCount = -1;
let saveTimer = 0;
let schedulerTimer = 0;
let animationFrame = 0;
let nextStepTime = 0;
let currentStep = 0;
let renderedPlayhead = -1;
let playing = false;
// El modo explícito evita gestos ambiguos y no retrasa la activación del paso.
let accentMode = false;
let loopActive = false;
let runBus = null;
let trackRunBuses = [];
let soloTrack = null;
let trackClipboard = null;
let selectedStep = { trackIndex: 0, step: 0 };
let stepEditorUndoPending = false;
let tapTimes = [];
const undoStack = [];
const redoStack = [];
const visualEvents = [];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function makeNotes() {
  return TRACKS.map(() => Array(MAX_STEP_COUNT).fill(0));
}

function makeStepValues(value) {
  return TRACKS.map(() => Array(MAX_STEP_COUNT).fill(value));
}

function makeTrackMix() {
  return TRACKS.map(() => ({ volume: 100, pan: 0, delaySend: 100 }));
}

function validTrackMix(value) {
  return Array.isArray(value)
    && value.length === TRACKS.length
    && value.every((channel) => channel && typeof channel === "object"
      && Number.isFinite(channel.volume) && channel.volume >= 0 && channel.volume <= 100
      && Number.isFinite(channel.pan) && channel.pan >= -100 && channel.pan <= 100
      && Number.isFinite(channel.delaySend) && channel.delaySend >= 0 && channel.delaySend <= 100);
}

function validStepValues(matrix, min, max) {
  return Array.isArray(matrix)
    && matrix.length === TRACKS.length
    && matrix.every((row) => Array.isArray(row)
      && row.length === MAX_STEP_COUNT
      && row.every((value) => Number.isInteger(value) && value >= min && value <= max));
}

function normalizeSoundPatch(value) {
  const patch = value && typeof value === "object" ? value : {};
  const numberOr = (key, fallback, min, max) => {
    const number = Number(patch[key]);
    return clamp(Number.isFinite(number) ? number : fallback, min, max);
  };
  return {
    oscillator: OSCILLATOR_TYPES.has(patch.oscillator) ? patch.oscillator : DEFAULT_SOUND_PATCH.oscillator,
    octave: Math.round(numberOr("octave", DEFAULT_SOUND_PATCH.octave, -2, 2)),
    filterType: FILTER_TYPES.has(patch.filterType) ? patch.filterType : DEFAULT_SOUND_PATCH.filterType,
    cutoff: numberOr("cutoff", DEFAULT_SOUND_PATCH.cutoff, 20, 20000),
    resonance: numberOr("resonance", DEFAULT_SOUND_PATCH.resonance, 0.1, 18),
    decay: numberOr("decay", DEFAULT_SOUND_PATCH.decay, 25, 200),
    drive: numberOr("drive", DEFAULT_SOUND_PATCH.drive, 0, 100),
    volume: numberOr("volume", DEFAULT_SOUND_PATCH.volume, 0, 150),
  };
}

function createSoundPatches() {
  return Object.fromEntries([...AVAILABLE_VOICES].map((voice) => [voice, { ...DEFAULT_SOUND_PATCH }]));
}

function makePattern(definitions) {
  return TRACKS.map((track) =>
    Array.from({ length: MAX_STEP_COUNT }, (_, step) => definitions[track.id]?.includes(step) ?? false),
  );
}

function presetState(presetName = "discoteque") {
  const preset = PRESETS[presetName];
  return {
    schema: 1,
    preset: presetName,
    stepCount: preset.stepCount ?? DEFAULT_STEP_COUNT,
    bpm: preset.bpm,
    swing: preset.swing,
    pattern: makePattern(preset.steps),
    accents: TRACKS.map(() => Array(MAX_STEP_COUNT).fill(false)),
    velocities: makeStepValues(100),
    probabilities: makeStepValues(100),
    ratchets: makeStepValues(1),
    gateLengths: makeStepValues(100),
    notes: makeNotes(),
    trackMix: makeTrackMix(),
    mutes: TRACKS.map(() => false),
    trackVoices: TRACKS.map((track) => track.voice),
    soundPatches: createSoundPatches(),
    selectedVoice: PAD_BANKS.core[0].voice,
    key: DEFAULT_KEY,
    scale: DEFAULT_SCALE,
    master: { ...preset.master },
    effects: { ...preset.effects },
    noise: { level: preset.noise.level, textures: { ...preset.noise.textures } },
    padBank: "core",
  };
}

function validMatrix(matrix) {
  const length = Array.isArray(matrix) ? matrix[0]?.length : 0;
  return Array.isArray(matrix)
    && matrix.length === TRACKS.length
    && STEP_LENGTHS.includes(length)
    && matrix.every((row) => Array.isArray(row) && row.length === length && row.every((cell) => typeof cell === "boolean"));
}

function validNoteMatrix(matrix) {
  return Array.isArray(matrix)
    && matrix.length === TRACKS.length
    && matrix.every((row) => Array.isArray(row)
      && row.length === MAX_STEP_COUNT
      && row.every((note) => Number.isInteger(note) && note >= NOTE_INDEX_MIN && note <= NOTE_INDEX_MAX));
}

function expandMatrix(matrix) {
  return matrix.map((row) => Array.from({ length: MAX_STEP_COUNT }, (_, step) => row[step] ?? false));
}

function restoreState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return presetState();
    const saved = JSON.parse(stored);
    const patternLength = saved?.pattern?.[0]?.length;
    const storedStepCount = STEP_LENGTHS.includes(saved?.stepCount) ? saved.stepCount : patternLength;
    if (!saved || saved.schema !== 1 || !validMatrix(saved.pattern) || !validMatrix(saved.accents)
      || patternLength !== saved.accents?.[0]?.length
      || !STEP_LENGTHS.includes(storedStepCount) || (patternLength !== MAX_STEP_COUNT && patternLength !== storedStepCount)
      || (saved.notes !== undefined && !validNoteMatrix(saved.notes))
      || (saved.velocities !== undefined && !validStepValues(saved.velocities, MIN_VELOCITY, MAX_VELOCITY))
      || (saved.probabilities !== undefined && !validStepValues(saved.probabilities, 0, 100))
      || (saved.ratchets !== undefined && !validStepValues(saved.ratchets, 1, 4))
      || (saved.gateLengths !== undefined && !validStepValues(saved.gateLengths, MIN_GATE, 100))
      || (saved.trackMix !== undefined && !validTrackMix(saved.trackMix))
      || (saved.mutes !== undefined && (!Array.isArray(saved.mutes) || saved.mutes.length !== TRACKS.length))
      || typeof saved.master !== "object" || typeof saved.effects !== "object" || typeof saved.noise !== "object") {
      throw new Error("El estado guardado no coincide con FLUXBOX v1.");
    }

    const restored = presetState(PRESETS[saved.preset] ? saved.preset : "discoteque");
    restored.preset = PRESETS[saved.preset] ? saved.preset : "custom";
    restored.stepCount = storedStepCount;
    restored.bpm = clamp(Number(saved.bpm) || restored.bpm, MIN_BPM, MAX_BPM);
    restored.swing = clamp(Number(saved.swing) || 0, 0, 60);
    restored.pattern = expandMatrix(saved.pattern);
    restored.accents = expandMatrix(saved.accents);
    restored.velocities = saved.velocities
      ? saved.velocities.map((row) => [...row])
      : saved.accents.map((row) => row.map((accent) => accent ? MAX_VELOCITY : 100));
    restored.probabilities = saved.probabilities
      ? saved.probabilities.map((row) => [...row])
      : makeStepValues(100);
    restored.ratchets = saved.ratchets ? saved.ratchets.map((row) => [...row]) : makeStepValues(1);
    restored.gateLengths = saved.gateLengths ? saved.gateLengths.map((row) => [...row]) : makeStepValues(100);
    restored.notes = saved.notes ? saved.notes.map((row) => [...row]) : makeNotes();
    restored.trackMix = saved.trackMix ? saved.trackMix.map((channel) => ({ ...channel })) : makeTrackMix();
    restored.mutes = TRACKS.map(() => false);
    restored.key = Number.isInteger(saved.key) && saved.key >= 0 && saved.key < KEY_NAMES.length
      ? saved.key
      : DEFAULT_KEY;
    restored.scale = Object.prototype.hasOwnProperty.call(SCALE_INTERVALS, saved.scale)
      ? saved.scale
      : DEFAULT_SCALE;
    const savedVoices = Array.isArray(saved.trackVoices) ? saved.trackVoices : [];
    restored.trackVoices = TRACKS.map((track, index) =>
      typeof savedVoices[index] === "string" && AVAILABLE_VOICES.has(savedVoices[index])
        ? savedVoices[index]
        : track.voice,
    );
    restored.master = {
      cutoff: clamp(Number(saved.master.cutoff) || 18000, 200, 18000),
      resonance: clamp(Number(saved.master.resonance) || 0.7, 0.1, 12),
      drive: clamp(Number(saved.master.drive) || 0, 0, 100),
      volume: clamp(Number(saved.master.volume) || 0, 0, 100),
    };
    restored.effects = {
      delay: clamp(Number(saved.effects.delay) || 0, 0, 65),
      division: [0.5, 1, 2].includes(Number(saved.effects.division)) ? Number(saved.effects.division) : 0.5,
      phaser: clamp(Number(saved.effects.phaser) || 0, 0, 100),
      pump: Boolean(saved.effects.pump),
    };
    const textures = saved.noise.textures || {};
    restored.noise = {
      level: clamp(Number(saved.noise.level) || 0, 0, 100),
      textures: Object.fromEntries(["vinyl", "tape", "rain", "space"].map((name) => [name, Boolean(textures[name])])),
    };
    restored.padBank = Object.prototype.hasOwnProperty.call(PAD_BANKS, saved.padBank) ? saved.padBank : "core";
    const savedPatches = saved.soundPatches && typeof saved.soundPatches === "object" ? saved.soundPatches : {};
    restored.soundPatches = Object.fromEntries([...AVAILABLE_VOICES].map((voice) => [
      voice,
      normalizeSoundPatch(savedPatches[voice]),
    ]));
    restored.selectedVoice = typeof saved.selectedVoice === "string" && AVAILABLE_VOICES.has(saved.selectedVoice)
      ? saved.selectedVoice
      : PAD_BANKS[restored.padBank][0].voice;
    return restored;
  } catch (error) {
    setStatus("ERROR AL RECUPERAR EL ESTADO LOCAL", "error");
    console.error("No se pudo recuperar el estado de FLUXBOX:", error);
    return presetState();
  }
}

let state = restoreState();

function capturePatternBank(sourceState = state) {
  return {
    stepCount: sourceState.stepCount,
    bpm: sourceState.bpm,
    swing: sourceState.swing,
    pattern: sourceState.pattern.map((row) => [...row]),
    accents: sourceState.accents.map((row) => [...row]),
    velocities: sourceState.velocities.map((row) => [...row]),
    probabilities: sourceState.probabilities.map((row) => [...row]),
    ratchets: sourceState.ratchets.map((row) => [...row]),
    gateLengths: sourceState.gateLengths.map((row) => [...row]),
    notes: sourceState.notes.map((row) => [...row]),
    trackVoices: [...sourceState.trackVoices],
    key: sourceState.key,
    scale: sourceState.scale,
  };
}

function normalizePatternBank(value) {
  if (!value || typeof value !== "object"
    || !STEP_LENGTHS.includes(value.stepCount)
    || !validMatrix(value.pattern) || !validMatrix(value.accents)
    || value.pattern[0].length !== MAX_STEP_COUNT
    || value.accents[0].length !== value.pattern[0].length
    || !validNoteMatrix(value.notes)
    || !validStepValues(value.velocities, MIN_VELOCITY, MAX_VELOCITY)
    || !validStepValues(value.probabilities, 0, 100)
    || !validStepValues(value.ratchets, 1, 4)
    || !validStepValues(value.gateLengths, MIN_GATE, 100)) return null;
  return {
    stepCount: value.stepCount,
    bpm: clamp(Number(value.bpm) || 118, MIN_BPM, MAX_BPM),
    swing: clamp(Number(value.swing) || 0, 0, 60),
    pattern: expandMatrix(value.pattern),
    accents: expandMatrix(value.accents),
    velocities: value.velocities.map((row) => [...row]),
    probabilities: value.probabilities.map((row) => [...row]),
    ratchets: value.ratchets.map((row) => [...row]),
    gateLengths: value.gateLengths.map((row) => [...row]),
    notes: value.notes.map((row) => [...row]),
    trackVoices: TRACKS.map((track, index) =>
      AVAILABLE_VOICES.has(value.trackVoices?.[index]) ? value.trackVoices[index] : track.voice),
    key: Number.isInteger(value.key) && value.key >= 0 && value.key < KEY_NAMES.length ? value.key : DEFAULT_KEY,
    scale: Object.prototype.hasOwnProperty.call(SCALE_INTERVALS, value.scale) ? value.scale : DEFAULT_SCALE,
  };
}

function loadPatternBanks() {
  try {
    const stored = JSON.parse(localStorage.getItem(BANK_STORAGE_KEY) || "null");
    if (stored && Array.isArray(stored.banks) && stored.banks.length === PATTERN_BANK_NAMES.length) {
      return {
        active: Number.isInteger(stored.active) && stored.active >= 0 && stored.active < PATTERN_BANK_NAMES.length
          ? stored.active
          : 0,
        banks: stored.banks.map((bank) => normalizePatternBank(bank)),
      };
    }
  } catch (error) {
    console.error("No se pudieron recuperar los bancos de patrones:", error);
  }
  return { active: 0, banks: [capturePatternBank(), null, null, null] };
}

const restoredBanks = loadPatternBanks();
let activePatternBank = restoredBanks.active;
let patternBanks = restoredBanks.banks;
let songMode = false;
let songTransitioning = false;
patternBanks[activePatternBank] = capturePatternBank();

function makeEmptyPatternBank() {
  const blank = presetState("discoteque");
  blank.pattern = TRACKS.map(() => Array(MAX_STEP_COUNT).fill(false));
  blank.accents = TRACKS.map(() => Array(MAX_STEP_COUNT).fill(false));
  blank.notes = makeNotes();
  return capturePatternBank(blank);
}

function savePatternBanks() {
  patternBanks[activePatternBank] = capturePatternBank();
  localStorage.setItem(BANK_STORAGE_KEY, JSON.stringify({
    active: activePatternBank,
    banks: patternBanks,
  }));
}

function syncPatternBankUi() {
  document.querySelectorAll(".pattern-bank-button").forEach((button) => {
    const active = Number(button.dataset.patternBank) === activePatternBank;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("is-active", active);
  });
  document.querySelector("#song-mode").setAttribute("aria-pressed", String(songMode));
  document.querySelector("#song-mode").textContent = songMode ? "SONG · ON" : "SONG · OFF";
  document.querySelector("#song-state").textContent = songMode
    ? `${PATTERN_BANK_NAMES[activePatternBank]} → SIGUIENTE BANCO CON PATRÓN · CAMBIO AL FINAL`
    : "A → B → C → D · CAMBIO AL FINAL DEL PATRÓN";
}

function applyPatternBankSnapshot(snapshot) {
  state.stepCount = snapshot.stepCount;
  state.bpm = snapshot.bpm;
  state.swing = snapshot.swing;
  state.pattern = snapshot.pattern.map((row) => [...row]);
  state.accents = snapshot.accents.map((row) => [...row]);
  state.velocities = snapshot.velocities.map((row) => [...row]);
  state.probabilities = snapshot.probabilities.map((row) => [...row]);
  state.ratchets = snapshot.ratchets.map((row) => [...row]);
  state.gateLengths = snapshot.gateLengths.map((row) => [...row]);
  state.notes = snapshot.notes.map((row) => [...row]);
  state.trackVoices = [...snapshot.trackVoices];
  state.key = snapshot.key;
  state.scale = snapshot.scale;
  state.preset = "custom";
}

function switchPatternBank(index, fromSong = false) {
  if (!Number.isInteger(index) || index < 0 || index >= PATTERN_BANK_NAMES.length || index === activePatternBank) return;
  patternBanks[activePatternBank] = capturePatternBank();
  const snapshot = patternBanks[index] || makeEmptyPatternBank();
  patternBanks[index] = snapshot;
  activePatternBank = index;
  applyPatternBankSnapshot(snapshot);
  soloTrack = null;
  currentStep = 0;
  visualEvents.length = 0;
  renderedPlayhead = -1;
  undoStack.length = 0;
  redoStack.length = 0;
  buildSequencer();
  syncControls();
  syncPatternBankUi();
  saveState();
  if (!fromSong) setStatus(`BANCO ${PATTERN_BANK_NAMES[index]} · CARGADO`);
}

function copyPatternBank() {
  const target = Number(document.querySelector("#bank-copy-target").value);
  if (!Number.isInteger(target) || target < 0 || target >= PATTERN_BANK_NAMES.length) return;
  if (target === activePatternBank) {
    setStatus("ELIGE UN BANCO DE DESTINO DISTINTO", "error");
    return;
  }
  patternBanks[activePatternBank] = capturePatternBank();
  patternBanks[target] = JSON.parse(JSON.stringify(patternBanks[activePatternBank]));
  saveState();
  setStatus(`BANCO ${PATTERN_BANK_NAMES[activePatternBank]} COPIADO A ${PATTERN_BANK_NAMES[target]}`);
}

function advanceSongBank() {
  if (!songMode || songTransitioning) return;
  songTransitioning = true;
  for (let offset = 1; offset < PATTERN_BANK_NAMES.length; offset += 1) {
    const index = (activePatternBank + offset) % PATTERN_BANK_NAMES.length;
    const snapshot = patternBanks[index];
    if (snapshot?.pattern.some((row) => row.slice(0, snapshot.stepCount).some(Boolean))) {
      switchPatternBank(index, true);
      break;
    }
  }
  songTransitioning = false;
}

function setStatus(message, kind = "ready") {
  audioStatus.textContent = message;
  audioLight.classList.toggle("error", kind === "error");
  audioLight.classList.toggle("ready", kind === "ready");
}

function noteSemitoneOffset(trackIndex, step) {
  const track = TRACKS[trackIndex];
  if (!NOTE_TRACK_IDS.has(track.id)) return 0;
  const noteIndex = state.notes[trackIndex][step];
  const degree = ((noteIndex % 7) + 7) % 7;
  const octave = Math.floor(noteIndex / 7);
  const keyDelta = (state.key - DEFAULT_KEY + 12) % 12;
  const rootShift = keyDelta > 6 ? keyDelta - 12 : keyDelta;
  return rootShift + SCALE_INTERVALS[state.scale][degree] + octave * 12;
}

function noteName(trackIndex, noteIndex) {
  const baseMidi = TRACKS[trackIndex].id === "bass" ? 33 : 57;
  const degree = ((noteIndex % 7) + 7) % 7;
  const octave = Math.floor(noteIndex / 7);
  const keyDelta = (state.key - DEFAULT_KEY + 12) % 12;
  const rootShift = keyDelta > 6 ? keyDelta - 12 : keyDelta;
  const midiNote = baseMidi + rootShift + SCALE_INTERVALS[state.scale][degree] + octave * 12;
  const pitchClass = ((midiNote % 12) + 12) % 12;
  return `${KEY_NAMES[pitchClass]}${Math.floor(midiNote / 12) - 1}`;
}

function isTrackMuted(trackIndex) {
  return state.mutes[trackIndex] || (soloTrack !== null && soloTrack !== trackIndex);
}

function syncTrackAudibilityUi() {
  TRACKS.forEach((_, trackIndex) => {
    const name = trackSoundName(trackIndex);
    const mute = document.querySelector(`[data-mute-track="${trackIndex}"]`);
    const solo = document.querySelector(`[data-solo-track="${trackIndex}"]`);
    const row = document.querySelector(`.track-row[data-track="${trackIndex}"]`);
    if (!mute || !solo || !row) return;
    mute.setAttribute("aria-label", `Silenciar pista ${name}`);
    mute.setAttribute("aria-pressed", String(state.mutes[trackIndex]));
    mute.classList.toggle("muted", state.mutes[trackIndex]);
    solo.setAttribute("aria-label", `${soloTrack === trackIndex ? "Dejar de aislar" : "Escuchar solo"} pista ${name}`);
    solo.setAttribute("aria-pressed", String(soloTrack === trackIndex));
    solo.classList.toggle("soloed", soloTrack === trackIndex);
    row.classList.toggle("is-muted", isTrackMuted(trackIndex));
    row.classList.toggle("is-solo", soloTrack === trackIndex);
  });
}

function syncTrackVoiceUi(trackIndex) {
  const row = document.querySelector(`.track-row[data-track="${trackIndex}"]`);
  const name = trackSoundName(trackIndex);
  const nameLabel = row.querySelector(".track-name");
  nameLabel.textContent = name;
  nameLabel.title = name;
  row.querySelector(".track-voice").value = state.trackVoices[trackIndex];
  row.querySelector(".track-voice").setAttribute("aria-label", `Sonido de pista ${name}`);
  row.querySelectorAll(".track-note-select").forEach((select) => {
    syncNoteSelect(select, trackIndex, Number(select.dataset.step));
  });
}

function saveState() {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    try {
      const savedState = { ...state };
      delete savedState.mutes;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
      savePatternBanks();
    } catch (error) {
      setStatus("ERROR AL GUARDAR EN ESTE DISPOSITIVO", "error");
      console.error("No se pudo guardar el proyecto en localStorage:", error);
    }
  }, 100);
}

function markCustom() {
  state.preset = "custom";
  document.querySelector("#preset").value = "custom";
}

function captureSequenceSnapshot() {
  return {
    stepCount: state.stepCount,
    pattern: state.pattern.map((row) => [...row]),
    accents: state.accents.map((row) => [...row]),
    velocities: state.velocities.map((row) => [...row]),
    probabilities: state.probabilities.map((row) => [...row]),
    ratchets: state.ratchets.map((row) => [...row]),
    gateLengths: state.gateLengths.map((row) => [...row]),
    notes: state.notes.map((row) => [...row]),
    trackVoices: [...state.trackVoices],
    key: state.key,
    scale: state.scale,
  };
}

function updateHistoryButtons() {
  document.querySelector("#undo").disabled = undoStack.length === 0;
  document.querySelector("#redo").disabled = redoStack.length === 0;
  document.querySelector("#duplicate-pattern").disabled = state.stepCount >= MAX_STEP_COUNT;
}

function syncSelectedStepEditors() {
  const { trackIndex, step } = selectedStep;
  document.querySelector("#selected-step-name").textContent =
    `${trackSoundName(trackIndex)} · PASO ${String(step + 1).padStart(2, "0")}`;
  STEP_EDITOR_CONFIG.forEach(({ selector, output, field, suffix }) => {
    const input = document.querySelector(selector);
    input.value = String(state[field][trackIndex][step]);
    document.querySelector(output).textContent = `${input.value}${suffix}`;
    input.setAttribute("aria-label", `${field === "velocities" ? "Velocidad" : field === "probabilities" ? "Probabilidad" : field === "ratchets" ? "Ratchets" : "Gate"} de ${trackSoundName(trackIndex)}, paso ${step + 1}`);
  });
}

function selectStepForEditing(trackIndex, step) {
  selectedStep = { trackIndex, step };
  syncSelectedStepEditors();
}

function updateSelectedStepValue(field, value) {
  const { trackIndex, step } = selectedStep;
  const config = STEP_EDITOR_CONFIG.find((entry) => entry.field === field);
  if (!config) return;
  const nextValue = clamp(Math.round(value), config.min, config.max);
  if (state[field][trackIndex][step] === nextValue) return;
  if (!stepEditorUndoPending) {
    pushSequenceUndo();
    stepEditorUndoPending = true;
  }
  state[field][trackIndex][step] = nextValue;
  if (field === "velocities") state.accents[trackIndex][step] = nextValue > 100;
  updateStepButton(stepButtons[trackIndex * state.stepCount + step], trackIndex, step);
  document.querySelector(config.selector).value = String(nextValue);
  document.querySelector(config.output).textContent = `${nextValue}${config.suffix}`;
  markCustom();
  saveState();
}

function finishStepEditorEdit() {
  stepEditorUndoPending = false;
}

function pushSequenceUndo() {
  undoStack.push(captureSequenceSnapshot());
  if (undoStack.length > HISTORY_LIMIT) undoStack.shift();
  redoStack.length = 0;
  updateHistoryButtons();
}

function restoreSequenceSnapshot(snapshot) {
  state.stepCount = snapshot.stepCount;
  state.pattern = snapshot.pattern.map((row) => [...row]);
  state.accents = snapshot.accents.map((row) => [...row]);
  state.velocities = snapshot.velocities.map((row) => [...row]);
  state.probabilities = snapshot.probabilities.map((row) => [...row]);
  state.ratchets = snapshot.ratchets.map((row) => [...row]);
  state.gateLengths = snapshot.gateLengths.map((row) => [...row]);
  state.notes = snapshot.notes.map((row) => [...row]);
  state.trackVoices = [...snapshot.trackVoices];
  state.key = snapshot.key;
  state.scale = snapshot.scale;
  currentStep %= state.stepCount;
  visualEvents.length = 0;
  renderedPlayhead = -1;
  buildSequencer();
  syncControls();
  markCustom();
  saveState();
}

function undoSequenceEdit() {
  if (!undoStack.length) return;
  redoStack.push(captureSequenceSnapshot());
  restoreSequenceSnapshot(undoStack.pop());
  updateHistoryButtons();
  setStatus("ÚLTIMO CAMBIO DESHECHO");
}

function redoSequenceEdit() {
  if (!redoStack.length) return;
  undoStack.push(captureSequenceSnapshot());
  restoreSequenceSnapshot(redoStack.pop());
  updateHistoryButtons();
  setStatus("CAMBIO REHECHO");
}

function updateTrackUtilityTargets() {
  const select = document.querySelector("#track-utility-target");
  if (!select) return;
  const selected = select.value;
  select.replaceChildren(...TRACKS.map((_, trackIndex) => {
    const option = document.createElement("option");
    option.value = String(trackIndex);
    option.textContent = trackSoundName(trackIndex);
    return option;
  }));
  select.value = String(TRACKS.some((_, index) => String(index) === selected) ? selected : 0);
}

function setBpm(value) {
  if (!Number.isFinite(value)) return;
  state.bpm = clamp(Math.round(value), MIN_BPM, MAX_BPM);
  document.querySelector("#bpm").value = String(state.bpm);
  document.querySelector("#bpm-number").value = String(state.bpm);
  markCustom();
  applyEngineState();
  saveState();
}

function tapTempo() {
  const now = performance.now();
  const previous = tapTimes[tapTimes.length - 1];
  if (!tapTimes.length || now - previous > 1500 || now - previous < 250) {
    tapTimes = [now];
    setStatus("TAP TEMPO · SIGUE MARCANDO");
    return;
  }
  tapTimes.push(now);
  if (tapTimes.length > 5) tapTimes.shift();
  const intervals = tapTimes.slice(1).map((time, index) => time - tapTimes[index]);
  const average = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
  setBpm(60000 / average);
  setStatus(`TAP TEMPO · ${state.bpm} BPM`);
}

function makeDriveCurve(amount) {
  const curve = new Float32Array(2048);
  const drive = 1 + amount * 18;
  const normalization = Math.tanh(drive);
  for (let index = 0; index < curve.length; index += 1) {
    const x = (index * 2) / (curve.length - 1) - 1;
    curve[index] = Math.tanh(drive * x) / normalization;
  }
  return curve;
}

function configureVoicePatchBus(engine, bus, patch) {
  const now = engine.context.currentTime;
  bus.filter.type = patch.filterType;
  bus.filter.frequency.setTargetAtTime(patch.cutoff, now, 0.012);
  bus.filter.Q.setTargetAtTime(patch.resonance, now, 0.012);
  if (bus.drive !== patch.drive) {
    bus.shaper.curve = patch.drive === 0 ? null : makeDriveCurve(patch.drive / 100);
    bus.drive = patch.drive;
  }
  bus.gain.gain.setTargetAtTime(patch.volume / 100, now, 0.012);
}

function getVoicePatchOutput(engine, name, destination, patch) {
  let voices = engine.voicePatchBuses.get(destination);
  if (!voices) {
    voices = new Map();
    engine.voicePatchBuses.set(destination, voices);
  }
  if (voices.has(name)) return voices.get(name).input;

  const { context } = engine;
  const input = context.createGain();
  const filter = context.createBiquadFilter();
  const shaper = context.createWaveShaper();
  const gain = context.createGain();
  const bus = { input, filter, shaper, gain, drive: null };
  shaper.oversample = "none";
  input.connect(filter);
  filter.connect(shaper);
  shaper.connect(gain);
  gain.connect(destination);
  configureVoicePatchBus(engine, bus, patch);
  voices.set(name, bus);
  return input;
}

function applyVoicePatch(name) {
  if (!audio) return;
  const patch = state.soundPatches[name];
  for (const voices of audio.voicePatchBuses.values()) {
    const bus = voices.get(name);
    if (bus) configureVoicePatchBus(audio, bus, patch);
  }
}

function disconnectVoicePatchBuses(engine, destination) {
  const voices = engine.voicePatchBuses.get(destination);
  if (!voices) return;
  for (const bus of voices.values()) {
    bus.input.disconnect();
    bus.filter.disconnect();
    bus.shaper.disconnect();
    bus.gain.disconnect();
  }
  engine.voicePatchBuses.delete(destination);
}

function createNoiseBuffer(context, duration = 1) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) data[index] = Math.random() * 2 - 1;
  return buffer;
}

function createCrackleBuffer(context) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * 2), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() < 0.0014 ? (Math.random() * 2 - 1) * 0.9 : 0;
  }
  return buffer;
}

function createAudioEngine(context = null) {
  if (!context) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) throw new Error("Este navegador no ofrece Web Audio API.");
    context = new AudioContext({ latencyHint: "interactive" });
  }
  const liveBus = context.createGain();
  const inputBus = context.createGain();
  const pumpGain = context.createGain();
  const masterGain = context.createGain();
  const masterFilter = context.createBiquadFilter();
  const shaper = context.createWaveShaper();
  const compressor = context.createDynamicsCompressor();
  const limiter = context.createDynamicsCompressor();
  const analyser = context.createAnalyser();
  const noiseBuffer = createNoiseBuffer(context);

  liveBus.connect(inputBus);
  inputBus.connect(pumpGain);
  pumpGain.connect(masterGain);
  masterGain.connect(masterFilter);
  masterFilter.connect(shaper);
  shaper.connect(compressor);
  compressor.connect(limiter);
  limiter.connect(analyser);
  analyser.connect(context.destination);

  masterFilter.type = "lowpass";
  masterFilter.Q.value = 0.7;
  shaper.oversample = "2x";
  compressor.threshold.value = -12;
  compressor.knee.value = 12;
  compressor.ratio.value = 3;
  compressor.attack.value = 0.003;
  compressor.release.value = 0.18;
  limiter.threshold.value = -2;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.08;
  analyser.fftSize = 128;
  analyser.smoothingTimeConstant = 0.7;

  const delaySend = context.createGain();
  const delay = context.createDelay(2.5);
  const delayFeedback = context.createGain();
  const delayWet = context.createGain();
  liveBus.connect(delaySend);
  delaySend.connect(delay);
  delay.connect(delayFeedback);
  delayFeedback.connect(delay);
  delay.connect(delayWet);
  delayWet.connect(pumpGain);

  const trackChannels = TRACKS.map(() => {
    const input = context.createGain();
    const volume = context.createGain();
    const panner = context.createStereoPanner();
    const send = context.createGain();
    input.connect(volume);
    volume.connect(panner);
    panner.connect(inputBus);
    volume.connect(send);
    send.connect(delaySend);
    return { input, volume, panner, send };
  });

  const phaserSend = context.createGain();
  const allpassA = context.createBiquadFilter();
  const allpassB = context.createBiquadFilter();
  const phaserWet = context.createGain();
  const phaserLfo = context.createOscillator();
  const phaserDepth = context.createGain();
  allpassA.type = "allpass";
  allpassA.frequency.value = 720;
  allpassA.Q.value = 0.8;
  allpassB.type = "allpass";
  allpassB.frequency.value = 1380;
  allpassB.Q.value = 0.8;
  phaserLfo.frequency.value = 0.42;
  phaserDepth.gain.value = 420;
  inputBus.connect(phaserSend);
  phaserSend.connect(allpassA);
  allpassA.connect(allpassB);
  allpassB.connect(phaserWet);
  phaserWet.connect(pumpGain);
  phaserLfo.connect(phaserDepth);
  phaserDepth.connect(allpassA.frequency);
  phaserLfo.start();

  return {
    context, liveBus, inputBus, pumpGain, masterGain, masterFilter, shaper, compressor, limiter,
    analyser, noiseBuffer, delay, delaySend, delayFeedback, delayWet,
    trackChannels,
    phaserSend, phaserWet, phaserLfo, noises: new Map(), voicePatchBuses: new Map(),
    gateNodes: new Set(), gateTimers: new Set(), offline: typeof context.startRendering === "function",
  };
}

function disconnectGateNodes(engine) {
  engine.gateTimers.forEach((timer) => window.clearTimeout(timer));
  engine.gateTimers.clear();
  engine.gateNodes.forEach((node) => node.disconnect());
  engine.gateNodes.clear();
}

let resumePending = false;

function getEngine() {
  if (!audio) audio = createAudioEngine();
  if (audio.context.state === "suspended" && !resumePending) {
    resumePending = true;
    audio.context.resume().then(() => {
      resumePending = false;
      if (audio?.context.state === "running") {
        setStatus(`MOTOR ACTIVO · ${Math.round(audio.context.sampleRate / 1000)} kHz`);
      }
    }).catch((error) => {
      resumePending = false;
      setStatus(`NO SE PUDO INICIAR EL AUDIO · ${error.message}`, "error");
      console.error("No se pudo reanudar AudioContext:", error);
    });
  }
  applyEngineState(audio);
  return audio;
}

function envelope(param, start, peak, end, attack, decay) {
  param.cancelScheduledValues(start);
  param.setValueAtTime(0.0001, start);
  param.linearRampToValueAtTime(peak, start + attack);
  param.exponentialRampToValueAtTime(Math.max(end, 0.0001), start + attack + decay);
}

function soundPatch(engine) {
  return engine.currentVoicePatch || DEFAULT_SOUND_PATCH;
}

function patchFrequency(engine, frequency) {
  const tuned = frequency * (2 ** soundPatch(engine).octave);
  return clamp(tuned, 20, engine.context.sampleRate / 2);
}

function patchNoteFrequency(engine, frequency) {
  const semitones = engine.currentPitchOffset || 0;
  const tuned = frequency * (2 ** (soundPatch(engine).octave + semitones / 12));
  return clamp(tuned, 20, engine.context.sampleRate / 2);
}

function patchDuration(engine, duration) {
  return duration * soundPatch(engine).decay / 100;
}

function patchOscillator(engine, original) {
  const selected = soundPatch(engine).oscillator;
  return selected === "original" ? original : selected;
}

function tone(engine, {
  frequency, endFrequency, type = "sine", start, duration, level, attack = 0.004,
  detune = 0, output = engine.liveBus, velocity = 1,
}) {
  const { context } = engine;
  duration = patchDuration(engine, duration);
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = patchOscillator(engine, type);
  oscillator.frequency.setValueAtTime(patchNoteFrequency(engine, frequency), start);
  if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(patchNoteFrequency(engine, endFrequency), start + duration);
  oscillator.detune.value = detune;
  envelope(gain.gain, start, level * velocity, 0.0001, attack, duration);
  oscillator.connect(gain);
  gain.connect(output);
  oscillator.start(start);
  oscillator.stop(start + duration + attack + 0.025);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
}

function noiseVoice(engine, {
  start, duration, level, highpass = 0, lowpass = 20000, attack = 0.002, bands = 1,
  output = engine.liveBus, velocity = 1,
}) {
  const { context } = engine;
  duration = patchDuration(engine, duration);
  const centerFrequency = patchFrequency(engine, lowpass);
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = engine.noiseBuffer;
  let filter;
  if (bands > 1) {
    filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(centerFrequency, start);
    filter.Q.value = 0.85;
  } else {
    filter = context.createBiquadFilter();
    filter.type = highpass ? "highpass" : "lowpass";
    filter.frequency.setValueAtTime(patchFrequency(engine, highpass || lowpass), start);
    filter.Q.value = 0.7;
  }
  envelope(gain.gain, start, level * velocity, 0.0001, attack, duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(output);
  source.start(start);
  source.stop(start + duration + attack + 0.025);
  source.onended = () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  };
}

function playFilteredStack(engine, {
  start, frequencies, duration, level, cutoffStart, cutoffEnd, detune = 0,
  output = engine.liveBus, velocity = 1, oscillatorType = "sawtooth", filterQ = 2.2,
}) {
  const { context } = engine;
  duration = patchDuration(engine, duration);
  const filter = context.createBiquadFilter();
  const voiceGain = context.createGain();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(patchFrequency(engine, cutoffStart), start);
  filter.frequency.exponentialRampToValueAtTime(patchFrequency(engine, cutoffEnd), start + duration);
  filter.Q.value = filterQ;
  envelope(voiceGain.gain, start, level * velocity, 0.0001, 0.008, duration);
  filter.connect(voiceGain);
  voiceGain.connect(output);

  const oscillators = frequencies.map((frequency, index) => {
    const oscillator = context.createOscillator();
    oscillator.type = patchOscillator(engine, oscillatorType);
    oscillator.frequency.setValueAtTime(patchNoteFrequency(engine, frequency), start);
    oscillator.detune.value = index % 2 === 0 ? -detune : detune;
    oscillator.connect(filter);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.04);
    return oscillator;
  });
  oscillators[0].onended = () => {
    oscillators.forEach((oscillator) => oscillator.disconnect());
    filter.disconnect();
    voiceGain.disconnect();
  };
}

function playBass(engine, {
  start, frequency = 55, duration = 0.34, level = 0.43, cutoffStart = 2400,
  cutoffEnd = 180, resonance = 7, output = engine.liveBus, velocity = 1,
}) {
  const { context } = engine;
  duration = patchDuration(engine, duration);
  frequency = patchNoteFrequency(engine, frequency);
  const filter = context.createBiquadFilter();
  const voiceGain = context.createGain();
  const saw = context.createOscillator();
  const sub = context.createOscillator();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(patchFrequency(engine, cutoffStart), start);
  filter.frequency.exponentialRampToValueAtTime(patchFrequency(engine, cutoffEnd), start + duration * 0.91);
  filter.Q.value = resonance;
  saw.type = patchOscillator(engine, "sawtooth");
  saw.frequency.setValueAtTime(frequency * 2, start);
  sub.type = patchOscillator(engine, "sine");
  sub.frequency.setValueAtTime(frequency, start);
  envelope(voiceGain.gain, start, level * velocity, 0.0001, 0.004, duration);
  saw.connect(filter);
  sub.connect(filter);
  filter.connect(voiceGain);
  voiceGain.connect(output);
  saw.start(start);
  sub.start(start);
  saw.stop(start + duration + 0.05);
  sub.stop(start + duration + 0.05);
  saw.onended = () => {
    saw.disconnect();
    sub.disconnect();
    filter.disconnect();
    voiceGain.disconnect();
  };
}

function triggerPump(engine, start, effects) {
  if (!effects.pump) return;
  const param = engine.pumpGain.gain;
  param.cancelScheduledValues(start);
  param.setValueAtTime(0.42, start);
  param.setTargetAtTime(1, start + 0.045, 0.11);
}

function playFmPluck(engine, { start, frequency = 330, duration = 0.38, level = 0.22, output, velocity = 1 }) {
  const { context } = engine;
  duration = patchDuration(engine, duration);
  frequency = patchNoteFrequency(engine, frequency);
  const carrier = context.createOscillator();
  const modulator = context.createOscillator();
  const modulationDepth = context.createGain();
  const voiceGain = context.createGain();
  carrier.type = patchOscillator(engine, "sine");
  carrier.frequency.setValueAtTime(frequency, start);
  modulator.type = "sine";
  modulator.frequency.setValueAtTime(frequency * 2.01, start);
  modulationDepth.gain.setValueAtTime(frequency * 0.32, start);
  modulationDepth.gain.exponentialRampToValueAtTime(0.1, start + duration * 0.65);
  envelope(voiceGain.gain, start, level * velocity, 0.0001, 0.002, duration);
  modulator.connect(modulationDepth);
  modulationDepth.connect(carrier.frequency);
  carrier.connect(voiceGain);
  voiceGain.connect(output || engine.liveBus);
  carrier.start(start);
  modulator.start(start);
  carrier.stop(start + duration + 0.04);
  modulator.stop(start + duration + 0.04);
  carrier.onended = () => {
    carrier.disconnect();
    modulator.disconnect();
    modulationDepth.disconnect();
    voiceGain.disconnect();
  };
}

function playNoiseSweep(engine, {
  start, duration, level, frequencyStart, frequencyEnd, filterType = "bandpass",
  attack = 0.08, output = engine.liveBus, velocity = 1,
}) {
  const { context } = engine;
  duration = patchDuration(engine, duration);
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = engine.noiseBuffer;
  filter.type = filterType;
  filter.frequency.setValueAtTime(patchFrequency(engine, frequencyStart), start);
  filter.frequency.exponentialRampToValueAtTime(patchFrequency(engine, frequencyEnd), start + duration);
  filter.Q.setValueAtTime(0.8, start);
  envelope(gain.gain, start, level * velocity, 0.0001, attack, duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(output);
  source.start(start);
  source.stop(start + duration + attack + 0.025);
  source.onended = () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  };
}

function playSiren(engine, { start, duration = 0.72, level = 0.13, output = engine.liveBus, velocity = 1 }) {
  const { context } = engine;
  duration = patchDuration(engine, duration);
  const oscillators = [context.createOscillator(), context.createOscillator()];
  const gains = oscillators.map(() => context.createGain());
  oscillators.forEach((oscillator, index) => {
    oscillator.type = patchOscillator(engine, "triangle");
    oscillator.frequency.setValueAtTime(patchNoteFrequency(engine, 410 + index * 9), start);
    oscillator.frequency.exponentialRampToValueAtTime(patchNoteFrequency(engine, 880 + index * 12), start + duration * 0.33);
    oscillator.frequency.exponentialRampToValueAtTime(patchNoteFrequency(engine, 420 + index * 10), start + duration * 0.68);
    oscillator.frequency.exponentialRampToValueAtTime(patchNoteFrequency(engine, 760 + index * 14), start + duration);
    envelope(gains[index].gain, start, level * velocity / 2, 0.0001, 0.018, duration);
    oscillator.connect(gains[index]);
    gains[index].connect(output);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  });
  oscillators[0].onended = () => {
    oscillators.forEach((oscillator) => oscillator.disconnect());
    gains.forEach((gain) => gain.disconnect());
  };
}

function synthesizeVoice(engine, name, {
  when, velocity = 1, output, effects = state.effects, pitchOffset = 0, gateDuration,
} = {}) {
  const start = when ?? engine.context.currentTime + 0.008;
  const patch = state.soundPatches[name] || DEFAULT_SOUND_PATCH;
  engine.currentVoicePatch = patch;
  engine.currentPitchOffset = pitchOffset;
  let destination = getVoicePatchOutput(engine, name, output || engine.liveBus, patch);
  if (Number.isFinite(gateDuration) && gateDuration > 0) {
    const gate = engine.context.createGain();
    const gateEnd = start + gateDuration;
    gate.gain.setValueAtTime(1, start);
    gate.gain.setValueAtTime(1, Math.max(start, gateEnd - 0.006));
    gate.gain.linearRampToValueAtTime(0.0001, gateEnd);
    gate.connect(destination);
    engine.gateNodes.add(gate);
    destination = gate;
    if (!engine.offline) {
      let timer;
      const cleanup = () => {
        engine.gateTimers.delete(timer);
        if (engine.context.state !== "closed" && engine.context.currentTime < gateEnd + 0.08) {
          timer = window.setTimeout(cleanup, 100);
          engine.gateTimers.add(timer);
          return;
        }
        gate.disconnect();
        engine.gateNodes.delete(gate);
      };
      timer = window.setTimeout(cleanup, Math.max(100, (gateEnd - engine.context.currentTime) * 1000 + 150));
      engine.gateTimers.add(timer);
    }
  }

  switch (name) {
    case "kick":
      tone(engine, { frequency: 150, endFrequency: 45, start, duration: 0.19, level: 0.92, velocity, output: destination });
      tone(engine, { frequency: 1200, endFrequency: 180, type: "triangle", start, duration: 0.012, level: 0.13, attack: 0.001, velocity, output: destination });
      triggerPump(engine, start, effects);
      break;
    case "kickDeep":
      tone(engine, { frequency: 96, endFrequency: 36, start, duration: 0.42, level: 0.95, velocity, output: destination });
      tone(engine, { frequency: 940, endFrequency: 100, type: "triangle", start, duration: 0.018, level: 0.16, attack: 0.001, velocity, output: destination });
      triggerPump(engine, start, effects);
      break;
    case "snare":
      noiseVoice(engine, { start, duration: 0.17, level: 0.43, bands: 2, lowpass: 1800, attack: 0.003, velocity, output: destination });
      tone(engine, { frequency: 185, endFrequency: 125, type: "triangle", start, duration: 0.11, level: 0.22, velocity, output: destination });
      break;
    case "rim":
      noiseVoice(engine, { start, duration: 0.055, level: 0.3, bands: 2, lowpass: 1900, attack: 0.001, velocity, output: destination });
      tone(engine, { frequency: 620, endFrequency: 360, type: "triangle", start, duration: 0.075, level: 0.31, attack: 0.001, velocity, output: destination });
      break;
    case "tomLow":
      tone(engine, { frequency: 155, endFrequency: 68, start, duration: 0.26, level: 0.54, velocity, output: destination });
      break;
    case "tomHigh":
      tone(engine, { frequency: 265, endFrequency: 118, start, duration: 0.19, level: 0.47, velocity, output: destination });
      break;
    case "clap":
      [0, 0.018, 0.038, 0.06].forEach((offset, index) => {
        noiseVoice(engine, {
          start: start + offset, duration: 0.09, level: 0.2 - index * 0.022,
          bands: 2, lowpass: 1100, attack: 0.001, velocity, output: destination,
        });
      });
      noiseVoice(engine, { start: start + 0.07, duration: 0.15, level: 0.25, bands: 2, lowpass: 1100, attack: 0.002, velocity, output: destination });
      break;
    case "hatClosed":
      noiseVoice(engine, { start, duration: 0.07, level: 0.19, highpass: 6800, attack: 0.001, velocity, output: destination });
      break;
    case "hatOpen":
      noiseVoice(engine, { start, duration: 0.42, level: 0.16, highpass: 5700, attack: 0.002, velocity, output: destination });
      break;
    case "shaker":
      noiseVoice(engine, { start, duration: 0.2, level: 0.25, highpass: 7200, attack: 0.001, velocity, output: destination });
      break;
    case "crash":
      noiseVoice(engine, { start, duration: 0.95, level: 0.27, highpass: 3200, attack: 0.018, velocity, output: destination });
      break;
    case "ride":
      playFilteredStack(engine, {
        frequencies: [2950, 3610, 4320, 5280, 6110], start, duration: 0.66,
        level: 0.075, cutoffStart: 10500, cutoffEnd: 5400, detune: 13,
        oscillatorType: "sine", filterQ: 0.6, velocity, output: destination,
      });
      noiseVoice(engine, { start, duration: 0.34, level: 0.045, highpass: 7600, velocity, output: destination });
      break;
    case "cowbell":
      playFilteredStack(engine, {
        frequencies: [540, 800], start, duration: 0.19, level: 0.17,
        cutoffStart: 2400, cutoffEnd: 950, detune: 1, oscillatorType: "square",
        filterQ: 0.9, velocity, output: destination,
      });
      break;
    case "bass":
      playBass(engine, { start, frequency: 55, duration: 0.34, output: destination, velocity });
      break;
    case "acidBass":
      playBass(engine, {
        start, frequency: 65.41, duration: 0.43, level: 0.44, cutoffStart: 3600,
        cutoffEnd: 140, resonance: 9, output: destination, velocity,
      });
      break;
    case "subDrop":
      tone(engine, { frequency: 130, endFrequency: 32, start, duration: 0.72, level: 0.54, velocity, output: destination });
      break;
    case "lead":
      playFilteredStack(engine, {
        frequencies: [220, 220.8], start, duration: 0.26, level: 0.29,
        cutoffStart: 3200, cutoffEnd: 650, detune: 7, velocity, output: destination,
      });
      break;
    case "chord":
      playFilteredStack(engine, {
        frequencies: [220, 261.63, 329.63, 392], start, duration: 0.29,
        level: 0.2, cutoffStart: 3600, cutoffEnd: 500, detune: 3, velocity, output: destination,
      });
      break;
    case "major7":
      playFilteredStack(engine, {
        frequencies: [220, 277.18, 329.63, 415.3], start, duration: 0.38,
        level: 0.18, cutoffStart: 4200, cutoffEnd: 620, detune: 2, velocity, output: destination,
      });
      break;
    case "minor9":
      playFilteredStack(engine, {
        frequencies: [220, 261.63, 329.63, 392, 493.88], start, duration: 0.52,
        level: 0.15, cutoffStart: 5100, cutoffEnd: 720, detune: 2.5, velocity, output: destination,
      });
      break;
    case "supersaw":
      playFilteredStack(engine, {
        frequencies: [220, 220, 220, 220, 220], start, duration: 0.4,
        level: 0.2, cutoffStart: 4800, cutoffEnd: 900, detune: 17, velocity, output: destination,
      });
      break;
    case "laser":
      tone(engine, { frequency: 920, endFrequency: 82, type: "sine", start, duration: 0.34, level: 0.42, velocity, output: destination });
      tone(engine, { frequency: 1840, endFrequency: 164, type: "triangle", start, duration: 0.22, level: 0.12, velocity, output: destination });
      break;
    case "bell":
      [ [1318, 0.17, 0.55], [1969, 0.1, 0.38], [2857, 0.055, 0.25] ].forEach(([frequency, level, duration]) => {
        tone(engine, { frequency, type: "sine", start, duration, level, attack: 0.001, velocity, output: destination });
      });
      break;
    case "reese":
      playFilteredStack(engine, {
        frequencies: [55, 55, 110, 110], start, duration: 0.52,
        level: 0.22, cutoffStart: 1100, cutoffEnd: 160, detune: 16,
        filterQ: 4, velocity, output: destination,
      });
      break;
    case "fmPluck":
      playFmPluck(engine, { start, frequency: 330, duration: 0.42, level: 0.25, velocity, output: destination });
      break;
    case "organ":
      playFilteredStack(engine, {
        frequencies: [110, 220, 330, 440], start, duration: 0.52,
        level: 0.14, cutoffStart: 3200, cutoffEnd: 1800, detune: 0.4,
        oscillatorType: "sine", filterQ: 0.7, velocity, output: destination,
      });
      break;
    case "brass":
      playFilteredStack(engine, {
        frequencies: [220, 277.18, 329.63], start, duration: 0.46,
        level: 0.21, cutoffStart: 2600, cutoffEnd: 680, detune: 4,
        filterQ: 3.4, velocity, output: destination,
      });
      break;
    case "glass":
      [[1318, 0.15, 0.58], [1976, 0.09, 0.4], [2637, 0.045, 0.29]].forEach(([frequency, level, duration]) => {
        tone(engine, { frequency, type: "sine", start, duration, level, attack: 0.001, velocity, output: destination });
      });
      break;
    case "arp":
      [220, 277.18, 329.63, 392, 523.25].forEach((frequency, index) => {
        tone(engine, {
          frequency, type: "triangle", start: start + index * 0.065, duration: 0.19,
          level: 0.12, attack: 0.002, velocity, output: destination,
        });
      });
      break;
    case "vocal":
      playFilteredStack(engine, {
        frequencies: [220, 277.18, 329.63, 440], start, duration: 0.57,
        level: 0.16, cutoffStart: 1700, cutoffEnd: 520, detune: 1.5,
        filterQ: 5.2, velocity, output: destination,
      });
      break;
    case "pulseLead":
      playFilteredStack(engine, {
        frequencies: [220, 330], start, duration: 0.36,
        level: 0.18, cutoffStart: 2600, cutoffEnd: 730, detune: 2,
        oscillatorType: "square", filterQ: 5.5, velocity, output: destination,
      });
      break;
    case "deepLead":
      playFilteredStack(engine, {
        frequencies: [110, 110.6], start, duration: 0.44, level: 0.24,
        cutoffStart: 1450, cutoffEnd: 320, detune: 8, filterQ: 3.2,
        velocity, output: destination,
      });
      break;
    case "subPulse":
      playBass(engine, {
        start, frequency: 82.41, duration: 0.5, level: 0.38,
        cutoffStart: 1350, cutoffEnd: 95, resonance: 6,
        output: destination, velocity,
      });
      break;
    case "fmBass":
      playFmPluck(engine, {
        start, frequency: 82.41, duration: 0.48, level: 0.25,
        output: destination, velocity,
      });
      break;
    case "softKeys":
      [[164.81, 0.18, 0.62], [329.63, 0.075, 0.42], [494.45, 0.035, 0.28]].forEach(([frequency, level, duration]) => {
        tone(engine, { frequency, type: "sine", start, duration, level, attack: 0.003, velocity, output: destination });
      });
      break;
    case "lowArp":
      [110, 130.81, 146.83, 164.81, 220].forEach((frequency, index) => {
        tone(engine, {
          frequency, type: "triangle", start: start + index * 0.065, duration: 0.2,
          level: 0.13, attack: 0.002, velocity, output: destination,
        });
      });
      break;
    case "warmPad":
      playFilteredStack(engine, {
        frequencies: [130.81, 155.56, 196, 233.08], start, duration: 1.2,
        level: 0.11, cutoffStart: 1500, cutoffEnd: 620, detune: 2.2,
        filterQ: 1.2, velocity, output: destination,
      });
      break;
    case "analogSquare":
      playFilteredStack(engine, {
        frequencies: [110, 165], start, duration: 0.38, level: 0.18,
        cutoffStart: 1550, cutoffEnd: 440, detune: 1.5,
        oscillatorType: "square", filterQ: 4.5, velocity, output: destination,
      });
      break;
    case "deepChord":
      playFilteredStack(engine, {
        frequencies: [130.81, 155.56, 196, 233.08], start, duration: 0.34,
        level: 0.17, cutoffStart: 2200, cutoffEnd: 520, detune: 1.8,
        filterQ: 2.6, velocity, output: destination,
      });
      break;
    case "impact":
      tone(engine, { frequency: 105, endFrequency: 32, start, duration: 0.68, level: 0.72, velocity, output: destination });
      noiseVoice(engine, { start, duration: 0.28, level: 0.21, lowpass: 620, attack: 0.004, velocity, output: destination });
      triggerPump(engine, start, effects);
      break;
    case "reverse":
      playNoiseSweep(engine, {
        start, duration: 0.88, level: 0.25, frequencyStart: 9200, frequencyEnd: 220,
        filterType: "bandpass", attack: 0.2, velocity, output: destination,
      });
      break;
    case "downlifter":
      playNoiseSweep(engine, {
        start, duration: 0.78, level: 0.23, frequencyStart: 7600, frequencyEnd: 170,
        filterType: "lowpass", attack: 0.015, velocity, output: destination,
      });
      break;
    case "zap":
      tone(engine, { frequency: 1450, endFrequency: 48, start, duration: 0.31, level: 0.43, velocity, output: destination });
      tone(engine, { frequency: 2175, endFrequency: 96, type: "triangle", start, duration: 0.18, level: 0.13, velocity, output: destination });
      break;
    case "siren":
      playSiren(engine, { start, duration: 0.72, level: 0.15, velocity, output: destination });
      break;
    case "stutter":
      for (let index = 0; index < 8; index += 1) {
        noiseVoice(engine, {
          start: start + index * 0.048, duration: 0.027, level: 0.19 - index * 0.012,
          highpass: 4300 + index * 350, attack: 0.001, velocity, output: destination,
        });
      }
      break;
    case "vinylStop":
      tone(engine, { frequency: 420, endFrequency: 48, type: "sawtooth", start, duration: 0.52, level: 0.24, velocity, output: destination });
      noiseVoice(engine, { start, duration: 0.18, level: 0.09, highpass: 5100, velocity, output: destination });
      break;
    case "metalHit":
      playFilteredStack(engine, {
        frequencies: [587, 941, 1547, 2179], start, duration: 0.62,
        level: 0.12, cutoffStart: 5200, cutoffEnd: 1500, detune: 7,
        oscillatorType: "sine", filterQ: 0.8, velocity, output: destination,
      });
      break;
    case "sweep": {
      playNoiseSweep(engine, {
        start, duration: 0.9, level: 0.2, frequencyStart: 250, frequencyEnd: 9000,
        filterType: "bandpass", attack: 0.1, velocity, output: destination,
      });
      break;
    }
    case "burst":
      noiseVoice(engine, { start, duration: 0.28, level: 0.28, highpass: 950, attack: 0.002, velocity, output: destination });
      break;
    default:
      throw new Error(`Voz de síntesis desconocida: ${name}`);
  }
}

function playVoice(name, options = {}) {
  if (!audio || audio.context.state === "suspended") getEngine();
  const engine = audio;
  synthesizeVoice(engine, name, options);
  if (options.when === undefined) {
    setStatus(`MOTOR ACTIVO · ${Math.round(engine.context.sampleRate / 1000)} kHz`);
    animateMeter();
  }
}

function createNoiseTexture(engine, name) {
  const { context } = engine;
  const mix = context.createGain();
  const sources = [];
  mix.gain.value = 0;
  mix.connect(engine.liveBus);

  if (name === "space") {
    [55, 55.8].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index === 0 ? -5 : 5;
      gain.gain.value = 0.12;
      oscillator.connect(gain);
      gain.connect(mix);
      oscillator.start();
      sources.push(oscillator);
    });
  } else {
    const noise = context.createBufferSource();
    const filter = context.createBiquadFilter();
    noise.buffer = name === "vinyl" ? createCrackleBuffer(context) : engine.noiseBuffer;
    noise.loop = true;
    if (name === "vinyl") {
      filter.type = "lowpass";
      filter.frequency.value = 4200;
      mix.gain.value = 0.8;
    } else if (name === "tape") {
      filter.type = "lowpass";
      filter.frequency.value = 360;
      filter.Q.value = 0.5;
      mix.gain.value = 0.52;
    } else {
      filter.type = "highpass";
      filter.frequency.value = 900;
      filter.Q.value = 0.65;
      mix.gain.value = 0.48;
    }
    noise.connect(filter);
    filter.connect(mix);
    noise.start();
    sources.push(noise);
  }

  return { mix, sources };
}

function updateNoiseLayers(engine = audio, sourceState = state) {
  if (!engine) return;
  const active = Object.values(sourceState.noise.textures).filter(Boolean).length;
  const crossfadeLevel = active ? (sourceState.noise.level / 100) * (0.48 / Math.sqrt(active)) : 0;
  for (const [name, enabled] of Object.entries(sourceState.noise.textures)) {
    if (enabled && !engine.noises.has(name)) engine.noises.set(name, createNoiseTexture(engine, name));
    const layer = engine.noises.get(name);
    if (layer) layer.mix.gain.setTargetAtTime(enabled ? crossfadeLevel : 0, engine.context.currentTime, 0.035);
  }
}

function applyEngineState(engine = audio, sourceState = state) {
  if (!engine) return;
  const now = engine.context.currentTime;
  engine.masterGain.gain.setTargetAtTime(sourceState.master.volume / 100, now, 0.015);
  engine.masterFilter.frequency.setTargetAtTime(sourceState.master.cutoff, now, 0.015);
  engine.masterFilter.Q.setTargetAtTime(sourceState.master.resonance, now, 0.015);
  engine.shaper.curve = sourceState.master.drive === 0 ? null : makeDriveCurve(sourceState.master.drive / 100);
  engine.delay.delayTime.setTargetAtTime(clamp((60 / sourceState.bpm) * sourceState.effects.division, 0.02, 2.4), now, 0.02);
  engine.delayFeedback.gain.setTargetAtTime(0.24, now, 0.02);
  engine.delaySend.gain.setTargetAtTime(sourceState.effects.delay / 100, now, 0.02);
  engine.delayWet.gain.setTargetAtTime(sourceState.effects.delay / 100, now, 0.02);
  engine.phaserSend.gain.setTargetAtTime(sourceState.effects.phaser / 100 * 0.72, now, 0.02);
  engine.phaserWet.gain.setTargetAtTime(sourceState.effects.phaser / 100 * 0.5, now, 0.02);
  applyTrackMixer(engine, sourceState, now);
  updateNoiseLayers(engine, sourceState);
}

function applyTrackMixer(engine, sourceState = state, now = engine.context.currentTime) {
  engine.trackChannels.forEach((channel, index) => {
    const mix = sourceState.trackMix[index];
    channel.volume.gain.setTargetAtTime(mix.volume / 100, now, 0.015);
    channel.panner.pan.setTargetAtTime(mix.pan / 100, now, 0.015);
    channel.send.gain.setTargetAtTime(mix.delaySend / 100, now, 0.015);
  });
}

function ensureScheduler() {
  if (schedulerTimer || (!playing && !loopActive)) return;
  const engine = getEngine();
  runBus = engine.context.createGain();
  runBus.gain.value = 1;
  runBus.connect(engine.liveBus);
  trackRunBuses = engine.trackChannels.map((channel) => {
    const bus = engine.context.createGain();
    bus.connect(channel.input);
    return bus;
  });
  nextStepTime = engine.context.currentTime + 0.045;
  currentStep = 0;
  schedulerTimer = window.setInterval(scheduleLookahead, SCHEDULER_INTERVAL_MS);
  animateMeter();
}

function scheduleLookahead() {
  if (!audio || !runBus || (!playing && !loopActive)) return;
  const { context } = audio;
  while (nextStepTime < context.currentTime + LOOKAHEAD_SECONDS) {
    const stepDuration = 60 / state.bpm / 4;
    const step = currentStep;
    const eventTime = nextStepTime + (step % 2 ? stepDuration * state.swing / 100 : 0);

    if (playing) {
      TRACKS.forEach((track, trackIndex) => {
        const swingRatio = state.swing / 100;
        const stepSpan = stepDuration * (step % 2 ? 1 - swingRatio : 1 + swingRatio);
        schedulePatternVoice(audio, trackIndex, step, eventTime, stepSpan, trackRunBuses[trackIndex]);
      });
      visualEvents.push({ time: eventTime, step });
    }

    if (loopActive) scheduleLoopStep(step, eventTime, runBus, audio);
    nextStepTime += stepDuration;
    currentStep = (currentStep + 1) % state.stepCount;
    if (playing && currentStep === 0) advanceSongBank();
  }
  if (!animationFrame) animationFrame = window.requestAnimationFrame(updatePlayhead);
}

function schedulePatternVoice(engine, trackIndex, step, when, stepSpan, output) {
  if (isTrackMuted(trackIndex) || !state.pattern[trackIndex][step]) return;
  const probability = state.probabilities[trackIndex][step];
  if (Math.random() * 100 >= probability) return;

  const ratchets = state.ratchets[trackIndex][step];
  const substepDuration = stepSpan / ratchets;
  const velocity = state.velocities[trackIndex][step] / 100;
  const gate = state.gateLengths[trackIndex][step] / 100;
  for (let hit = 0; hit < ratchets; hit += 1) {
    synthesizeVoice(engine, state.trackVoices[trackIndex], {
      when: when + hit * substepDuration,
      velocity,
      output,
      pitchOffset: noteSemitoneOffset(trackIndex, step),
      gateDuration: gate < 1 ? substepDuration * gate : undefined,
    });
  }
}

function scheduleLoopStep(step, when, output, engine) {
  const barStep = step % 16;
  if (barStep % 4 === 0) synthesizeVoice(engine, "kick", { when, velocity: 0.78, output });
  if ([0, 3, 6, 8, 11, 14].includes(barStep)) synthesizeVoice(engine, "bass", { when, velocity: 0.72, output });
  if ([2, 6, 10, 14].includes(barStep)) synthesizeVoice(engine, "hatClosed", { when, velocity: 0.66, output });
  if (barStep === 8) synthesizeVoice(engine, "chord", { when, velocity: 0.5, output });
}

function updatePlayhead() {
  animationFrame = 0;
  if (!audio) return;
  const now = audio.context.currentTime;
  while (visualEvents.length && visualEvents[0].time <= now) {
    renderPlayhead(visualEvents.shift().step);
  }
  if (schedulerTimer || visualEvents.length) animationFrame = window.requestAnimationFrame(updatePlayhead);
}

function renderPlayhead(step) {
  if (step === renderedPlayhead) return;
  for (let trackIndex = 0; trackIndex < TRACKS.length; trackIndex += 1) {
    if (renderedPlayhead >= 0) stepButtons[trackIndex * state.stepCount + renderedPlayhead].classList.remove("playhead");
    if (step >= 0) stepButtons[trackIndex * state.stepCount + step].classList.add("playhead");
  }
  renderedPlayhead = step;
}

function startTransport() {
  if (playing) return;
  getEngine();
  playing = true;
  document.querySelector("#play-toggle").setAttribute("aria-pressed", "true");
  document.querySelector("#play-toggle").classList.add("is-playing");
  setStatus("SECUENCIADOR EN MARCHA");
  ensureScheduler();
}

function stopTransport() {
  playing = false;
  loopActive = false;
  window.clearInterval(schedulerTimer);
  schedulerTimer = 0;
  if (audio) disconnectGateNodes(audio);
  if (audio) {
    trackRunBuses.forEach((bus) => {
      disconnectVoicePatchBuses(audio, bus);
      bus.disconnect();
    });
  }
  trackRunBuses = [];
  if (runBus) {
    if (audio) disconnectVoicePatchBuses(audio, runBus);
    runBus.disconnect();
    runBus = null;
  }
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  visualEvents.length = 0;
  renderPlayhead(-1);
  document.querySelector("#play-toggle").setAttribute("aria-pressed", "false");
  document.querySelector("#play-toggle").classList.remove("is-playing");
  document.querySelector("#loop-pad").setAttribute("aria-pressed", "false");
  document.querySelector("#loop-state").textContent = "1 BAR · OFF";
  if (audio) setStatus("TRANSPORTE DETENIDO");
}

function toggleLoopPad() {
  getEngine();
  loopActive = !loopActive;
  const button = document.querySelector("#loop-pad");
  button.setAttribute("aria-pressed", String(loopActive));
  document.querySelector("#loop-state").textContent = loopActive ? "1 BAR · ON" : "1 BAR · OFF";
  if (loopActive) ensureScheduler();
  else if (!playing) stopTransport();
}

function syncNoteSelect(select, trackIndex, step) {
  const tabIndex = select.tabIndex;
  const options = [];
  for (let noteIndex = NOTE_INDEX_MIN; noteIndex <= NOTE_INDEX_MAX; noteIndex += 1) {
    const option = document.createElement("option");
    option.value = String(noteIndex);
    option.textContent = noteName(trackIndex, noteIndex);
    options.push(option);
  }
  select.replaceChildren(...options);
  select.value = String(state.notes[trackIndex][step]);
  select.tabIndex = tabIndex;
  select.setAttribute("aria-label", `Nota de ${trackSoundName(trackIndex)}, paso ${step + 1}`);
}

function syncNoteControls() {
  document.querySelectorAll(".track-note-select").forEach((select) => {
    syncNoteSelect(select, Number(select.dataset.track), Number(select.dataset.step));
  });
  document.querySelectorAll(".track-note-label").forEach((label) => {
    label.textContent = `NOTAS · ${KEY_NAMES[state.key]} ${SCALE_NAMES[state.scale]}`;
  });
}

function setRovingStepButton(button) {
  stepButtons.forEach((candidate) => {
    candidate.tabIndex = candidate === button ? 0 : -1;
  });
}

function handleStepButtonKeydown(event, trackIndex, step, button) {
  let nextTrack = trackIndex;
  let nextStep = step;
  switch (event.key) {
    case "ArrowLeft":
      nextStep = Math.max(0, step - 1);
      break;
    case "ArrowRight":
      nextStep = Math.min(state.stepCount - 1, step + 1);
      break;
    case "ArrowUp":
      nextTrack = Math.max(0, trackIndex - 1);
      break;
    case "ArrowDown":
      nextTrack = Math.min(TRACKS.length - 1, trackIndex + 1);
      break;
    case "Enter":
    case " ":
      if (!event.repeat) {
        event.preventDefault();
        if (event.shiftKey) toggleAccent(trackIndex, step, button);
        else toggleStep(trackIndex, step, button);
      }
      return;
    default:
      return;
  }

  event.preventDefault();
  if (nextTrack === trackIndex && nextStep === step) return;
  const target = stepButtons[nextTrack * state.stepCount + nextStep];
  if (!target) return;
  button.tabIndex = -1;
  target.tabIndex = 0;
  target.focus();
}

function handleNoteSelectKeydown(event, trackIndex, step, select) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const direction = event.key === "ArrowLeft" ? -1 : 1;
  const nextStep = clamp(step + direction, 0, state.stepCount - 1);
  if (nextStep === step) return;
  const target = document.querySelector(
    `.track-note-select[data-track="${trackIndex}"][data-step="${nextStep}"]`,
  );
  if (!target) return;
  select.tabIndex = -1;
  target.tabIndex = 0;
  target.focus();
}

function buildSequencer() {
  const root = document.querySelector("#sequencer");
  selectedStep.trackIndex = clamp(selectedStep.trackIndex, 0, TRACKS.length - 1);
  selectedStep.step = clamp(selectedStep.step, 0, state.stepCount - 1);
  stepButtons.length = 0;
  root.replaceChildren();
  root.style.setProperty("--step-count", String(state.stepCount));
  root.style.minWidth = `${262 + state.stepCount * 48}px`;
  root.setAttribute("aria-rowcount", String(TRACKS.length + 1));
  root.setAttribute("aria-colcount", String(state.stepCount + 2));
  const heading = document.createElement("div");
  heading.className = "step-header";
  heading.setAttribute("role", "row");
  heading.setAttribute("aria-rowindex", "1");
  heading.innerHTML = '<div class="step-header-label">PISTA / M / S</div><div class="step-header-voice">SONIDO</div>';
  heading.querySelector(".step-header-label").setAttribute("role", "columnheader");
  heading.querySelector(".step-header-label").setAttribute("aria-colindex", "1");
  heading.querySelector(".step-header-voice").setAttribute("role", "columnheader");
  heading.querySelector(".step-header-voice").setAttribute("aria-colindex", "2");
  const numbers = document.createElement("div");
  numbers.className = "step-grid step-numbers";
  numbers.setAttribute("role", "presentation");
  for (let step = 0; step < state.stepCount; step += 1) {
    const number = document.createElement("span");
    number.className = `step-number${step % 4 === 0 ? " beat-start" : ""}`;
    number.textContent = String(step + 1).padStart(2, "0");
    number.setAttribute("role", "columnheader");
    number.setAttribute("aria-colindex", String(step + 3));
    numbers.append(number);
  }
  heading.append(numbers);
  root.append(heading);

  TRACKS.forEach((track, trackIndex) => {
    const row = document.createElement("div");
    row.className = "track-row";
    row.dataset.track = String(trackIndex);
    if (NOTE_TRACK_IDS.has(track.id)) row.classList.add("has-note-row");
    row.setAttribute("role", "row");
    row.setAttribute("aria-rowindex", String(trackIndex + 2));
    const control = document.createElement("div");
    control.className = "track-control";
    control.setAttribute("role", "rowheader");
    control.setAttribute("aria-colindex", "1");
    const name = document.createElement("span");
    name.className = `track-name ${track.color}`;
    name.textContent = trackSoundName(trackIndex);
    name.title = name.textContent;
    const mute = document.createElement("button");
    mute.type = "button";
    mute.className = "mute-button";
    mute.dataset.muteTrack = String(trackIndex);
    mute.textContent = "M";
    mute.setAttribute("aria-label", `Silenciar pista ${name.textContent}`);
    mute.setAttribute("aria-pressed", String(state.mutes[trackIndex]));
    mute.addEventListener("click", () => {
      state.mutes[trackIndex] = !state.mutes[trackIndex];
      syncTrackAudibilityUi();
      setStatus(`${state.mutes[trackIndex] ? "MUTE" : "UNMUTE"} · ${trackSoundName(trackIndex)}`);
    });
    mute.classList.toggle("muted", state.mutes[trackIndex]);
    const solo = document.createElement("button");
    solo.type = "button";
    solo.className = "solo-button";
    solo.dataset.soloTrack = String(trackIndex);
    solo.textContent = "S";
    solo.setAttribute("aria-label", `Escuchar solo pista ${name.textContent}`);
    solo.setAttribute("aria-pressed", "false");
    solo.addEventListener("click", () => {
      soloTrack = soloTrack === trackIndex ? null : trackIndex;
      syncTrackAudibilityUi();
      setStatus(soloTrack === trackIndex ? `SOLO · ${trackSoundName(trackIndex)}` : "SOLO DESACTIVADO");
    });
    control.append(name, mute, solo);

    const voiceCell = document.createElement("div");
    voiceCell.className = "track-voice-cell";
    voiceCell.setAttribute("role", "gridcell");
    voiceCell.setAttribute("aria-colindex", "2");
    const voiceSelect = document.createElement("select");
    voiceSelect.className = "track-voice";
    voiceSelect.setAttribute("aria-label", `Sonido de pista ${name.textContent}`);
    Object.entries(PAD_BANKS).forEach(([bankName, pads]) => {
      const group = document.createElement("optgroup");
      group.label = PAD_BANK_LABELS[bankName];
      const options = bankName === "core" ? [...pads, ...TRACK_EXTRA_VOICES] : pads;
      options.forEach((pad) => {
        const option = document.createElement("option");
        option.value = pad.voice;
        option.textContent = pad.name;
        group.append(option);
      });
      voiceSelect.append(group);
    });
    voiceSelect.value = state.trackVoices[trackIndex];
    voiceCell.append(voiceSelect);
    voiceSelect.addEventListener("change", () => {
      pushSequenceUndo();
      state.trackVoices[trackIndex] = voiceSelect.value;
      syncTrackVoiceUi(trackIndex);
      for (let step = 0; step < state.stepCount; step += 1) {
        updateStepButton(stepButtons[trackIndex * state.stepCount + step], trackIndex, step);
      }
      syncSelectedStepEditors();
      syncTrackMixer();
      syncTrackAudibilityUi();
      updateTrackUtilityTargets();
      markCustom();
      saveState();
    });

    const grid = document.createElement("div");
    grid.className = "step-grid";
    grid.setAttribute("role", "presentation");
    for (let step = 0; step < state.stepCount; step += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `step-button ${track.color}`;
      if (step % 4 === 0) button.classList.add("beat-start");
      button.dataset.track = String(trackIndex);
      button.dataset.step = String(step);
      button.setAttribute("role", "gridcell");
      button.setAttribute("aria-colindex", String(step + 3));
      button.tabIndex = stepButtons.length === 0 ? 0 : -1;
      button.addEventListener("pointerdown", (event) => {
        setRovingStepButton(button);
        selectStepForEditing(trackIndex, step);
        button.setPointerCapture?.(event.pointerId);
        const pointerId = event.pointerId;
        let longPressTriggered = false;
        const longPressTimer = window.setTimeout(() => {
          longPressTriggered = true;
          toggleAccent(trackIndex, step, button);
        }, 450);
        const release = (releaseEvent) => {
          if (releaseEvent.pointerId !== pointerId) return;
          button.removeEventListener("pointerup", release);
          button.removeEventListener("pointercancel", release);
          window.clearTimeout(longPressTimer);
          if (releaseEvent.type === "pointerup" && !longPressTriggered) toggleStep(trackIndex, step, button);
        };
        button.addEventListener("pointerup", release);
        button.addEventListener("pointercancel", release);
      });
      button.addEventListener("focus", () => {
        setRovingStepButton(button);
        selectStepForEditing(trackIndex, step);
      });
      button.addEventListener("keydown", (event) => handleStepButtonKeydown(event, trackIndex, step, button));
      stepButtons.push(button);
      grid.append(button);
      updateStepButton(button, trackIndex, step);
    }
    row.append(control, voiceCell, grid);
    if (NOTE_TRACK_IDS.has(track.id)) {
      const noteLabel = document.createElement("div");
      noteLabel.className = "track-note-label";
      noteLabel.setAttribute("aria-hidden", "true");
      const noteGrid = document.createElement("div");
      noteGrid.className = "step-grid track-note-grid";
      noteGrid.setAttribute("role", "presentation");
      for (let step = 0; step < state.stepCount; step += 1) {
        const cell = document.createElement("div");
        cell.className = "track-note-cell";
        const select = document.createElement("select");
        select.className = "track-note-select";
        select.dataset.track = String(trackIndex);
        select.dataset.step = String(step);
        select.tabIndex = step === 0 ? 0 : -1;
        syncNoteSelect(select, trackIndex, step);
        select.addEventListener("change", () => {
          pushSequenceUndo();
          state.notes[trackIndex][step] = Number(select.value);
          markCustom();
          saveState();
        });
        select.addEventListener("focus", () => {
          selectStepForEditing(trackIndex, step);
          document.querySelectorAll(`.track-note-select[data-track="${trackIndex}"]`).forEach((candidate) => {
            candidate.tabIndex = candidate === select ? 0 : -1;
          });
        });
        select.addEventListener("keydown", (event) => {
          handleNoteSelectKeydown(event, trackIndex, step, select);
        });
        cell.append(select);
        noteGrid.append(cell);
      }
      row.append(noteLabel, noteGrid);
    }
    root.append(row);
  });
  syncNoteControls();
  syncTrackAudibilityUi();
  updateTrackUtilityTargets();
  syncSelectedStepEditors();
}

function toggleStep(trackIndex, step, button) {
  pushSequenceUndo();
  if (accentMode) {
    state.accents[trackIndex][step] = !state.accents[trackIndex][step];
    state.velocities[trackIndex][step] = state.accents[trackIndex][step] ? MAX_VELOCITY : 100;
    syncSelectedStepEditors();
  } else {
    state.pattern[trackIndex][step] = !state.pattern[trackIndex][step];
  }
  updateStepButton(button, trackIndex, step);
  markCustom();
  saveState();
}

function toggleAccent(trackIndex, step, button) {
  pushSequenceUndo();
  state.accents[trackIndex][step] = !state.accents[trackIndex][step];
  state.velocities[trackIndex][step] = state.accents[trackIndex][step] ? MAX_VELOCITY : 100;
  updateStepButton(button, trackIndex, step);
  syncSelectedStepEditors();
  markCustom();
  saveState();
}

function updateStepButton(button, trackIndex, step) {
  button.classList.toggle("active", state.pattern[trackIndex][step]);
  button.classList.toggle("accent", state.accents[trackIndex][step]);
  button.setAttribute("aria-pressed", String(state.pattern[trackIndex][step]));
  button.setAttribute("aria-label", `${trackSoundName(trackIndex)}, paso ${step + 1}${state.pattern[trackIndex][step] ? ", activo" : ", inactivo"}, velocidad ${state.velocities[trackIndex][step]} de 128, probabilidad ${state.probabilities[trackIndex][step]}%, ${state.ratchets[trackIndex][step]} golpes, gate ${state.gateLengths[trackIndex][step]}%${state.accents[trackIndex][step] ? ", acento" : ""}`);
}

function applyTrackUtility() {
  const trackIndex = Number(document.querySelector("#track-utility-target").value);
  const action = document.querySelector("#track-utility-action").value;
  if (!Number.isInteger(trackIndex) || trackIndex < 0 || trackIndex >= TRACKS.length) return;

  if (action === "copy") {
    trackClipboard = {
      pattern: [...state.pattern[trackIndex]],
      accents: [...state.accents[trackIndex]],
      velocities: [...state.velocities[trackIndex]],
      probabilities: [...state.probabilities[trackIndex]],
      ratchets: [...state.ratchets[trackIndex]],
      gateLengths: [...state.gateLengths[trackIndex]],
      notes: [...state.notes[trackIndex]],
    };
    setStatus(`COPIADA · ${trackSoundName(trackIndex)}`);
    return;
  }
  if (action === "paste" && !trackClipboard) {
    setStatus("COPIA UNA PISTA ANTES DE PEGAR", "error");
    return;
  }

  pushSequenceUndo();
  if (action === "clear") {
    state.pattern[trackIndex].fill(false);
    state.accents[trackIndex].fill(false);
    state.velocities[trackIndex].fill(100);
    state.probabilities[trackIndex].fill(100);
    state.ratchets[trackIndex].fill(1);
    state.gateLengths[trackIndex].fill(100);
    state.notes[trackIndex].fill(0);
  } else if (action === "paste") {
    state.pattern[trackIndex] = [...trackClipboard.pattern];
    state.accents[trackIndex] = [...trackClipboard.accents];
    state.velocities[trackIndex] = [...trackClipboard.velocities];
    state.probabilities[trackIndex] = [...trackClipboard.probabilities];
    state.ratchets[trackIndex] = [...trackClipboard.ratchets];
    state.gateLengths[trackIndex] = [...trackClipboard.gateLengths];
    state.notes[trackIndex] = [...trackClipboard.notes];
  } else if (action === "shift-left" || action === "shift-right") {
    // Circular shifting keeps the step sequence continuous at the pattern boundary.
    [
      state.pattern[trackIndex], state.accents[trackIndex], state.velocities[trackIndex],
      state.probabilities[trackIndex], state.ratchets[trackIndex], state.gateLengths[trackIndex],
      state.notes[trackIndex],
    ].forEach((row) => {
      const activeSteps = row.slice(0, state.stepCount);
      const shifted = action === "shift-left"
        ? [...activeSteps.slice(1), activeSteps[0]]
        : [activeSteps[activeSteps.length - 1], ...activeSteps.slice(0, -1)];
      row.splice(0, state.stepCount, ...shifted);
    });
  }
  for (let step = 0; step < state.stepCount; step += 1) {
    updateStepButton(stepButtons[trackIndex * state.stepCount + step], trackIndex, step);
  }
  document.querySelectorAll(`.track-note-select[data-track="${trackIndex}"]`).forEach((select) => {
    syncNoteSelect(select, trackIndex, Number(select.dataset.step));
  });
  syncSelectedStepEditors();
  markCustom();
  saveState();
  setStatus(`PISTA ACTUALIZADA · ${trackSoundName(trackIndex)}`);
}

function duplicatePattern() {
  if (state.stepCount >= MAX_STEP_COUNT) return;
  pushSequenceUndo();
  const previousLength = state.stepCount;
  for (const matrix of [
    state.pattern, state.accents, state.velocities, state.probabilities,
    state.ratchets, state.gateLengths, state.notes,
  ]) {
    matrix.forEach((row) => {
      for (let step = 0; step < previousLength; step += 1) {
        row[previousLength + step] = row[step];
      }
    });
  }
  state.stepCount = previousLength * 2;
  currentStep %= state.stepCount;
  visualEvents.length = 0;
  renderedPlayhead = -1;
  buildSequencer();
  syncControls();
  markCustom();
  saveState();
  setStatus(`PATRÓN DUPLICADO · ${state.stepCount} PASOS`);
}

function randomizePattern() {
  const randomizeTrackSounds = document.querySelector("#randomize-sounds").checked;
  const probabilities = {
    kick: (step) => [0, 8].includes(step % 16) ? 0.94 : [4, 12].includes(step % 16) ? 0.82 : 0.035,
    snare: (step) => [4, 12].includes(step % 16) ? 0.82 : 0.025,
    clap: (step) => [4, 12].includes(step % 16) ? 0.38 : 0.012,
    closedHat: (step) => step % 2 === 0 ? 0.78 : 0.34,
    openHat: (step) => [6, 14].includes(step % 16) ? 0.55 : 0.025,
    bass: (step) => [3, 7, 11, 15].includes(step % 16) ? 0.62 : [0, 4, 8, 12].includes(step % 16) ? 0.42 : 0.09,
    stab: (step) => [2, 6, 10, 14].includes(step % 16) ? 0.36 : 0.025,
    fx: (step) => step % 16 === 15 ? 0.4 : 0.012,
  };
  pushSequenceUndo();
  if (randomizeTrackSounds) {
    const voices = [...AVAILABLE_VOICES];
    state.trackVoices = state.trackVoices.map((currentVoice) => {
      const alternatives = voices.filter((voice) => voice !== currentVoice);
      return alternatives[Math.floor(Math.random() * alternatives.length)];
    });
    TRACKS.forEach((_, trackIndex) => syncTrackVoiceUi(trackIndex));
    syncTrackMixer();
    syncTrackAudibilityUi();
    updateTrackUtilityTargets();
  }
  state.pattern = TRACKS.map((track) => Array.from({ length: MAX_STEP_COUNT }, (_, step) =>
    step < state.stepCount && Math.random() < probabilities[track.id](step)));
  state.accents = TRACKS.map((track, trackIndex) => Array.from({ length: MAX_STEP_COUNT }, (_, step) =>
    state.pattern[trackIndex][step] && Math.random() < (track.id === "kick" && step % 4 === 0 ? 0.3 : 0.08)));
  state.velocities = state.accents.map((row) => row.map((accent) => accent ? MAX_VELOCITY : 100));
  state.probabilities = makeStepValues(100);
  state.ratchets = makeStepValues(1);
  state.gateLengths = makeStepValues(100);
  stepButtons.forEach((button) => updateStepButton(button, Number(button.dataset.track), Number(button.dataset.step)));
  syncSelectedStepEditors();
  markCustom();
  saveState();
  setStatus(`${randomizeTrackSounds ? "PATRÓN + SONIDOS ALEATORIOS" : "PATRÓN ALEATORIO"} · ${state.stepCount} PASOS`);
}

function setStepCount(value) {
  const stepCount = Number(value);
  if (!STEP_LENGTHS.includes(stepCount) || stepCount === state.stepCount) return;
  pushSequenceUndo();
  state.stepCount = stepCount;
  currentStep %= stepCount;
  visualEvents.length = 0;
  renderedPlayhead = -1;
  buildSequencer();
  syncControls();
  markCustom();
  saveState();
  setStatus(`SECUENCIADOR · ${stepCount} PASOS`);
}

function renderPadBank() {
  const bank = PAD_BANKS[state.padBank] ? state.padBank : "core";
  state.padBank = bank;
  document.querySelectorAll(".pad-bank-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.bank === bank));
    button.classList.toggle("is-active", button.dataset.bank === bank);
  });
  document.querySelectorAll(".live-pad").forEach((button, index) => {
    const pad = PAD_BANKS[bank][index];
    button.dataset.sound = pad.voice;
    button.className = `live-pad ${pad.color}${pad.voice === state.selectedVoice ? " is-selected" : ""}`;
    button.setAttribute("aria-label", `Pad ${index + 1}: ${pad.name}`);
    button.querySelector(".pad-index").textContent = String(index + 1).padStart(2, "0");
    button.querySelector("strong").textContent = pad.name;
    button.querySelector("small").textContent = pad.detail;
  });
  syncSelectedVoice();
}

function buildPatchVoiceSelect() {
  const select = document.querySelector("#patch-voice");
  Object.entries(PAD_BANKS).forEach(([bankName, pads]) => {
    const group = document.createElement("optgroup");
    group.label = PAD_BANK_LABELS[bankName];
    pads.forEach((pad) => {
      const option = document.createElement("option");
      option.value = pad.voice;
      option.textContent = pad.name;
      group.append(option);
    });
    select.append(group);
  });
  if (TRACK_EXTRA_VOICES.length) {
    const group = document.createElement("optgroup");
    group.label = "OTROS";
    TRACK_EXTRA_VOICES.forEach((voice) => {
      const option = document.createElement("option");
      option.value = voice.voice;
      option.textContent = voice.name;
      group.append(option);
    });
    select.append(group);
  }
}

const TRACK_MIX_CONTROLS = [
  { key: "volume", label: "Nivel", min: 0, max: 100 },
  { key: "pan", label: "Panorama", min: -100, max: 100 },
  { key: "delaySend", label: "Envío de delay", min: 0, max: 100 },
];

function trackMixDisplayValue(key, value) {
  if (key === "pan") return value === 0 ? "C" : `${value < 0 ? "L" : "R"}${Math.abs(value)}`;
  return `${value}%`;
}

function syncTrackMixer() {
  document.querySelectorAll(".track-mixer-track").forEach((label, index) => {
    label.textContent = trackSoundName(index);
  });
  document.querySelectorAll(".track-mixer-fader input").forEach((input) => {
    const trackIndex = Number(input.dataset.track);
    const key = input.dataset.mixField;
    const value = state.trackMix[trackIndex][key];
    input.value = String(value);
    input.nextElementSibling.textContent = trackMixDisplayValue(key, value);
  });
}

function buildTrackMixer() {
  const root = document.querySelector("#track-mixer-controls");
  root.replaceChildren();
  TRACKS.forEach((track, trackIndex) => {
    const row = document.createElement("div");
    row.className = "track-mixer-row";
    const name = document.createElement("strong");
    name.className = `track-mixer-track ${track.color}`;
    name.textContent = trackSoundName(trackIndex);
    row.append(name);

    TRACK_MIX_CONTROLS.forEach(({ key, label, min, max }) => {
      const control = document.createElement("label");
      control.className = "track-mixer-fader";
      const input = document.createElement("input");
      input.type = "range";
      input.min = String(min);
      input.max = String(max);
      input.step = "1";
      input.dataset.track = String(trackIndex);
      input.dataset.mixField = key;
      input.setAttribute("aria-label", `${label} de ${trackSoundName(trackIndex)}`);
      const output = document.createElement("output");
      control.append(input, output);
      input.addEventListener("input", () => {
        state.trackMix[trackIndex][key] = Number(input.value);
        output.textContent = trackMixDisplayValue(key, state.trackMix[trackIndex][key]);
        applyEngineState();
        markCustom();
        saveState();
      });
      row.append(control);
    });
    root.append(row);
  });
  syncTrackMixer();
}

function resetTrackMixer() {
  state.trackMix = makeTrackMix();
  syncTrackMixer();
  applyEngineState();
  markCustom();
  saveState();
  setStatus("MEZCLA RESTAURADA · 8 CANALES");
}

function voiceName(name) {
  for (const pads of Object.values(PAD_BANKS)) {
    const pad = pads.find((entry) => entry.voice === name);
    if (pad) return pad.name;
  }
  return TRACK_EXTRA_VOICES.find((entry) => entry.voice === name)?.name || name.toUpperCase();
}

function trackSoundName(trackIndex) {
  return voiceName(state.trackVoices[trackIndex]);
}

function syncSelectedVoice() {
  const name = voiceName(state.selectedVoice);
  document.querySelectorAll(".live-pad").forEach((button) => {
    const selected = button.dataset.sound === state.selectedVoice;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#selected-pad-name").textContent = name;
  document.querySelector("#patch-voice-name").textContent = name;
  document.querySelector("#patch-voice").value = state.selectedVoice;
}

function syncPatchEditor() {
  const patch = state.soundPatches[state.selectedVoice] || DEFAULT_SOUND_PATCH;
  document.querySelector("#patch-oscillator").value = patch.oscillator;
  document.querySelector("#patch-octave").value = String(patch.octave);
  document.querySelector("#patch-filter").value = patch.filterType;
  document.querySelector("#patch-cutoff").value = String(Math.round(1000 * Math.log(patch.cutoff / 20) / Math.log(1000)));
  document.querySelector("#patch-cutoff-value").textContent = patch.cutoff >= 1000
    ? `${(patch.cutoff / 1000).toFixed(patch.cutoff >= 10000 ? 1 : 2)} kHz`
    : `${Math.round(patch.cutoff)} Hz`;
  document.querySelector("#patch-resonance").value = String(patch.resonance);
  document.querySelector("#patch-resonance-value").textContent = patch.resonance.toFixed(1);
  document.querySelector("#patch-decay").value = String(patch.decay);
  document.querySelector("#patch-decay-value").textContent = `${patch.decay}%`;
  document.querySelector("#patch-drive").value = String(patch.drive);
  document.querySelector("#patch-drive-value").textContent = `${patch.drive}%`;
  document.querySelector("#patch-volume").value = String(patch.volume);
  document.querySelector("#patch-volume-value").textContent = `${patch.volume}%`;
}

function selectSound(name, revealPad = false) {
  if (!AVAILABLE_VOICES.has(name)) return;
  const bank = revealPad
    ? Object.entries(PAD_BANKS).find(([, pads]) => pads.some((pad) => pad.voice === name))?.[0]
    : null;
  if (state.selectedVoice === name && (!bank || state.padBank === bank)) return;
  state.selectedVoice = name;
  if (bank) {
    state.padBank = bank;
    renderPadBank();
  } else {
    syncSelectedVoice();
  }
  syncPatchEditor();
  saveState();
}

function setSoundPatch(key, value) {
  const name = state.selectedVoice;
  state.soundPatches[name] = normalizeSoundPatch({ ...state.soundPatches[name], [key]: value });
  markCustom();
  applyVoicePatch(name);
  syncPatchEditor();
  saveState();
}

function randomizeSoundPatch() {
  const pick = (values) => values[Math.floor(Math.random() * values.length)];
  state.soundPatches[state.selectedVoice] = normalizeSoundPatch({
    oscillator: pick(["original", "sine", "triangle", "sawtooth", "square"]),
    octave: Math.floor(Math.random() * 5) - 2,
    filterType: pick(["lowpass", "highpass", "bandpass"]),
    cutoff: 80 * (200 ** Math.random()),
    resonance: Math.round((0.3 + Math.random() * 8.7) * 10) / 10,
    decay: Math.round(45 + Math.random() * 130),
    drive: Math.round(Math.random() * 60),
    volume: Math.round(60 + Math.random() * 65),
  });
  markCustom();
  applyVoicePatch(state.selectedVoice);
  syncPatchEditor();
  saveState();
}

function previewSelectedSound() {
  try {
    playVoice(state.selectedVoice);
  } catch (error) {
    setStatus(`ERROR DE AUDIO · ${error.message}`, "error");
    console.error("No se pudo previsualizar el patch:", error);
  }
}

function syncControls() {
  document.querySelector("#preset").value = state.preset;
  document.querySelector("#step-count").value = String(state.stepCount);
  document.querySelector("#step-count-value").textContent = String(state.stepCount);
  document.querySelector("#key").value = String(state.key);
  document.querySelector("#scale").value = state.scale;
  document.querySelector("#bpm").value = String(state.bpm);
  document.querySelector("#bpm-number").value = String(state.bpm);
  document.querySelector("#swing").value = String(state.swing);
  document.querySelector("#swing-value").textContent = String(state.swing);
  const cutoffPosition = Math.round(1000 * Math.log(state.master.cutoff / 200) / Math.log(18000 / 200));
  document.querySelector("#cutoff").value = String(cutoffPosition);
  document.querySelector("#cutoff-value").textContent = state.master.cutoff >= 1000
    ? `${(state.master.cutoff / 1000).toFixed(state.master.cutoff >= 10000 ? 1 : 2)} kHz`
    : `${Math.round(state.master.cutoff)} Hz`;
  document.querySelector("#resonance").value = String(state.master.resonance);
  document.querySelector("#resonance-value").textContent = state.master.resonance.toFixed(1);
  document.querySelector("#drive").value = String(state.master.drive);
  document.querySelector("#drive-value").textContent = `${state.master.drive}%`;
  document.querySelector("#volume").value = String(state.master.volume);
  document.querySelector("#volume-value").textContent = `${state.master.volume}%`;
  document.querySelector("#delay-amount").value = String(state.effects.delay);
  document.querySelector("#delay-value").textContent = `${state.effects.delay}%`;
  document.querySelector("#delay-division").value = String(state.effects.division);
  document.querySelector("#phaser-amount").value = String(state.effects.phaser);
  document.querySelector("#phaser-value").textContent = `${state.effects.phaser}%`;
  document.querySelector("#pump-toggle").setAttribute("aria-pressed", String(state.effects.pump));
  document.querySelector("#noise-level").value = String(state.noise.level);
  document.querySelector("#noise-value").textContent = `${state.noise.level}%`;
  renderPadBank();
  syncPatchEditor();
  document.querySelectorAll(".texture-button").forEach((button) => {
    const enabled = Boolean(state.noise.textures[button.dataset.texture]);
    button.setAttribute("aria-pressed", String(enabled));
    button.classList.toggle("is-active", enabled);
  });
  syncTrackMixer();
  TRACKS.forEach((_, trackIndex) => {
    document.querySelectorAll(".track-voice")[trackIndex].value = state.trackVoices[trackIndex];
    for (let step = 0; step < state.stepCount; step += 1) {
      updateStepButton(stepButtons[trackIndex * state.stepCount + step], trackIndex, step);
    }
  });
  syncTrackAudibilityUi();
  updateTrackUtilityTargets();
  updateHistoryButtons();
  syncPatternBankUi();
  applyEngineState();
}

function applyPreset(name) {
  if (!PRESETS[name]) return;
  const next = presetState(name);
  next.soundPatches = state.soundPatches;
  next.trackMix = state.trackMix.map((channel) => ({ ...channel }));
  state = next;
  soloTrack = null;
  undoStack.length = 0;
  redoStack.length = 0;
  currentStep %= state.stepCount;
  visualEvents.length = 0;
  renderedPlayhead = -1;
  buildSequencer();
  syncControls();
  saveState();
  setStatus(`ESCENA CARGADA · ${PRESETS[name].name}`);
}

function setMasterValue(key, value) {
  state.master[key] = value;
  markCustom();
  applyEngineState();
  saveState();
}

function setEffectValue(key, value) {
  state.effects[key] = value;
  markCustom();
  applyEngineState();
  saveState();
}

function animateMeter() {
  if (!audio || meterFrame) return;
  window.clearTimeout(meterTimer);
  meterTimer = 0;
  const levels = new Uint8Array(audio.analyser.frequencyBinCount);
  const setMeterLevel = (litCount) => {
    if (litCount === meterLitCount) return;
    meterSegments.forEach((segment, index) => segment.classList.toggle("lit", index < litCount));
    meterLitCount = litCount;
  };
  const draw = () => {
    if (!audio) {
      meter.classList.remove("active");
      meterFrame = 0;
      return;
    }
    audio.analyser.getByteTimeDomainData(levels);
    let peak = 0;
    for (const value of levels) peak = Math.max(peak, Math.abs(value - 128));
    const litCount = Math.min(12, Math.round(peak / 10));
    setMeterLevel(litCount);
    if (peak > 1 || playing || loopActive) meterFrame = window.requestAnimationFrame(draw);
    else {
      meterFrame = 0;
      meterTimer = window.setTimeout(() => {
        setMeterLevel(0);
        meterTimer = 0;
      }, 180);
    }
  };
  meterFrame = window.requestAnimationFrame(draw);
}

function encodeWav(audioBuffer) {
  const channelCount = audioBuffer.numberOfChannels;
  const frameCount = audioBuffer.length;
  const bytesPerSample = 2;
  const dataLength = frameCount * channelCount * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataLength);
  const view = new DataView(buffer);
  const writeText = (offset, value) => {
    for (let index = 0; index < value.length; index += 1) view.setUint8(offset + index, value.charCodeAt(index));
  };

  writeText(0, "RIFF");
  view.setUint32(4, 36 + dataLength, true);
  writeText(8, "WAVE");
  writeText(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channelCount, true);
  view.setUint32(24, audioBuffer.sampleRate, true);
  view.setUint32(28, audioBuffer.sampleRate * channelCount * bytesPerSample, true);
  view.setUint16(32, channelCount * bytesPerSample, true);
  view.setUint16(34, bytesPerSample * 8, true);
  writeText(36, "data");
  view.setUint32(40, dataLength, true);

  const channels = Array.from({ length: channelCount }, (_, index) => audioBuffer.getChannelData(index));
  let offset = 44;
  for (let frame = 0; frame < frameCount; frame += 1) {
    for (let channel = 0; channel < channelCount; channel += 1) {
      const sample = clamp(channels[channel][frame], -1, 1);
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += bytesPerSample;
    }
  }
  return new Blob([buffer], { type: "audio/wav" });
}

let renderedWavFile = null;
let renderedWavUrl = null;

async function exportPatternWav() {
  const button = document.querySelector("#export-wav");
  const status = document.querySelector("#export-status");
  const downloadLink = document.querySelector("#download-wav");
  const shareButton = document.querySelector("#share-wav");
  const OfflineAudioContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const barCount = state.stepCount / 16;
  const barLabel = `${barCount} ${barCount === 1 ? "COMPÁS" : "COMPASES"}`;

  if (!OfflineAudioContext) {
    status.textContent = "ESTE SAFARI NO ADMITE EXPORTACIÓN OFFLINE";
    return;
  }

  button.disabled = true;
  button.textContent = "RENDERIZANDO…";
  status.textContent = `SINTETIZANDO ${barLabel} + COLA DE EFECTOS`;
  shareButton.hidden = true;

  try {
    const sampleRate = audio?.context.sampleRate || 44100;
    const beatDuration = 60 / state.bpm;
    const stepDuration = beatDuration / 4;
    const delayTail = state.effects.delay > 0
      ? Math.min(clamp(beatDuration * state.effects.division, 0.02, 2.4) * 4, 3.2)
      : 0.35;
    const renderDuration = stepDuration * state.stepCount + Math.max(0.35, delayTail) + 0.12;
    const context = new OfflineAudioContext(2, Math.ceil(renderDuration * sampleRate), sampleRate);
    const engine = createAudioEngine(context);
    const output = context.createGain();
    output.connect(engine.liveBus);
    applyEngineState(engine, state);

    for (let step = 0; step < state.stepCount; step += 1) {
      const when = 0.025 + step * stepDuration + (step % 2 ? stepDuration * state.swing / 100 : 0);
      TRACKS.forEach((_, trackIndex) => {
        const swingRatio = state.swing / 100;
        const stepSpan = stepDuration * (step % 2 ? 1 - swingRatio : 1 + swingRatio);
        schedulePatternVoice(engine, trackIndex, step, when, stepSpan, engine.trackChannels[trackIndex].input);
      });
      if (loopActive) scheduleLoopStep(step, when, output, engine);
    }

    const rendered = await context.startRendering();
    disconnectGateNodes(engine);
    disconnectVoicePatchBuses(engine, output);
    engine.trackChannels.forEach((channel) => disconnectVoicePatchBuses(engine, channel.input));
    const blob = encodeWav(rendered);
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `fluxbox-${timestamp}.wav`;
    if (renderedWavUrl) URL.revokeObjectURL(renderedWavUrl);
    renderedWavUrl = URL.createObjectURL(blob);
    downloadLink.href = renderedWavUrl;
    downloadLink.download = filename;
    downloadLink.hidden = false;
    renderedWavFile = typeof File === "undefined" ? null : new File([blob], filename, { type: "audio/wav" });
    shareButton.hidden = !(renderedWavFile && navigator.share && navigator.canShare?.({ files: [renderedWavFile] }));
    button.textContent = "EXPORTAR OTRA VEZ";
    status.textContent = `WAV LISTO · ${barLabel} + COLA FX`;
  } catch (error) {
    button.textContent = "EXPORTAR WAV";
    status.textContent = `ERROR AL EXPORTAR · ${error.message}`;
    setStatus("ERROR AL GENERAR EL WAV", "error");
    console.error("No se pudo exportar el patrón:", error);
  } finally {
    button.disabled = false;
  }
}

function bindRange(id, callback) {
  document.querySelector(id).addEventListener("input", (event) => callback(Number(event.currentTarget.value)));
}

buildSequencer();
buildPatchVoiceSelect();
buildTrackMixer();
syncControls();
document.querySelector("#preset").addEventListener("change", (event) => applyPreset(event.currentTarget.value));
document.querySelector("#undo").addEventListener("click", undoSequenceEdit);
document.querySelector("#redo").addEventListener("click", redoSequenceEdit);
document.addEventListener("keydown", (event) => {
  if ((!event.ctrlKey && !event.metaKey) || (event.target instanceof Element
    && event.target.closest("input, select, textarea, [contenteditable='true']"))) return;
  const key = event.key.toLowerCase();
  if (key === "z") {
    event.preventDefault();
    if (event.shiftKey) redoSequenceEdit();
    else undoSequenceEdit();
  } else if (key === "y") {
    event.preventDefault();
    redoSequenceEdit();
  }
});
document.querySelector("#tap-tempo").addEventListener("click", tapTempo);
document.querySelector("#apply-track-utility").addEventListener("click", applyTrackUtility);
document.querySelector("#duplicate-pattern").addEventListener("click", duplicatePattern);
document.querySelectorAll(".pattern-bank-button").forEach((button) => {
  button.addEventListener("click", () => switchPatternBank(Number(button.dataset.patternBank)));
});
document.querySelector("#copy-pattern-bank").addEventListener("click", copyPatternBank);
document.querySelector("#song-mode").addEventListener("click", (event) => {
  songMode = !songMode;
  songTransitioning = false;
  syncPatternBankUi();
  event.currentTarget.setAttribute("aria-pressed", String(songMode));
  setStatus(songMode ? "MODO CANCIÓN · CAMBIO AUTOMÁTICO AL FINAL DEL PATRÓN" : "MODO CANCIÓN DESACTIVADO");
});
document.querySelector("#accent-mode").addEventListener("click", (event) => {
  accentMode = !accentMode;
  event.currentTarget.setAttribute("aria-pressed", String(accentMode));
  event.currentTarget.classList.toggle("is-active", accentMode);
  event.currentTarget.textContent = accentMode ? "MODO ACENTO · ON" : "EDITAR ACENTOS";
});
document.querySelector("#export-wav").addEventListener("click", exportPatternWav);
document.querySelector("#share-wav").addEventListener("click", async () => {
  if (!renderedWavFile || !navigator.share) return;
  try {
    await navigator.share({ files: [renderedWavFile], title: "FLUXBOX · patrón WAV" });
  } catch (error) {
    if (error.name !== "AbortError") {
      document.querySelector("#export-status").textContent = `ERROR AL COMPARTIR · ${error.message}`;
      console.error("No se pudo compartir el WAV:", error);
    }
  }
});
document.querySelectorAll(".pad-bank-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.padBank = button.dataset.bank;
    if (!PAD_BANKS[state.padBank].some((pad) => pad.voice === state.selectedVoice)) {
      state.selectedVoice = PAD_BANKS[state.padBank][0].voice;
    }
    renderPadBank();
    syncPatchEditor();
    markCustom();
    saveState();
  });
});
document.querySelector("#play-toggle").addEventListener("click", startTransport);
document.querySelector("#stop").addEventListener("click", stopTransport);
document.querySelector("#step-count").addEventListener("change", (event) => setStepCount(event.currentTarget.value));
document.querySelector("#key").addEventListener("change", (event) => {
  pushSequenceUndo();
  state.key = Number(event.currentTarget.value);
  syncNoteControls();
  markCustom();
  saveState();
});
document.querySelector("#scale").addEventListener("change", (event) => {
  pushSequenceUndo();
  state.scale = event.currentTarget.value;
  syncNoteControls();
  markCustom();
  saveState();
});
document.querySelector("#randomize-pattern").addEventListener("click", randomizePattern);
document.querySelector("#clear-pattern").addEventListener("click", () => {
  pushSequenceUndo();
  state.pattern = TRACKS.map(() => Array(MAX_STEP_COUNT).fill(false));
  state.accents = TRACKS.map(() => Array(MAX_STEP_COUNT).fill(false));
  state.velocities = makeStepValues(100);
  state.probabilities = makeStepValues(100);
  state.ratchets = makeStepValues(1);
  state.gateLengths = makeStepValues(100);
  state.notes = makeNotes();
  stepButtons.forEach((button) => updateStepButton(button, Number(button.dataset.track), Number(button.dataset.step)));
  syncSelectedStepEditors();
  syncNoteControls();
  markCustom();
  saveState();
});

bindRange("#bpm", setBpm);
document.querySelector("#bpm-number").addEventListener("change", (event) => {
  const input = event.currentTarget;
  if (input.value === "") {
    input.value = String(state.bpm);
    return;
  }
  setBpm(Number(input.value));
});
bindRange("#swing", (value) => {
  state.swing = value;
  document.querySelector("#swing-value").textContent = String(value);
  markCustom();
  saveState();
});
bindRange("#cutoff", (position) => {
  state.master.cutoff = Math.round(200 * Math.pow(18000 / 200, position / 1000));
  document.querySelector("#cutoff-value").textContent = state.master.cutoff >= 1000
    ? `${(state.master.cutoff / 1000).toFixed(state.master.cutoff >= 10000 ? 1 : 2)} kHz`
    : `${state.master.cutoff} Hz`;
  setMasterValue("cutoff", state.master.cutoff);
});
bindRange("#resonance", (value) => {
  document.querySelector("#resonance-value").textContent = value.toFixed(1);
  setMasterValue("resonance", value);
});
bindRange("#drive", (value) => {
  document.querySelector("#drive-value").textContent = `${value}%`;
  setMasterValue("drive", value);
});
bindRange("#volume", (value) => {
  document.querySelector("#volume-value").textContent = `${value}%`;
  setMasterValue("volume", value);
});
bindRange("#delay-amount", (value) => {
  document.querySelector("#delay-value").textContent = `${value}%`;
  setEffectValue("delay", value);
});
document.querySelector("#delay-division").addEventListener("change", (event) => setEffectValue("division", Number(event.currentTarget.value)));
bindRange("#phaser-amount", (value) => {
  document.querySelector("#phaser-value").textContent = `${value}%`;
  setEffectValue("phaser", value);
});
document.querySelector("#pump-toggle").addEventListener("click", (event) => {
  state.effects.pump = !state.effects.pump;
  event.currentTarget.setAttribute("aria-pressed", String(state.effects.pump));
  markCustom();
  saveState();
});
bindRange("#noise-level", (value) => {
  state.noise.level = value;
  document.querySelector("#noise-value").textContent = `${value}%`;
  markCustom();
  updateNoiseLayers();
  saveState();
});
document.querySelectorAll(".texture-button").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.texture;
    state.noise.textures[name] = !state.noise.textures[name];
    button.setAttribute("aria-pressed", String(state.noise.textures[name]));
    button.classList.toggle("is-active", state.noise.textures[name]);
    getEngine();
    updateNoiseLayers();
    markCustom();
    saveState();
  });
});

const patchEditor = document.querySelector("#patch-editor");
const trackMixerDialog = document.querySelector("#track-mixer-dialog");
document.querySelector("#track-mixer-open").addEventListener("click", () => trackMixerDialog.showModal());
document.querySelector("#close-track-mixer").addEventListener("click", () => trackMixerDialog.close());
document.querySelector("#reset-track-mixer").addEventListener("click", resetTrackMixer);
trackMixerDialog.addEventListener("click", (event) => {
  if (event.target === trackMixerDialog) trackMixerDialog.close();
});
document.querySelector("#edit-patch").addEventListener("click", () => {
  syncPatchEditor();
  patchEditor.showModal();
});
document.querySelector("#preview-patch").addEventListener("click", previewSelectedSound);
document.querySelector("#randomize-patch").addEventListener("click", randomizeSoundPatch);
document.querySelector("#close-patch").addEventListener("click", () => patchEditor.close());
document.querySelector("#apply-patch").addEventListener("click", () => patchEditor.close());
patchEditor.addEventListener("click", (event) => {
  if (event.target === patchEditor) patchEditor.close();
});
document.querySelector("#patch-oscillator").addEventListener("change", (event) => {
  setSoundPatch("oscillator", event.currentTarget.value);
});
document.querySelector("#patch-voice").addEventListener("change", (event) => {
  selectSound(event.currentTarget.value, true);
});
document.querySelector("#patch-octave").addEventListener("change", (event) => {
  setSoundPatch("octave", Number(event.currentTarget.value));
});
document.querySelector("#patch-filter").addEventListener("change", (event) => {
  setSoundPatch("filterType", event.currentTarget.value);
});
document.querySelector("#patch-cutoff").addEventListener("input", (event) => {
  const position = Number(event.currentTarget.value) / 1000;
  setSoundPatch("cutoff", 20 * (1000 ** position));
});
document.querySelector("#patch-resonance").addEventListener("input", (event) => {
  setSoundPatch("resonance", Number(event.currentTarget.value));
});
document.querySelector("#patch-decay").addEventListener("input", (event) => {
  setSoundPatch("decay", Number(event.currentTarget.value));
});
document.querySelector("#patch-drive").addEventListener("input", (event) => {
  setSoundPatch("drive", Number(event.currentTarget.value));
});
document.querySelector("#patch-volume").addEventListener("input", (event) => {
  setSoundPatch("volume", Number(event.currentTarget.value));
});
document.querySelector("#reset-patch").addEventListener("click", () => {
  state.soundPatches[state.selectedVoice] = { ...DEFAULT_SOUND_PATCH };
  markCustom();
  applyVoicePatch(state.selectedVoice);
  syncPatchEditor();
  saveState();
});

document.querySelectorAll(".live-pad").forEach((button) => {
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    button.classList.add("firing");
    try {
      selectSound(button.dataset.sound);
      playVoice(button.dataset.sound);
    } catch (error) {
      setStatus(`ERROR DE AUDIO · ${error.message}`, "error");
      console.error("No se pudo disparar el pad:", error);
    }
  });
  button.addEventListener("pointerup", () => button.classList.remove("firing"));
  button.addEventListener("pointercancel", () => button.classList.remove("firing"));
  button.addEventListener("pointerleave", () => button.classList.remove("firing"));
  button.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
      event.preventDefault();
      try {
        selectSound(button.dataset.sound);
        playVoice(button.dataset.sound);
      } catch (error) {
        setStatus(`ERROR DE AUDIO · ${error.message}`, "error");
        console.error("No se pudo disparar el pad:", error);
      }
    }
  });
});

STEP_EDITOR_CONFIG.forEach(({ selector, field }) => {
  const input = document.querySelector(selector);
  const update = () => updateSelectedStepValue(field, Number(input.value));
  input.addEventListener("input", update);
  input.addEventListener("change", finishStepEditorEdit);
  input.addEventListener("pointerup", finishStepEditorEdit);
  input.addEventListener("pointercancel", finishStepEditorEdit);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") finishStepEditorEdit();
  });
});

const loopPad = document.querySelector("#loop-pad");
loopPad.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  toggleLoopPad();
  loopPad.classList.toggle("firing", loopActive);
});
loopPad.addEventListener("pointerup", () => loopPad.classList.toggle("firing", loopActive));
loopPad.addEventListener("pointercancel", () => loopPad.classList.remove("firing"));
loopPad.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
    event.preventDefault();
    toggleLoopPad();
    loopPad.classList.toggle("firing", loopActive);
  }
});
document.querySelector("#stop").addEventListener("click", () => loopPad.classList.remove("firing"));

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch((error) => {
    setStatus("APP LISTA · INSTALACIÓN OFFLINE NO DISPONIBLE", "error");
    console.error("No se pudo registrar el service worker:", error);
  });
}
