import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './playCards/playCardScenes.css';
import './oopCards/oopCardScenes.css';
import { OOP_CORE_SCENES } from './oopCards/scenesOopCore';
import { OOP_MASTER_SCENES } from './oopCards/scenesOopMaster';

const ALL_OOP_SCENES: Record<string, (isDark: boolean) => React.ReactNode> = {
  ...OOP_CORE_SCENES,
  ...OOP_MASTER_SCENES,
};

export const OopCardAnimationPreview: React.FC<{ slug: string }> = ({ slug }) => {
  const { isDark } = useTheme();
  const renderScene = ALL_OOP_SCENES[slug] ?? ALL_OOP_SCENES['dependency-injection-lld'];

  return (
    <svg
      viewBox="0 0 240 118"
      preserveAspectRatio="xMidYMid meet"
      className="oc-svg"
      aria-hidden="true"
    >
      {renderScene(isDark)}
    </svg>
  );
};
