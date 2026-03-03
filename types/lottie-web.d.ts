declare module "lottie-web" {
  export interface AnimationItem {
    destroy(): void;
  }

  export interface LoadAnimationOptions {
    container: HTMLElement;
    renderer?: "svg" | "canvas" | "html";
    loop?: boolean | number;
    autoplay?: boolean;
    path?: string;
    animationData?: object;
    rendererSettings?: {
      preserveAspectRatio?: string;
    };
  }

  export function loadAnimation(options: LoadAnimationOptions): AnimationItem;
}
