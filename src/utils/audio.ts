// Complete audio removal per user specification - no sound effects, no audio playback
class SoundController {
  public toggleMute(): boolean {
    return true;
  }

  public getMuted(): boolean {
    return true;
  }

  public playClick() {
    // Disabled
  }

  public playHover() {
    // Disabled
  }

  public playSuccess() {
    // Disabled
  }

  public playTone() {
    // Disabled
  }
}

export const soundManager = new SoundController();
