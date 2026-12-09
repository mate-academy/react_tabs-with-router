import classNames from 'classnames';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';

import { Link, Navigate, Route, Routes, useMatch } from 'react-router-dom';

import { TabsPage } from './components/TabsPage';

export const App = () => {
  const isHomeRoute = useMatch('/');
  const isTabsRoute = useMatch('/tabs/*');

  return (
    <>
      <nav
        className="navbar is-light is-fixed-top is-mobile has-shadow"
        data-cy="Nav"
      >
        <div className="container">
          <div className="navbar-brand">
            <div
              className={classNames('navbar-item', {
                'is-active': isHomeRoute,
              })}
            >
              <Link
                to="/"
                className={classNames('navbar-item', {
                  'is-active': isHomeRoute,
                })}
              >
                Home
              </Link>
            </div>

            <div
              className={classNames('navbar-item', {
                'is-active': isTabsRoute,
              })}
            >
              <Link
                to="tabs"
                className={classNames('navbar-item', {
                  'is-active': isTabsRoute,
                })}
              >
                Tabs
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="section">
        <div className="container">
          <Routes>
            <Route path="/" element={<h1 className="title">Home page</h1>} />
            <Route path="/home" element={<Navigate to="/" />} />

            <Route path="tabs">
              <Route index element={<TabsPage />} />
              <Route path=":tabId" element={<TabsPage />} />
            </Route>

            <Route
              path="*"
              element={<h1 className="title">Page not found</h1>}
            />
          </Routes>
        </div>
      </div>
    </>
  );
};
