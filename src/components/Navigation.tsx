import { Link, useLocation } from 'react-router-dom';
import classNames from 'classnames';

const getLinkClass = (isActive: boolean) => {
  return classNames('navbar-item', { 'is-active': isActive });
};

export const Navigation = () => {
  const { pathname } = useLocation();
  const isHomeActive = pathname === '/';
  const isTabsActive = pathname === '/tabs' || pathname.startsWith('/tabs/');

  return (
    <nav
      className="navbar is-light is-fixed-top is-mobile has-shadow"
      data-cy="Nav"
    >
      <div className="container">
        <div className="navbar-brand">
          <Link to="/" className={getLinkClass(isHomeActive)}>
            Home
          </Link>
          <Link to="/tabs" className={getLinkClass(isTabsActive)}>
            Tabs
          </Link>
        </div>
      </div>
    </nav>
  );
};
