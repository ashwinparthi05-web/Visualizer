import React, { useState } from 'react';
import {
  Compass,
  Eye,
  EyeOff,
  Grid,
  Keyboard,
  Moon,
  MousePointer2,
  Navigation,
  RotateCcw,
  Route,
  Volume2,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { MapDriveMode, MapTelemetry } from './background/savanna/SavannaLivingLayer';
import { ZONE_WAYPOINTS, ZoneWaypoint } from './background/savanna/savannaWorld';

export type MapPaperTint = 'sketch' | 'sepia';

interface MapExplorerViewProps {
  driveMode: MapDriveMode;
  onDriveModeChange: (m: MapDriveMode) => void;
  showTrail: boolean;
  onToggleTrail: () => void;
  showPhysics: boolean;
  onTogglePhysics: () => void;
  paperTint: MapPaperTint;
  onPaperTintChange: (t: MapPaperTint) => void;
  onDispatch: (wp: ZoneWaypoint) => void;
  onHonk: () => void;
  onReset: () => void;
  telemetry: MapTelemetry;
}

/**
 * Dedicated full-bleed interactive Expedition Map Playground ("Map" navbar module).
 * Leaves 90%+ of the viewport open so users can drive the hand-drawn 4×4 across the
 * Savanna Wildlife Preserve (Follow Mouse, Auto Patrol, or WASD Manual Drive),
 * fast-travel between biomes, inspect obstacle-avoidance geometry, and honk at wildlife!
 */
export const MapExplorerView: React.FC<MapExplorerViewProps> = ({
  driveMode,
  onDriveModeChange,
  showTrail,
  onToggleTrail,
  showPhysics,
  onTogglePhysics,
  paperTint,
  onPaperTintChange,
  onDispatch,
  onHonk,
  onReset,
  telemetry,
}) => {
  const { isDark } = useTheme();
  const [hudHidden, setHudHidden] = useState(false);
  const [activeLore, setActiveLore] = useState<ZoneWaypoint>(ZONE_WAYPOINTS[0]);

  const cardCls = isDark
    ? 'sv-hud-card bg-[#07162a]/86 border border-[#7fd8ff]/50 text-[#eaf4ff] shadow-[0_6px_22px_rgba(2,8,20,0.65)] backdrop-blur-md rounded-[8px]'
    : 'sv-hud-card bg-[#f7f4ec]/90 border-[1.5px] border-[#2e2d28] text-[#24231f] shadow-[2.5px_3px_0_rgba(46,45,40,0.28)] backdrop-blur-sm rounded-[6px]';

  const pillCls = (active: boolean) =>
    isDark
      ? active
        ? 'bg-[#133154] border-[#7fd8ff] text-[#7fd8ff] shadow-[0_0_10px_rgba(127,216,255,0.25)]'
        : 'bg-[#0a1d36]/80 border-[#5a87a8]/55 text-[#9fb9d3] hover:border-[#7fd8ff] hover:text-[#eaf4ff]'
      : active
      ? 'bg-[#2c2b27] border-[#22211e] text-[#f7f5ef]'
      : 'bg-[#fdfcf8]/90 border-[#6e6c64] text-[#2c2b27] hover:bg-[#eae6dc]';

  if (hudHidden) {
    return (
      <div className="relative flex-1 overflow-hidden pointer-events-none">
        <button
          type="button"
          onClick={() => setHudHidden(false)}
          className={`pointer-events-auto absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold ${cardCls} hover:scale-[1.03] transition-transform`}
        >
          <Eye className="w-3.5 h-3.5" />
          Show Map HUD
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex-1 overflow-hidden pointer-events-none select-none">
      {/* Top-Left: Live Field Telemetry Chip */}
      <div className={`pointer-events-auto absolute top-4 left-4 px-3.5 py-2.5 max-w-[260px] ${cardCls}`}>
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.12em] opacity-80">
            {isDark ? <Moon className="w-3.5 h-3.5 text-[#a7d4ff]" /> : <Compass className="w-3.5 h-3.5" />}
            {isDark ? 'Night Safari' : 'Field Telemetry'}
          </span>
          <button
            type="button"
            onClick={() => setHudHidden(true)}
            title="Hide HUD to enjoy pure full-bleed map"
            className="opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Hide Map HUD"
          >
            <EyeOff className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="font-bold text-[14px] leading-tight">{telemetry.zone}</div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] font-mono tabular-nums opacity-85">
          <span>
            {telemetry.terrain}
            {telemetry.terrain === 'FORDING WATER' ? ` ${telemetry.depthPct}%` : ''}
          </span>
          <span>{telemetry.speedKmh} km/h</span>
          <span className="opacity-70">
            ({telemetry.x}, {telemetry.y})
          </span>
        </div>

        {driveMode === 'manual' && (
          <div className="mt-2 pt-1.5 border-t border-current/15 text-[10px] font-mono opacity-80">
            Use <b>WASD / Arrows</b> to drive · <b>Space</b> to honk!
          </div>
        )}
      </div>

      {/* Bottom-Left: Selected Zone Lore & DSA Analogy Card */}
      <div className={`pointer-events-auto hidden md:block absolute bottom-5 left-5 p-3 max-w-[290px] ${cardCls}`}>
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-bold">{activeLore.label}</span>
          <span
            className={`px-1.5 py-0.5 text-[9.5px] font-mono font-bold rounded ${
              isDark ? 'bg-[#133154] text-[#5ce1c6]' : 'bg-[#e6e3da] text-[#3a3934]'
            }`}
          >
            {activeLore.dsaTag}
          </span>
        </div>
        <p className="text-[11.5px] leading-snug opacity-85">{activeLore.note}</p>
      </div>

      {/* Bottom-Center: Compact Interactive Expedition Control Dock */}
      <div className={`pointer-events-auto absolute bottom-5 left-1/2 -translate-x-1/2 px-3 py-2.5 flex flex-col items-center gap-2 max-w-[94vw] ${cardCls}`}>
        {/* Row 1: Drive Mode + Action Toggles */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {(
            [
              { id: 'follow', label: 'Follow', icon: MousePointer2 },
              { id: 'patrol', label: 'Patrol', icon: Navigation },
              { id: 'manual', label: 'WASD', icon: Keyboard },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onDriveModeChange(id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-mono font-bold transition-all ${pillCls(
                driveMode === id
              )}`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}

          <span className="mx-0.5 h-4 w-[1px] bg-current/20 hidden sm:inline-block" />

          <button
            type="button"
            onClick={onHonk}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-[11px] font-mono font-bold transition-all ${pillCls(false)}`}
            title="Honk horn & scatter nearby wildlife!"
          >
            <Volume2 className="w-3.5 h-3.5" />
            Honk
          </button>

          <button
            type="button"
            onClick={onToggleTrail}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-[11px] font-mono font-bold transition-all ${pillCls(showTrail)}`}
            title="Toggle tire-track expedition trail"
          >
            <Route className="w-3.5 h-3.5" />
            Trail
          </button>

          <button
            type="button"
            onClick={onTogglePhysics}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-[11px] font-mono font-bold transition-all ${pillCls(showPhysics)}`}
            title="Show surveyor coordinate grid & obstacle avoidance radii"
          >
            <Grid className="w-3.5 h-3.5" />
            Obstacles
          </button>

          {!isDark && (
            <button
              type="button"
              onClick={() => onPaperTintChange(paperTint === 'sketch' ? 'sepia' : 'sketch')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-[11px] font-mono font-bold transition-all ${pillCls(paperTint === 'sepia')}`}
              title="Toggle paper finish between watercolor atlas & aged sepia"
            >
              {paperTint === 'sketch' ? 'Color' : 'Sepia'}
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-mono font-bold transition-all ${pillCls(false)}`}
            title="Reset 4×4 back to River Bend Camp (HQ)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Row 2: Fast-Travel Biome Waypoints */}
        <div className="flex flex-wrap items-center justify-center gap-1">
          {ZONE_WAYPOINTS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              onClick={() => {
                setActiveLore(wp);
                onDispatch(wp);
              }}
              className={`px-2 py-0.5 rounded border text-[10.5px] font-medium transition-all ${pillCls(
                activeLore.id === wp.id
              )}`}
            >
              {wp.shortLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
