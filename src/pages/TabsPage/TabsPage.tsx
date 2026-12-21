import { useParams } from 'react-router-dom';
import Tabs from './Tabs';

const TabsPage = () => {
  const { tabId } = useParams();

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Tabs page</h1>
        <Tabs tabId={tabId} />
      </div>
    </div>
  );
};

export default TabsPage;
