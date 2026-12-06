import React from 'react';
import { Link, useMatch } from 'react-router-dom';
import classNames from 'classnames';

export const Navbar: React.FC = () => {
  const isHomeActive = !!useMatch('/');
  const isTabsActive = !!useMatch('/tabs/*');

  return (
    // Also requires <html class="has-navbar-fixed-top">
    <nav
      className="navbar is-light is-fixed-top is-mobile has-shadow"
      data-cy="Nav"
    >
      <div className="container">
        <div className="navbar-brand">
          <Link
            to="/"
            className={classNames('navbar-item', { 'is-active': isHomeActive })}
          >
            Home
          </Link>

          <Link
            to="/tabs"
            className={classNames('navbar-item', { 'is-active': isTabsActive })}
          >
            Tabs
          </Link>
        </div>
      </div>
    </nav>
  );
};
