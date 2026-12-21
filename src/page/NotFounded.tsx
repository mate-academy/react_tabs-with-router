import React from 'react';
import { Title } from '../data/title';

export const NotFounded: React.FC = () => {
  return (
    <div className="section">
      <div className="container">
        <h1 className="title">{Title.NotFound}</h1>
      </div>
    </div>
  );
};
