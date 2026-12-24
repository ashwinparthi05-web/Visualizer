import React from 'react';
import {
  BlueprintCatArt,
  BlueprintMouseArt,
  ChalkRobotArt,
  DraftingGoblinArt,
  MadScientistArt,
  ParachutistArt,
} from './blueprintArtA';
import {
  CaliperOwlArt,
  FlagImpArt,
  HoistHelperArt,
  MagnifierSpriteArt,
  TSquareDogArt,
  WrenchGremlinArt,
} from './blueprintArtB';

interface BlueprintMascotArtProps {
  id: string;
  size?: number;
  stepNumber?: number;
}

/**
 * 12 luminous Vintage Blueprint Lab chalk-sketch mascots (viewBox 0 0 120 120)
 * matching crosshatched chalk silhouettes, dashed construction lines, and live step pennant.
 */
export const BlueprintMascotArt: React.FC<BlueprintMascotArtProps> = ({
  id,
  size,
  stepNumber = 7,
}) => {
  const renderArt = () => {
    switch (id) {
      case 'mad-scientist':
        return <MadScientistArt />;
      case 'drafting-goblin':
        return <DraftingGoblinArt />;
      case 'parachutist':
        return <ParachutistArt />;
      case 'chalk-robot':
        return <ChalkRobotArt />;
      case 'blueprint-mouse':
        return <BlueprintMouseArt />;
      case 'blueprint-cat':
        return <BlueprintCatArt />;
      case 'caliper-owl':
        return <CaliperOwlArt />;
      case 'tsquare-dog':
        return <TSquareDogArt />;
      case 'flag-imp':
        return <FlagImpArt stepNumber={stepNumber} />;
      case 'hoist-helper':
        return <HoistHelperArt />;
      case 'magnifier-sprite':
        return <MagnifierSpriteArt />;
      case 'wrench-gremlin':
      default:
        return <WrenchGremlinArt />;
    }
  };

  return (
    <svg
      width={size ?? '100%'}
      height={size ?? '100%'}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="mascot-svg blueprint-mascot-svg"
    >
      {renderArt()}
    </svg>
  );
};
