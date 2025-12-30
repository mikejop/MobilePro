
import React from 'react';
import { LessonId } from '../../types';
import CompositionModule from '../modules/CompositionModule';
import CinematicMovementModule from '../modules/CinematicMovementModule';
import FilmingWorkflowModule from '../modules/FilmingWorkflowModule';

interface MovementTabProps {
  activeLesson?: LessonId;
}

const MovementTab: React.FC<MovementTabProps> = ({ activeLesson }) => {
  
  const renderModule = () => {
    switch (activeLesson) {
      case 'COMPOSITION':
        return <CompositionModule />;
      case 'CINEMATIC_MOVEMENT':
        return <CinematicMovementModule />;
      case 'FILMING_WORKFLOW':
        return <FilmingWorkflowModule />;
      default:
        // Default fallback to Composition if accessed directly or undefined
        return <CompositionModule />;
    }
  };

  return (
    <div className="w-full">
        {renderModule()}
    </div>
  );
};

export default MovementTab;
