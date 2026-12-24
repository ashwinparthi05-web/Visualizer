export interface WorldActionFeedback {
  toast?: string;
  toastColor?: string;
  scoreDelta?: number;
  xpDelta?: number;
  triggers?: string[];
  achievements?: string[];
  sound?: 'tick' | 'swap' | 'value' | 'success' | 'error';
}

export type FeedbackCallback = (fb: WorldActionFeedback) => void;

export interface WorldStatItem {
  label: string;
  value: string;
  accent?: string;
}

export interface WorldController {
  init(w: number, h: number): void;
  update(dt: number, w: number, h: number): void;
  draw(ctx: CanvasRenderingContext2D, w: number, h: number): void;
  onPointerDown?(x: number, y: number): void;
  onPointerMove?(x: number, y: number): void;
  onPointerUp?(): void;
  runAction(action: string, payload?: Record<string, number | string>): void;
  getQuickStats(): WorldStatItem[];
  getComplexity(): { time: string; space: string; op: string };
}
