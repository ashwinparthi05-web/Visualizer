import React from 'react';
import {
  ChalkPigeonArt,
  CoffeeMugArt,
  NewsboyFrogArt,
  PenKnightArt,
  PilotDuckArt,
  TinyDetectiveArt,
} from './comicArtA';
import {
  CompassFoxArt,
  MonocleBookwormArt,
  StampBadgerArt,
  StickyNinjaArt,
  StopwatchSnailArt,
  TypewriterGremlinArt,
} from './comicArtB';

interface ComicMascotArtProps {
  id: string;
  size?: number;
}

/**
 * 12 richly illustrated Sunday Print Comic Strip mascots (viewBox 0 0 120 120)
 * matching warm watercolor washes, crisp #231F20 ink linework, and fine hatching.
 */
export const ComicMascotArt: React.FC<ComicMascotArtProps> = ({ id, size }) => {
  const renderArt = () => {
    switch (id) {
      case 'tiny-detective':
        return <TinyDetectiveArt />;
      case 'chalk-pigeon':
        return <ChalkPigeonArt />;
      case 'newsboy-frog':
        return <NewsboyFrogArt />;
      case 'coffee-mug':
        return <CoffeeMugArt />;
      case 'pen-knight':
        return <PenKnightArt />;
      case 'pilot-duck':
        return <PilotDuckArt />;
      case 'compass-fox':
        return <CompassFoxArt />;
      case 'stopwatch-snail':
        return <StopwatchSnailArt />;
      case 'monocle-bookworm':
        return <MonocleBookwormArt />;
      case 'stamp-badger':
        return <StampBadgerArt />;
      case 'typewriter-gremlin':
        return <TypewriterGremlinArt />;
      case 'sticky-ninja':
      default:
        return <StickyNinjaArt />;
    }
  };

  return (
    <svg
      width={size ?? '100%'}
      height={size ?? '100%'}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="mascot-svg comic-mascot-svg"
    >
      {renderArt()}
    </svg>
  );
};
