declare module "vanta/dist/vanta.waves.min.js" {
  export interface VantaEffect {
    destroy(): void;
  }

  export interface VantaOptions {
    el: HTMLElement;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    shininess?: number;
    waveHeight?: number;
    waveSpeed?: number;
    zoom?: number;
  }

  const VANTA: {
    default(options: VantaOptions): VantaEffect;
  };

  export default VANTA;
}
