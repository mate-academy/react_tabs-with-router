import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import cn from 'classnames';

const links = ['Home', 'Tabs'];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <nav
      className="navbar is-light is-fixed-top is-mobile has-shadow"
      data-cy="Nav"
    >
      <div className="container">
        <div className="navbar-brand">
          {/* Links */}
          {links.map((link, index) => {
            return (
              <Link
                key={index}
                to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                className={cn('navbar-item', {
                  'is-active':
                    (link === 'Home' && pathname === '/') ||
                    pathname.startsWith(`/${link.toLowerCase()}`),
                })}
              >
                {link}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
