import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { MiniGameSlug } from '../games/gameCatalog';
import { CategoryAnimationPreview } from './CategoryMiniAnimations';
import './playCards/playCardScenes.css';
import { DSA_QUEST_SCENES } from './playCards/scenesDsaQuest';
import { ORIGINAL_SCENES } from './playCards/scenesOriginals';
import { WORLD_SCENES } from './playCards/scenesWorlds';

const ALL_SCENES: Record<string, (isDark: boolean) => React.ReactNode> = {
  ...DSA_QUEST_SCENES,
  ...WORLD_SCENES,
  ...ORIGINAL_SCENES,
};

export const PlayCardAnimationPreview: React.FC<{ slug: MiniGameSlug; category: string }> = ({
  slug,
  category,
}) => {
  const { isDark } = useTheme();
  const renderScene = ALL_SCENES[slug];

  if (!renderScene) {
    return (
      <div className="w-full h-[116px] overflow-hidden flex items-center justify-center">
        <CategoryAnimationPreview category={category} />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 240 116"
      preserveAspectRatio="xMidYMid meet"
      className="pc-svg"
      aria-hidden="true"
    >
      {renderScene(isDark)}
    </svg>
  );
};
