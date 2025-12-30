import React from 'react';
import { Sparkline } from './Sparkline';
import { PAS } from './PAS';
import { MountainStructure } from './Mountain';
import { InMediaRes } from './InMediaRes';
import { StoryCircle } from './StoryCircle';
import { StoryBrand } from './StoryBrand';

export const StructureContents: Record<string, React.ComponentType> = {
  'A Estrutura da "Sparkline"': Sparkline,
  'O Método P.A.S.': PAS,
  'A Montanha': MountainStructure,
  'In Media Res': InMediaRes,
  'O Círculo da História': StoryCircle,
  'A Estrutura StoryBrand': StoryBrand,
  // Future structures will be added here
};
