import { HashRouter, Route, Routes } from 'react-router-dom';
import { App } from './App';
import { HomePage } from './page/HomePage';
import { TabsPage } from './page/TabsPage';
import { NotFounded } from './page/NotFounded';
import { Navigate } from 'react-router-dom';

export const Root = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />

          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="tabs">
            <Route index element={<TabsPage />} />
            <Route path=":tabId?" element={<TabsPage />} />
          </Route>

          <Route path="*" element={<NotFounded />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};
