import React from 'react';
import { NavLink } from 'react-router-dom';
import cn from 'classnames';

const links = ['Home', 'Tabs'];

export const Navbar: React.FC = () => {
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
              <NavLink
                key={index}
                to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                className={({ isActive }) => {
                  return cn('navbar-item', {
                    'is-active': isActive,
                  });
                }}
              >
                {link}
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
