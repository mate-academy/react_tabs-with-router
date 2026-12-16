import { Link, useParams } from 'react-router-dom';
import { tabs } from '../data/tabs';
import classNames from 'classnames';

export default function TabsPage() {
  const { tabId } = useParams();

  const selectedTab = tabs.find(tab => tab.id === tabId);

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Tabs page</h1>
        <div className="tabs is-boxed">
          <ul>
            {tabs.map(tab => (
              <li
                key={tab.id}
                data-cy="Tab"
                className={classNames({ 'is-active': tab.id === tabId })}
              >
                <Link to={`/tabs/${tab.id}`}>{tab.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        {!selectedTab ? (
          <div className="block" data-cy="TabContent">
            Please select a tab
          </div>
        ) : (
          <div className="block" data-cy="TabContent">
            {selectedTab.content}
          </div>
        )}
      </div>
    </div>
  );
}
