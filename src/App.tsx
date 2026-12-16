import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import classNames from 'classnames';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';
import TabsPage from './components/TabsPage';

export const App = () => {
  const location = useLocation();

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
              className={classNames('navbar-item', {
                'is-active': location.pathname === '/',
              })}
            >
              Home
            </Link>
            <Link
              to="/tabs"
              className={classNames('navbar-item', {
                'is-active':
                  location.pathname === '/tabs' ||
                  location.pathname.startsWith('/tabs/'),
              })}
            >
              Tabs
            </Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/home" element={<Navigate to={'/'} />} />
        <Route
          path="/"
          element={
            <div className="section">
              <div className="container">
                <h1 className="title">Home page</h1>
              </div>
            </div>
          }
        />
        <Route path="tabs">
          <Route index element={<TabsPage />} />

          <Route path=":tabId" element={<TabsPage />} />
        </Route>
        <Route
          path="*"
          element={
            <div className="section">
              <div className="container">
                <h1 className="title">Page not found</h1>
              </div>
            </div>
          }
        />
      </Routes>
    </>
  );
};
