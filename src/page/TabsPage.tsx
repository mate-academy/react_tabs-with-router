import React from 'react';
import { Title } from '../data/title';
import { tabs } from '../data/tabs';
import { NavLink, useParams } from 'react-router-dom';
import cn from 'classnames';

export const TabsPage: React.FC = () => {
  const { tabId } = useParams();

  const selectedTab = tabs.find(tab => tab.id === tabId);

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">{Title.TabsPage}</h1>

        <div className="tabs is-boxed">
          <ul>
            {tabs.map(tab => (
              <li
                key={tab.id}
                data-cy="Tab"
                className={cn({
                  'is-active': tabId === tab.id,
                })}
              >
                <NavLink to={`../${tab.id}`}>{tab.title}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="block" data-cy="TabContent">
          {selectedTab ? (
            <h1 className="title">{selectedTab.content}</h1>
          ) : (
            <p>Please select a tab</p>
          )}
        </div>
      </div>
    </div>
  );
};
