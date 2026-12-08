/* ============================================================================
 * Workstation MIDI-Style BGM Engine (Zero-Dependency Web Audio Synthesizer)
 * - Two original General-MIDI / FM-style looping workstation tracks:
 *   1) "max"   : 3ds Max Studio MIDI (108 BPM, warm GM Electric Piano + Synth Bass + Bell Lead)
 *   2) "unity" : Unity + ASE Shader MIDI (116 BPM, glassy FM Arp + Soft Pad + Pluck Bass)
 * - Starts/stops cleanly on user Play interaction (no autoplay violations, 0 KB audio assets).
 * ============================================================================ */
(function (global) {
  "use strict";

  function midiToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }

  // Track A: 3ds Max 2026 — Warm nostalgic 3D Studio GM MIDI (108 BPM, 32 eighth-note steps = 4 bars)
  // Progression: Cmaj9 -> Am9 -> Fmaj7 -> G6
  const TRACK_MAX = {
    name: "Max Studio MIDI",
    bpm: 108,
    steps: 32,
    chords: {
      0:  [60, 64, 67, 71, 74], // Cmaj9
      8:  [57, 60, 64, 67, 71], // Am9
      16: [53, 57, 60, 64],     // Fmaj7
      24: [55, 59, 62, 64, 67]  // G6
    },
    bass: [
      48, 0, 0, 48,  55, 0, 52, 0,
      45, 0, 0, 45,  52, 0, 48, 0,
      41, 0, 0, 41,  48, 0, 45, 0,
      43, 0, 47, 0,  50, 0, 47, 0
    ],
    lead: [
      76, 0, 74, 72,  0, 71, 72, 0,
      79, 0, 76, 0,   74, 0, 72, 71,
      69, 0, 72, 76,  0, 74, 72, 0,
      74, 0, 76, 74,  71, 0, 67, 0
    ],
    arp: [
      64, 67, 71, 67,  64, 67, 74, 71,
      60, 64, 67, 64,  60, 64, 71, 67,
      57, 60, 64, 60,  57, 60, 67, 64,
      59, 62, 67, 62,  59, 64, 67, 62
    ]
  };

  // Track B: Unity + ASE — Crisp Shader-Node FM MIDI (116 BPM, 32 eighth-note steps = 4 bars)
  // Progression: Dm9 -> Bbmaj7 -> C6 -> Am7
  const TRACK_UNITY = {
    name: "Unity Shader MIDI",
    bpm: 116,
    steps: 32,
    chords: {
      0:  [62, 65, 69, 72, 76], // Dm9
      8:  [58, 62, 65, 69],     // Bbmaj7
      16: [60, 64, 67, 69],     // C6
      24: [57, 60, 64, 67]      // Am7
    },
    bass: [
      50, 0, 50, 0,  57, 0, 53, 0,
      46, 0, 46, 0,  53, 0, 50, 0,
      48, 0, 48, 0,  55, 0, 52, 0,
      45, 0, 48, 0,  52, 0, 48, 0
    ],
    lead: [
      74, 0, 76, 77,  0, 81, 79, 0,
      77, 0, 74, 0,   72, 74, 77, 0,
      76, 0, 79, 76,  0, 74, 72, 0,
      72, 0, 74, 76,  72, 0, 69, 0
    ],
    arp: [
      62, 69, 72, 69,  65, 69, 76, 72,
      58, 65, 69, 65,  62, 65, 74, 69,
      60, 67, 72, 67,  64, 67, 76, 72,
      57, 64, 67, 64,  60, 64, 72, 67
    ]
  };

  class WorkstationMidiPlayer {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.playing = false;
      this.mode = "max";
      this.step = 0;
      this.timer = null;
      this.muted = false;
      this.volume = 0.28;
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
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    getTrack() {
      return this.mode === "unity" ? TRACK_UNITY : TRACK_MAX;
    }

    playVoice(freq, start, dur, type, peakGain, cutoff) {
      if (!this.ctx || !freq) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoff || 2200, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peakGain, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(start);
      osc.stop(start + dur + 0.02);
    }

    playPercussion(stepIdx, start) {
      if (!this.ctx) return;
      // Soft MIDI kick on beats 0, 4, 8...
      if (stepIdx % 4 === 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(115, start);
        osc.frequency.exponentialRampToValueAtTime(42, start + 0.09);
        gain.gain.setValueAtTime(0.22, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 0.13);
      }
      // Subtle closed hi-hat pulse on offbeats
      if (stepIdx % 2 === 1) {
        const bufSize = Math.floor(this.ctx.sampleRate * 0.035);
        const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const hp = this.ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.setValueAtTime(6500, start);
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.045, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.035);
        src.connect(hp);
        hp.connect(gain);
        gain.connect(this.masterGain);
        src.start(start);
      }
    }

    scheduleStep() {
      if (!this.playing || !this.ctx) return;
      const track = this.getTrack();
      const now = this.ctx.currentTime + 0.02;
      const eighthSec = 60 / track.bpm / 2;
      const idx = this.step % track.steps;

      // 1) Warm Electric-Piano / Pad Chord on bar start
      if (track.chords[idx]) {
        const chordDur = eighthSec * 7.6;
        track.chords[idx].forEach(n => {
          this.playVoice(
            midiToFreq(n),
            now,
            chordDur,
            this.mode === "unity" ? "triangle" : "sine",
            0.055,
            1600
          );
        });
      }

      // 2) Synth Bass
      const bassNote = track.bass[idx];
      if (bassNote) {
        this.playVoice(
          midiToFreq(bassNote),
          now,
          eighthSec * 1.45,
          "triangle",
          0.18,
          680
        );
      }

      // 3) Soft GM Arp
      const arpNote = track.arp[idx];
      if (arpNote) {
        this.playVoice(
          midiToFreq(arpNote),
          now,
          eighthSec * 0.72,
          this.mode === "unity" ? "square" : "triangle",
          this.mode === "unity" ? 0.032 : 0.045,
          this.mode === "unity" ? 1850 : 1450
        );
      }

      // 4) Melodic Lead
      const leadNote = track.lead[idx];
      if (leadNote) {
        this.playVoice(
          midiToFreq(leadNote),
          now,
          eighthSec * 1.35,
          this.mode === "unity" ? "sawtooth" : "square",
          this.mode === "unity" ? 0.048 : 0.052,
          this.mode === "unity" ? 2100 : 1750
        );
      }

      // 5) Gentle Rhythm Pulse
      this.playPercussion(idx, now);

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

    setMode(mode) {
      if (this.mode === mode) return;
      this.mode = mode;
      if (this.playing) {
        // Seamlessly switch MIDI arrangement when workspace changes
        this.step = 0;
        this.start(mode);
      } else {
        this.emitState();
      }
    }

    stepOnce(mode) {
      if (mode) this.mode = mode;
      if (!this.ensureContext()) return;
      const wasPlaying = this.playing;
      this.playing = true;
      this.scheduleStep();
      this.playing = wasPlaying;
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
        this.onStateChange({
          playing: this.playing,
          muted: this.muted,
          mode: this.mode,
          trackName: this.getTrack().name
        });
      }
    }
  }

  global.WorkstationMidiPlayer = WorkstationMidiPlayer;
})(window);
