import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';

import { Route, Routes, Navigate, Link, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TabsPage from './pages/TabsPage/TabsPage';

export const App = () => {
  const { pathname } = useLocation();

  return (
    <>
      <nav
        className="navbar is-light is-fixed-top is-mobile has-shadow"
        data-cy="Nav"
      >
        <div className="container">
          <div className="navbar-brand">
            <Link
              to="/"
              className={`navbar-item ${pathname === '/' ? 'is-active' : ''}`}
            >
              Home
            </Link>

            <Link
              to="/tabs"
              className={`navbar-item ${
                pathname === '/tabs' || pathname.startsWith('/tabs/')
                  ? 'is-active'
                  : ''
              }`}
            >
              Tabs
            </Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />

        <Route path="/tabs">
          <Route index element={<TabsPage />} />
          <Route path=":tabId" element={<TabsPage />} />
        </Route>

        <Route
          path="*"
          element={
            <>
              <div className="section">
                <div className="container">
                  <h1 className="title">Page not found</h1>
                </div>
              </div>
            </>
          }
        />
      </Routes>
    </>
  );
};
