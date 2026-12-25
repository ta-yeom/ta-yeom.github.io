/* ============================================================================
 * Workstation MIDI-Style BGM Engine v2.0 (Zero-Dependency Web Audio Synth)
 * - 4 original General-MIDI / Chiptune / Rock looping tracks (8 bars each):
 *   1) "Chill Studio" : Calm, warm nostalgic 3D Studio GM MIDI (108 BPM)
 *   2) "Sunny Pop"    : Bright, bouncy, cheerful major synth-pop (128 BPM)
 *   3) "Pixel Rock"   : Driving overdrive-guitar & punchy drum rock (144 BPM)
 *   4) "Retro Jump!"  : Playful, cheeky 8-bit NES platformer style (152 BPM)
 * - Supports Play / Pause / Next Track / Mute with zero external audio files.
 * ============================================================================ */
(function (global) {
  "use strict";

  function midiToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }

  // --------------------------------------------------------------------------
  // Track 1: Chill Studio (기존의 차분한 느낌 · 108 BPM · 8 bars / 64 steps)
  // Cmaj9 -> Am9 -> Fmaj7 -> G6 -> Em7 -> Am9 -> Dm9 -> G13
  // --------------------------------------------------------------------------
  const TRACK_CHILL = {
    id: "chill",
    name: "Chill Studio",
    mood: "Calm",
    style: "chill",
    bpm: 108,
    steps: 64,
    chords: {
      0:  [60, 64, 67, 71, 74], // Cmaj9
      8:  [57, 60, 64, 67, 71], // Am9
      16: [53, 57, 60, 64],     // Fmaj7
      24: [55, 59, 62, 64, 67], // G6
      32: [52, 55, 59, 62, 67], // Em7
      40: [57, 60, 64, 67, 71], // Am9
      48: [50, 53, 57, 60, 64], // Dm9
      56: [55, 59, 62, 65, 69]  // G13
    },
    bass: [
      48, 0, 0, 48,  55, 0, 52, 0,
      45, 0, 0, 45,  52, 0, 48, 0,
      41, 0, 0, 41,  48, 0, 45, 0,
      43, 0, 47, 0,  50, 0, 47, 0,
      40, 0, 0, 40,  47, 0, 43, 0,
      45, 0, 0, 45,  52, 0, 48, 0,
      38, 0, 0, 38,  45, 0, 41, 0,
      43, 0, 47, 0,  50, 0, 43, 0
    ],
    lead: [
      76, 0, 74, 72,  0, 71, 72, 0,
      79, 0, 76, 0,   74, 0, 72, 71,
      69, 0, 72, 76,  0, 74, 72, 0,
      74, 0, 76, 74,  71, 0, 67, 0,
      79, 0, 76, 74,  0, 71, 74, 0,
      76, 0, 72, 0,   74, 0, 76, 79,
      81, 0, 79, 76,  0, 74, 72, 0,
      74, 0, 71, 0,   67, 0, 71, 0
    ],
    arp: [
      64, 67, 71, 67,  64, 67, 74, 71,
      60, 64, 67, 64,  60, 64, 71, 67,
      57, 60, 64, 60,  57, 60, 67, 64,
      59, 62, 67, 62,  59, 64, 67, 62,
      59, 64, 67, 64,  59, 64, 71, 67,
      60, 64, 67, 64,  60, 64, 71, 67,
      57, 60, 64, 60,  57, 60, 69, 64,
      59, 62, 65, 62,  59, 64, 67, 62
    ]
  };

  // --------------------------------------------------------------------------
  // Track 2: Sunny Pop (발랄한 느낌 · 128 BPM · 8 bars / 64 steps)
  // C -> G -> Am -> Em -> F -> C -> Dm7 -> G7
  // --------------------------------------------------------------------------
  const TRACK_BRIGHT = {
    id: "bright",
    name: "Sunny Pop",
    mood: "Upbeat",
    style: "bright",
    bpm: 128,
    steps: 64,
    chords: {
      0:  [60, 64, 67],      4:  [60, 64, 67],
      8:  [59, 62, 67],      12: [59, 62, 67],
      16: [57, 60, 64],      20: [57, 60, 64],
      24: [55, 59, 64],      28: [55, 59, 64],
      32: [57, 60, 65],      36: [57, 60, 65],
      40: [60, 64, 67],      44: [60, 64, 67],
      48: [57, 60, 62, 65],  52: [57, 60, 62, 65],
      56: [59, 62, 65, 67],  60: [59, 62, 67]
    },
    bass: [
      48, 0, 60, 48,  0, 48, 60, 55,
      43, 0, 55, 43,  0, 43, 55, 47,
      45, 0, 57, 45,  0, 45, 57, 52,
      40, 0, 52, 40,  0, 40, 52, 47,
      41, 0, 53, 41,  0, 41, 53, 48,
      48, 0, 60, 48,  0, 48, 55, 52,
      50, 0, 62, 50,  0, 50, 57, 53,
      43, 0, 55, 43,  47, 50, 55, 59
    ],
    lead: [
      72, 76, 79, 0,  84, 0, 81, 79,
      74, 79, 83, 0,  81, 0, 79, 76,
      72, 76, 81, 0,  79, 0, 76, 72,
      71, 74, 76, 79, 0, 76, 74, 0,
      77, 81, 84, 0,  81, 79, 77, 76,
      79, 0, 76, 72,  74, 76, 79, 0,
      81, 0, 77, 74,  77, 81, 84, 0,
      83, 81, 79, 76, 74, 76, 79, 0
    ],
    arp: [
      72, 76, 79, 84,  79, 76, 72, 76,
      71, 74, 79, 83,  79, 74, 71, 74,
      69, 72, 76, 81,  76, 72, 69, 72,
      67, 71, 76, 79,  76, 71, 67, 71,
      69, 72, 77, 81,  77, 72, 69, 72,
      72, 76, 79, 84,  79, 76, 72, 76,
      69, 74, 77, 81,  77, 74, 69, 74,
      71, 74, 77, 79,  83, 79, 74, 71
    ]
  };

  // --------------------------------------------------------------------------
  // Track 3: Pixel Rock (락 느낌 · 144 BPM · 8 bars / 64 steps)
  // Em5 -> C5 -> D5 -> Bm5 -> Em5 -> C5 -> D5 -> B5 (power-chord crunch + solo)
  // --------------------------------------------------------------------------
  const TRACK_ROCK = {
    id: "rock",
    name: "Pixel Rock",
    mood: "Rock",
    style: "rock",
    bpm: 144,
    steps: 64,
    // Power chords (Root + 5th + Octave) hit rhythmically
    chords: {
      0:  [52, 59, 64], 3:  [52, 59, 64], 6:  [52, 59, 64],
      8:  [48, 55, 60], 11: [48, 55, 60], 14: [48, 55, 60],
      16: [50, 57, 62], 19: [50, 57, 62], 22: [50, 57, 62],
      24: [47, 54, 59], 27: [47, 54, 59], 30: [50, 57, 62],
      32: [52, 59, 64], 35: [52, 59, 64], 38: [52, 59, 64],
      40: [48, 55, 60], 43: [48, 55, 60], 46: [48, 55, 60],
      48: [50, 57, 62], 51: [50, 57, 62], 54: [50, 57, 62],
      56: [47, 54, 59], 58: [47, 54, 59], 60: [50, 57, 62], 62: [51, 58, 63]
    },
    bass: [
      40, 40, 40, 40,  40, 40, 43, 47,
      36, 36, 36, 36,  36, 36, 40, 43,
      38, 38, 38, 38,  38, 38, 42, 45,
      35, 35, 35, 35,  38, 38, 42, 38,
      40, 40, 40, 40,  40, 43, 45, 47,
      36, 36, 36, 36,  36, 40, 43, 48,
      38, 38, 38, 38,  38, 42, 45, 42,
      35, 35, 38, 38,  42, 42, 47, 45
    ],
    lead: [
      76, 0, 76, 79,  0, 81, 79, 76,
      72, 0, 72, 76,  0, 79, 76, 72,
      74, 0, 74, 78,  0, 81, 78, 74,
      71, 0, 74, 76,  0, 74, 71, 0,
      83, 0, 83, 86,  0, 88, 86, 83,
      84, 0, 83, 79,  0, 76, 79, 83,
      86, 0, 86, 83,  81, 0, 78, 81,
      83, 81, 79, 78, 76, 74, 71, 0
    ],
    arp: [
      64, 0, 67, 0,  71, 0, 67, 0,
      60, 0, 64, 0,  67, 0, 64, 0,
      62, 0, 66, 0,  69, 0, 66, 0,
      59, 0, 62, 0,  66, 0, 62, 0,
      64, 67, 71, 67, 64, 67, 76, 71,
      60, 64, 67, 64, 60, 64, 72, 67,
      62, 66, 69, 66, 62, 66, 74, 69,
      59, 63, 66, 71, 66, 63, 59, 0
    ]
  };

  // --------------------------------------------------------------------------
  // Track 4: Retro Jump! (익살스런 슈퍼마리오 브라더스 풍 · 152 BPM · 8 bars)
  // Original bouncy 8-bit NES platformer tune: staccato square lead,
  // cheeky chromatic walking triangle bass, offbeat ragtime stabs & coin fills!
  // --------------------------------------------------------------------------
  const TRACK_PLAYFUL = {
    id: "playful",
    name: "Retro Jump!",
    mood: "8-Bit Fun",
    style: "playful",
    bpm: 152,
    steps: 64,
    // Offbeat ragtime/polka staccato stabs (beats 2, 6, 10, 14...)
    chords: {
      2:  [64, 67], 6:  [64, 67],
      10: [65, 69], 14: [65, 68],
      18: [64, 67], 22: [63, 66],
      26: [62, 67], 30: [65, 71],
      34: [64, 67], 38: [64, 67],
      42: [65, 69], 46: [66, 69],
      50: [64, 67], 54: [62, 65],
      58: [64, 67], 62: [62, 67]
    },
    // Cheeky walking / bouncing NES triangle bass with chromatic steps
    bass: [
      48, 0, 55, 0,  52, 0, 55, 0,
      53, 0, 60, 0,  56, 0, 53, 0,
      48, 0, 52, 0,  51, 0, 50, 0,
      43, 0, 47, 0,  50, 53, 55, 0,
      48, 0, 55, 0,  52, 53, 54, 55,
      53, 0, 57, 0,  54, 0, 57, 0,
      55, 0, 52, 0,  50, 0, 43, 0,
      48, 0, 55, 0,  48, 0, 43, 0
    ],
    // Playful syncopated staccato chiptune melody (100% original!)
    lead: [
      76, 0, 79, 0,  84, 0, 79, 81,
      0, 77, 76, 74, 72, 0, 76, 0,
      79, 78, 79, 84, 0, 81, 79, 76,
      74, 0, 71, 74, 79, 0, 0, 0,
      84, 0, 79, 0,  76, 79, 81, 84,
      86, 0, 84, 81, 82, 84, 81, 0,
      79, 84, 79, 76, 74, 76, 79, 74,
      72, 0, 79, 0,  84, 0, 0, 0
    ],
    // Coin-like sparkly accent blips on turnaround steps
    arp: [
      0, 0, 0, 0,  0, 0, 0, 0,
      0, 0, 0, 0,  0, 0, 88, 91,
      0, 0, 0, 0,  0, 0, 0, 0,
      0, 0, 0, 0,  0, 83, 86, 91,
      0, 0, 0, 0,  0, 0, 0, 0,
      0, 0, 0, 0,  0, 0, 91, 93,
      0, 0, 0, 0,  0, 0, 0, 0,
      0, 0, 84, 88, 91, 96, 0, 0
    ]
  };

  const TRACKS = [TRACK_CHILL, TRACK_BRIGHT, TRACK_ROCK, TRACK_PLAYFUL];

  function makeDistortionCurve(amount) {
    const k = typeof amount === "number" ? amount : 30;
    const n = 44100;
    const curve = new Float32Array(n);
    const deg = Math.PI / 180;
    for (let i = 0; i < n; ++i) {
      const x = (i * 2) / n - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  class WorkstationMidiPlayer {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.rockCurve = null;
      this.noiseBuf = null;
      this.playing = false;
      this.mode = "max";
      this.trackIndex = 0;
      this.step = 0;
      this.timer = null;
      this.muted = false;
      this.volume = 0.27;
      this.onStateChange = null;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.volume;
        this.masterGain.connect(this.ctx.destination);
        this.rockCurve = makeDistortionCurve(28);
        // Pre-allocate short reusable white noise buffer for snare/hi-hat
        const len = Math.floor(this.ctx.sampleRate * 0.2);
        this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    getTrack() {
      return TRACKS[this.trackIndex % TRACKS.length];
    }

    getTrackCount() {
      return TRACKS.length;
    }

    playVoice(freq, start, dur, type, peakGain, cutoff, opts) {
      if (!this.ctx || !freq) return;
      const options = opts || {};
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (options.detune) osc.detune.setValueAtTime(options.detune, start);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoff || 2200, start);

      const attack = options.attack || 0.012;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peakGain, start + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      if (options.drive && this.rockCurve) {
        const shaper = this.ctx.createWaveShaper();
        shaper.curve = this.rockCurve;
        shaper.oversample = "2x";
        osc.connect(shaper);
        shaper.connect(filter);
      } else {
        osc.connect(filter);
      }

      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(start);
      osc.stop(start + dur + 0.025);
    }

    playNoiseBurst(start, dur, filterType, freq, peakGain) {
      if (!this.ctx || !this.noiseBuf) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.setValueAtTime(freq, start);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(peakGain, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      src.connect(flt);
      flt.connect(gain);
      gain.connect(this.masterGain);
      src.start(start);
      src.stop(start + dur + 0.01);
    }

    playKick(start, startFreq, endFreq, dur, peakGain) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, start);
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + dur * 0.72);
      gain.gain.setValueAtTime(peakGain, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + dur + 0.015);
    }

    playPercussion(style, idx, start) {
      if (!this.ctx) return;

      if (style === "chill") {
        // Gentle lounge kick + soft offbeat hi-hat
        if (idx % 4 === 0) this.playKick(start, 115, 42, 0.12, 0.21);
        if (idx % 2 === 1) this.playNoiseBurst(start, 0.032, "highpass", 6500, 0.04);
      } else if (style === "bright") {
        // Bouncy pop beat: kick on 1 & 3 (+ syncopated pickup), crisp snare on 2 & 4
        if (idx % 8 === 0 || idx % 8 === 4 || idx % 8 === 7) {
          this.playKick(start, 130, 48, 0.10, idx % 8 === 7 ? 0.13 : 0.22);
        }
        if (idx % 8 === 2 || idx % 8 === 6) {
          this.playNoiseBurst(start, 0.075, "bandpass", 2400, 0.095);
        }
        if (idx % 2 === 1) {
          this.playNoiseBurst(start, 0.028, "highpass", 7500, 0.042);
        }
      } else if (style === "rock") {
        // Punchy rock groove: driving kick, hard snare on 2 & 4, crash on bar 1 & 5
        if (idx % 8 === 0 || idx % 8 === 3 || idx % 8 === 4) {
          this.playKick(start, 150, 44, 0.12, 0.28);
        }
        if (idx % 8 === 2 || idx % 8 === 6) {
          this.playNoiseBurst(start, 0.11, "bandpass", 1900, 0.15);
          this.playKick(start, 210, 120, 0.06, 0.11); // snare body
        }
        if (idx === 0 || idx === 32) {
          this.playNoiseBurst(start, 0.19, "highpass", 4200, 0.11); // crash accent
        } else {
          this.playNoiseBurst(start, 0.035, "highpass", 6800, 0.048);
        }
      } else if (style === "playful") {
        // Cheeky 8-bit NES platformer drums: snappy low blip kick + retro snare + fills
        if (idx % 4 === 0) this.playKick(start, 165, 58, 0.075, 0.20);
        if (idx % 4 === 2) this.playNoiseBurst(start, 0.055, "bandpass", 3200, 0.085);
        if (idx === 30 || idx === 31 || idx === 62 || idx === 63) {
          // Playful 8-bit snare/tom turnaround fill
          this.playKick(start, idx % 2 === 0 ? 280 : 220, 110, 0.06, 0.16);
        }
      }
    }

    scheduleStep() {
      if (!this.playing || !this.ctx) return;
      const track = this.getTrack();
      const style = track.style;
      const now = this.ctx.currentTime + 0.02;
      const eighthSec = 60 / track.bpm / 2;
      const idx = this.step % track.steps;

      // 1) Chords / Rhythm Comping
      if (track.chords[idx]) {
        if (style === "chill") {
          const chordDur = eighthSec * 7.6;
          track.chords[idx].forEach(n =>
            this.playVoice(midiToFreq(n), now, chordDur, "sine", 0.052, 1550)
          );
        } else if (style === "bright") {
          const chordDur = eighthSec * 1.4;
          track.chords[idx].forEach(n =>
            this.playVoice(midiToFreq(n), now, chordDur, "triangle", 0.048, 2600, { attack: 0.008 })
          );
        } else if (style === "rock") {
          const chordDur = eighthSec * 2.1;
          track.chords[idx].forEach(n =>
            this.playVoice(midiToFreq(n), now, chordDur, "sawtooth", 0.044, 2400, { drive: true, attack: 0.006 })
          );
        } else if (style === "playful") {
          // Short staccato ragtime/8-bit stabs
          const chordDur = eighthSec * 0.55;
          track.chords[idx].forEach(n =>
            this.playVoice(midiToFreq(n), now, chordDur, "square", 0.030, 2600, { attack: 0.004 })
          );
        }
      }

      // 2) Bass
      const bassNote = track.bass[idx];
      if (bassNote) {
        if (style === "chill") {
          this.playVoice(midiToFreq(bassNote), now, eighthSec * 1.45, "triangle", 0.18, 680);
        } else if (style === "bright") {
          this.playVoice(midiToFreq(bassNote), now, eighthSec * 0.85, "triangle", 0.19, 980, { attack: 0.006 });
        } else if (style === "rock") {
          this.playVoice(midiToFreq(bassNote), now, eighthSec * 0.88, "sawtooth", 0.125, 760, { drive: true, attack: 0.005 });
        } else if (style === "playful") {
          // Crisp NES triangle bass
          this.playVoice(midiToFreq(bassNote), now, eighthSec * 0.82, "triangle", 0.22, 1200, { attack: 0.004 });
        }
      }

      // 3) Arp / Sparkle
      const arpNote = track.arp[idx];
      if (arpNote) {
        if (style === "chill") {
          this.playVoice(midiToFreq(arpNote), now, eighthSec * 0.72, "triangle", 0.042, 1450);
        } else if (style === "bright") {
          this.playVoice(midiToFreq(arpNote), now, eighthSec * 0.55, "sine", 0.052, 3600, { attack: 0.005 });
        } else if (style === "rock") {
          this.playVoice(midiToFreq(arpNote), now, eighthSec * 0.65, "square", 0.024, 2100);
        } else if (style === "playful") {
          // Bright coin-like flourish blips
          this.playVoice(midiToFreq(arpNote), now, eighthSec * 0.65, "square", 0.040, 4200, { attack: 0.003 });
        }
      }

      // 4) Melodic Lead
      const leadNote = track.lead[idx];
      if (leadNote) {
        if (style === "chill") {
          this.playVoice(midiToFreq(leadNote), now, eighthSec * 1.35, "square", 0.048, 1750);
        } else if (style === "bright") {
          this.playVoice(midiToFreq(leadNote), now, eighthSec * 0.95, "square", 0.052, 3100, { attack: 0.006 });
          this.playVoice(midiToFreq(leadNote), now, eighthSec * 0.95, "triangle", 0.040, 3400, { detune: 5, attack: 0.006 });
        } else if (style === "rock") {
          this.playVoice(midiToFreq(leadNote), now, eighthSec * 1.15, "sawtooth", 0.058, 3200, { drive: true, attack: 0.006 });
          this.playVoice(midiToFreq(leadNote), now, eighthSec * 1.15, "sawtooth", 0.032, 3000, { drive: true, detune: 9, attack: 0.006 });
        } else if (style === "playful") {
          // Bouncy staccato 8-bit chiptune square lead
          this.playVoice(midiToFreq(leadNote), now, eighthSec * 0.68, "square", 0.062, 3800, { attack: 0.004 });
        }
      }

      // 5) Percussion
      this.playPercussion(style, idx, now);

      this.step = (this.step + 1) % track.steps;
    }

    start(mode) {
      if (mode) this.mode = mode;
      if (!this.ensureContext()) return;
      this.stopTimerOnly();
      this.playing = true;
      const track = this.getTrack();
      const stepMs = (60 / track.bpm / 2) * 1000;
      this.scheduleStep();
      this.timer = setInterval(() => this.scheduleStep(), stepMs);
      this.emitState();
    }

    stopTimerOnly() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }

    stop() {
      this.stopTimerOnly();
      this.playing = false;
      this.emitState();
    }

    toggle(mode) {
      if (this.playing) {
        this.stop();
      } else {
        this.start(mode || this.mode);
      }
      return this.playing;
    }

    // Next Track: advance to next song and start playing immediately
    nextTrack(mode) {
      if (mode) this.mode = mode;
      this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
      this.step = 0;
      if (this.muted) {
        this.muted = false;
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
        }
      }
      this.start(this.mode);
      return this.getTrack();
    }

    // Keep user's chosen track when switching 3ds Max / Unity theme
    setMode(mode) {
      if (this.mode === mode) return;
      this.mode = mode;
      this.emitState();
    }

    // Backwards-compatible alias if anything still calls stepOnce
    stepOnce(mode) {
      return this.nextTrack(mode);
    }

    toggleMute() {
      this.muted = !this.muted;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
      }
      this.emitState();
      return this.muted;
    }

    emitState() {
      if (typeof this.onStateChange === "function") {
        const track = this.getTrack();
        this.onStateChange({
          playing: this.playing,
          muted: this.muted,
          mode: this.mode,
          trackIndex: this.trackIndex,
          trackCount: TRACKS.length,
          trackId: track.id,
          trackName: track.name,
          trackMood: track.mood
        });
      }
    }
  }

  WorkstationMidiPlayer.TRACKS = TRACKS;
  global.WorkstationMidiPlayer = WorkstationMidiPlayer;
})(window);
