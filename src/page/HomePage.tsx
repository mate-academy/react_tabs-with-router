import React from 'react';
import { Title } from '../data/title';

export const HomePage: React.FC = () => {
  return (
    <div className="section">
      <div className="container">
        <h1 className="title">{Title.HomePage}</h1>
      </div>
    </div>
  );
};
