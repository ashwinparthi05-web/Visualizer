export type MascotTheme = 'comic' | 'blueprint';

export type MascotEdge = 'top' | 'right' | 'bottom' | 'left';

export type MascotPhase = 'pre-enter' | 'peep' | 'enter' | 'exiting';

export type EntryStyleId =
  | 'edge-peek-ease'
  | 'rope-pendulum-drop'
  | 'parachute-drift-in'
  | 'scurry-dash-in'
  | 'hop-perch-in'
  | 'swoop-bank-in';

export type ExitStyleId =
  | 'retreat-tiptoe'
  | 'hoist-up-rope'
  | 'glide-away'
  | 'scurry-dash-out'
  | 'leap-drop-out';

export type ReactionAnimId =
  | 'dodge-scurry'
  | 'startle-hop'
  | 'salute'
  | 'spin-flip'
  | 'bonk-wobble'
  | 'confetti-stamp'
  | 'duck-under'
  | 'dizzy-orbit';

export type MicroFxKind =
  | 'puff'
  | 'stamp'
  | 'spark'
  | 'ring'
  | 'paper'
  | 'stars'
  | 'none';

export interface MascotSpec {
  id: string;
  name: string;
  theme: MascotTheme;
  preferredEdges: readonly MascotEdge[];
  entryStyle: EntryStyleId;
  idleStyle: string;
  exitStyle: ExitStyleId;
  hoverLabel: string;
  hoverPreferredReaction: ReactionAnimId;
  clickLabel: string;
  clickPreferredReaction: ReactionAnimId;
  clickBubble: string;
  clickFx: MicroFxKind;
  accentHex: string;
  faceDir: 'right' | 'left' | 'front';
}

export interface EdgeSlot {
  id: string;
  edge: MascotEdge;
  percent: number;
  denseAllowed: boolean;
  compactAllowed: boolean;
}

export interface ActiveMascot {
  instanceId: string;
  spec: MascotSpec;
  edge: MascotEdge;
  slotId: string;
  percent: number;
  phase: MascotPhase;
  spawnedAt: number;
  enterEndMs: number;
  activeReaction: ReactionAnimId | null;
  reactionNonce: number;
  reactionUntilMs: number;
  bubbleText: string | null;
  bubbleNonce: number;
  bubbleUntilMs: number;
  fxKind: MicroFxKind;
  fxNonce: number;
  fxUntilMs: number;
  lastHoverAt: number;
  lastProximityAt: number;
}
