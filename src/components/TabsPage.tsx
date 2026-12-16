import { useParams } from 'react-router-dom';
import { tabs } from '../data/tabs';
import { Tabs } from './Tabs';

export default function TabsPage() {
  const { tabId } = useParams();

  const selectedTab = tabs.find(tab => tab.id === tabId);

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Tabs page</h1>
        <Tabs tabs={tabs} selectedTabId={tabId || ''} />

        {!selectedTab && (
          <div className="block" data-cy="TabContent">
            Please select a tab
          </div>
        )}
      </div>
    </div>
  );
}
