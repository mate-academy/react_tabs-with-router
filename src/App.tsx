import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';
import { Navbar } from './components/Navbar';
import { Outlet } from 'react-router-dom';

export const App = () => (
  <>
    <html className="has-navbar-fixed-top"></html>
    <Navbar />

    <Outlet />
  </>
);
