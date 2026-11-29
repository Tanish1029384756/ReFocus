import { AmbientSound } from '../types/refocus';

class RefocusAudioEngine {
  private ctx: AudioContext | null = null;
  private activeNodes: AudioNode[] = [];
  private currentSound: AmbientSound = 'silent';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public stopAmbient(): void {
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // ignore already stopped nodes
      }
    });
    this.activeNodes = [];
    this.currentSound = 'silent';
  }

  public setAmbientSound(sound: AmbientSound): void {
    if (sound === this.currentSound) return;
    this.stopAmbient();
    if (sound === 'silent') return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.currentSound = sound;

    if (sound === 'rain' || sound === 'brown-noise') {
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        if (sound === 'brown-noise') {
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 2.4;
        } else {
          // Soft rain texture
          data[i] = (lastOut + 0.06 * white) / 1.06;
          lastOut = data[i];
          data[i] *= 1.3;
        }
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = sound === 'rain' ? 'bandpass' : 'lowpass';
      filter.frequency.value = sound === 'rain' ? 900 : 320;
      filter.Q.value = sound === 'rain' ? 0.55 : 0.7;

      const gain = ctx.createGain();
      gain.gain.value = sound === 'rain' ? 0.14 : 0.18;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      this.activeNodes.push(noise, filter, gain);
      return;
    }

    if (sound === 'deep-pad') {
      const freqs = [110, 164.81, 220];
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.045;
      masterGain.connect(ctx.destination);
      this.activeNodes.push(masterGain);

      freqs.forEach((f) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 420;

        osc.connect(filter);
        filter.connect(masterGain);
        osc.start();
        this.activeNodes.push(osc, filter);
      });
    }
  }

  public playCompletionChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const start = now + idx * 0.12;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.9);
    });
  }
}

export const audioEngine = new RefocusAudioEngine();
