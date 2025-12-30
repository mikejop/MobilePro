
import React from 'react';
import { LessonId } from '../../types';
import InstagramEditingModule from '../modules/InstagramEditingModule';
import MobileEditingModule from '../modules/MobileEditingModule';
import DaVinciModule from '../modules/DaVinciModule';

interface EditingTabProps {
  activeLesson?: LessonId;
}

const EditingTab: React.FC<EditingTabProps> = ({ activeLesson }) => {
  
  const renderModule = () => {
    switch (activeLesson) {
      case 'INSTAGRAM_EDITING':
        return <InstagramEditingModule />;
      case 'MOBILE_EDITING':
        return <MobileEditingModule />;
      case 'DAVINCI_RESOLVE':
        return <DaVinciModule />;
      default:
        // Default fallback
        return <InstagramEditingModule />;
    }
  };

  return (
    <div className="w-full">
        {renderModule()}
    </div>
  );
};

export default EditingTab;
