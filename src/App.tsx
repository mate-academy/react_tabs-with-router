import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';
import { Link, Outlet, useLocation } from 'react-router-dom';
import classNames from 'classnames';

export const App = () => {
  const { pathname } = useLocation();

  const isHomeActive = pathname === '/';
  const isTabsActive = pathname.startsWith('/tabs');

  return (
    <>
      {/* Also requires <html class="has-navbar-fixed-top"> */}
      <nav
        className="navbar is-light is-fixed-top is-mobile has-shadow"
        data-cy="Nav"
      >
        <div className="container">
          <div className="navbar-brand">
            <div className={classNames({ 'is-active': isHomeActive })}>
              <Link
                to="/"
                className={classNames('navbar-item', {
                  'is-active': isHomeActive,
                })}
              >
                Home
              </Link>
            </div>

            <div className={classNames({ 'is-active': isTabsActive })}>
              <Link
                to="/tabs"
                className={classNames('navbar-item', {
                  'is-active': isTabsActive,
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
          <Outlet />
        </div>
      </div>
    </>
  );
};
