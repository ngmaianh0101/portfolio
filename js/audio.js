/* ==========================================================================
   8-BIT CHIPTUNE WEB AUDIO SYNTHESIZER (BGM + SFX)
   ========================================================================== */

(function () {
  class MarioAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.bgmEnabled = false;
      this.sfxEnabled = true;
      this.theme = "light";
      this.loopTimer = null;
      this.stepIndex = 0;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.25;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    midiToFreq(midi) {
      return 440 * Math.pow(2, (midi - 69) / 12);
    }

    playTone(freq, duration, type = "square", volume = 0.2, delay = 0, slideTo = null) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), start + duration);
      }

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(start);
      osc.stop(start + duration + 0.02);
    }

    playNoise(duration = 0.06, volume = 0.12, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;
      const sampleRate = ctx.sampleRate;
      const frameCount = Math.floor(sampleRate * duration);
      const buffer = ctx.createBuffer(1, frameCount, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < frameCount; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 1800;

      const gain = ctx.createGain();
      const start = ctx.currentTime + delay;
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      source.start(start);
    }

    playSfx(name) {
      if (!this.sfxEnabled) return;
      if (!this.ensureContext()) return;

      switch (name) {
        case "jump":
          this.playTone(320, 0.16, "square", 0.18, 0, 760);
          break;
        case "coin":
          this.playTone(987.77, 0.08, "square", 0.18, 0);
          this.playTone(1318.51, 0.24, "square", 0.18, 0.07);
          break;
        case "powerup":
          [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, idx) => {
            this.playTone(f, 0.075, "square", 0.15, idx * 0.05);
          });
          break;
        case "bump":
          this.playTone(180, 0.08, "triangle", 0.24, 0, 95);
          break;
        case "stomp":
          this.playTone(260, 0.09, "sawtooth", 0.18, 0, 85);
          this.playNoise(0.05, 0.12, 0.02);
          break;
        case "pipe":
          [440, 349, 293, 220, 165].forEach((f, idx) => {
            this.playTone(f, 0.08, "square", 0.16, idx * 0.045);
          });
          break;
        case "hurt":
          this.playTone(360, 0.12, "sawtooth", 0.2, 0, 140);
          this.playTone(260, 0.18, "sawtooth", 0.18, 0.1, 90);
          break;
        case "stageClear":
          [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
            const dur = idx === 6 ? 0.35 : 0.09;
            this.playTone(f, dur, "square", 0.18, idx * 0.085);
          });
          break;
        default:
          this.playTone(720, 0.05, "square", 0.1, 0);
          break;
      }
    }

    getOverworldPattern() {
      // Cheerful 32-step original Mario-style Overworld tribute loop (C Major)
      return {
        tempoMs: 145,
        lead: [
          76, 76, null, 76, null, 72, 76, null,
          79, null, null, null, 67, null, null, null,
          72, null, null, 67, null, null, 64, null,
          null, 69, null, 71, null, 70, 69, null,
          67, 76, 79, 81, null, 77, 79, null,
          76, null, 72, 74, 71, null, null, null
        ],
        bass: [
          50, null, 55, null, 48, null, 55, null,
          43, null, 55, null, 43, null, 47, null,
          48, null, 55, null, 43, null, 52, null,
          45, null, 52, null, 43, null, 50, null,
          48, null, 52, null, 41, null, 48, null,
          43, null, 48, null, 43, null, 47, null
        ]
      };
    }

    getUndergroundPattern() {
      // Moody 32-step Underground Cave 8-bit groove (A Minor / C Minor vibe)
      return {
        tempoMs: 155,
        lead: [
          60, 72, 57, 69, 58, 70, null, null,
          60, 72, 57, 69, 58, 70, null, null,
          53, 65, 50, 62, 51, 63, null, null,
          53, 65, 50, 62, 51, 63, 62, 60
        ],
        bass: [
          48, null, 45, null, 46, null, 43, null,
          48, null, 45, null, 46, null, 43, null,
          41, null, 38, null, 39, null, 43, null,
          41, null, 38, null, 43, null, 47, null
        ]
      };
    }

    startBgm() {
      if (!this.ensureContext()) return;
      this.stopBgmLoop();
      this.bgmEnabled = true;

      const pattern = this.theme === "dark" ? this.getUndergroundPattern() : this.getOverworldPattern();
      const tick = () => {
        if (!this.bgmEnabled) return;
        const p = this.theme === "dark" ? this.getUndergroundPattern() : this.getOverworldPattern();
        const idx = this.stepIndex % p.lead.length;
        const leadNote = p.lead[idx];
        const bassNote = p.bass[idx];

        if (leadNote !== null) {
          this.playTone(this.midiToFreq(leadNote), 0.11, "square", 0.085);
        }
        if (bassNote !== null) {
          this.playTone(this.midiToFreq(bassNote), 0.13, "triangle", 0.12);
        }
        if (idx % 4 === 2) {
          this.playNoise(0.03, 0.035);
        }
        this.stepIndex++;
      };

      tick();
      this.loopTimer = window.setInterval(tick, pattern.tempoMs);
    }

    stopBgmLoop() {
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
    }

    stopBgm() {
      this.bgmEnabled = false;
      this.stopBgmLoop();
    }

    toggleBgm() {
      if (this.bgmEnabled) {
        this.stopBgm();
      } else {
        this.startBgm();
      }
      return this.bgmEnabled;
    }

    setTheme(theme) {
      this.theme = theme;
      if (this.bgmEnabled) {
        this.stepIndex = 0;
        this.startBgm();
      }
    }
  }

  window.MarioAudio = new MarioAudioEngine();
})();
