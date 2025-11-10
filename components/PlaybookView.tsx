
import React from 'react';
import { Initiative } from '../types';
import PlaybookCard from './PlaybookCard';

interface PlaybookViewProps {
  initiatives: Initiative[];
}

const PlaybookView: React.FC<PlaybookViewProps> = ({ initiatives }) => {
  return (
    <div className="space-y-6">
      {initiatives.map((initiative, index) => (
        <PlaybookCard key={index} initiative={initiative} />
      ))}
    </div>
  );
};

export default PlaybookView;
