import React from 'react';
import { PowPushPull } from './PowPushPull';
import { GrowthAlignment } from './GrowthAlignment';
import { HeroHubHelp } from './HeroHubHelp';
import { GaryVee } from './GaryVee';
import { SmartContent } from './SmartContent';
import { OrbitMedia } from './OrbitMedia';
import { IDEAL } from './IDEAL';
import { AudienceNeeds } from './AudienceNeeds';
import { PillarsClusters } from './PillarsClusters';
import { ModularContent } from './ModularContent';
import { HubSpoke } from './HubSpoke';
import { BLUF } from './BLUF';

export const FrameworkContents: Record<string, React.ComponentType> = {
  "Pow · Push · Pull": PowPushPull,
  "Growth Alignment": GrowthAlignment,
  "Hero, Hub & Help": HeroHubHelp,
  "GaryVee Framework": GaryVee,
  "Smart Content": SmartContent,
  "Orbit Media (B2B)": OrbitMedia,
  "IDEAL Framework": IDEAL,
  "Audience Needs": AudienceNeeds,
  "Pillars & Clusters": PillarsClusters,
  "Modular Content": ModularContent,
  "Hub & Spoke": HubSpoke,
  "BLUF (Bottom Line Up Front)": BLUF
};