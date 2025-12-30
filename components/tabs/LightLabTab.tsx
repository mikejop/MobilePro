
import React from 'react';
import { LessonId } from '../../types';
import MaterialsModule from '../modules/MaterialsModule';
import LightGeometryModule from '../modules/LightGeometryModule';
import LightQualityModule from '../modules/LightQualityModule';
import LightPracticeModule from '../modules/LightPracticeModule';

interface LightLabTabProps {
  activeLesson?: LessonId;
}

const LightLabTab: React.FC<LightLabTabProps> = ({ activeLesson }) => {
  // Default to MATERIALS if no active lesson provided (or if switching from another tab)
  // However, Dashboard logic should handle passing the correct lesson if implemented correctly.
  // Fallback logic for robustness:
  
  const renderModule = () => {
    switch (activeLesson) {
      case 'MATERIALS':
        return <MaterialsModule />;
      case 'GEOMETRY':
        return <LightGeometryModule />;
      case 'QUALITY':
        return <LightQualityModule />;
      case 'PRACTICE':
        return <LightPracticeModule />;
      default:
        // Fallback or Intro for Module 2 if needed, 
        // but Materials seems like the good starting point
        return <MaterialsModule />;
    }
  };

  return (
    <div className="w-full">
        {renderModule()}
    </div>
  );
};

export default LightLabTab;
