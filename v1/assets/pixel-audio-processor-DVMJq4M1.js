class PixelAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.phase = 1;
    this.step = Math.min(1, 16000 / sampleRate);
    this.held = new Float32Array(2);
  }

  process(inputs, outputs) {
    const input = inputs[0];
    const output = outputs[0];
    for (let frame = 0; frame < output[0].length; frame++) {
      if (this.phase >= 1 - 1e-9) {
        this.phase -= 1;
        for (let channel = 0; channel < output.length; channel++) {
          const value = input[channel]?.[frame] ?? 0;
          this.held[channel] = Math.max(-128, Math.min(127, Math.round(value * 128))) / 128;
        }
      }
      for (let channel = 0; channel < output.length; channel++)
        output[channel][frame] = this.held[channel];
      this.phase += this.step;
    }
    return true;
  }
}

registerProcessor("cocky-pixel-audio", PixelAudioProcessor);
