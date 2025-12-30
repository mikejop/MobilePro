
import React from 'react';
import { LessonId } from '../../types';
import FundamentalsModule from '../modules/FundamentalsModule';
import StorytellingModule from '../modules/StorytellingModule';
import MachineModule from '../modules/MachineModule';
import CheapSetupModule from '../modules/CheapSetupModule';
import ScenarioModule from '../modules/ScenarioModule';
import AppsModule from '../modules/AppsModule';

interface SetupTabProps {
  activeLesson: LessonId;
}

const SetupTab: React.FC<SetupTabProps> = ({ activeLesson }) => {
  return (
    <div className="w-full">
        {(() => {
          switch (activeLesson) {
            case 'STORYTELLING':
              return <StorytellingModule />;
            case 'MACHINE':
              return <MachineModule />;
            case 'CHEAP_SETUP':
              return <CheapSetupModule />;
            case 'SCENARIO':
              return <ScenarioModule />;
            case 'APPS':
              return <AppsModule />;
            default:
              return <FundamentalsModule />;
          }
        })()}
    </div>
  );
};

export default SetupTab;
