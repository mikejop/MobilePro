
export enum Tab {
  SETUP = 'SETUP',
  LIGHT_LAB = 'LIGHT_LAB',
  MOVEMENT = 'MOVEMENT',
  EDITING = 'EDITING',
  DICTIONARY = 'DICTIONARY',
  FAVORITES = 'FAVORITES'
}

export type LessonId = 
  // Module 1
  | 'INTRO' | 'STORYTELLING' | 'MACHINE' | 'CHEAP_SETUP' | 'SCENARIO' | 'APPS'
  // Module 2
  | 'MATERIALS' | 'GEOMETRY' | 'QUALITY' | 'PRACTICE'
  // Module 3
  | 'COMPOSITION' | 'CINEMATIC_MOVEMENT' | 'FILMING_WORKFLOW'
  // Module 4
  | 'INSTAGRAM_EDITING' | 'MOBILE_EDITING' | 'DAVINCI_RESOLVE';

export interface UserSession {
  isAuthenticated: boolean;
  emailOrCode: string | null;
}
