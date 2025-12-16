import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '.';
import { Icon } from '../svg';

const navItems = [
  { label: 'Home', link: '/' },
  { label: 'Destination', link: '/destination' },
  { label: 'Crew', link: '/crew' },
  { label: 'Technology', link: '/technology' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Button
        className='btn navbar__toggle'
        aria-controls='navbar-primary'
        onClick={handleToggleClick}>
        {isOpen ? <Icon name='close' /> : <Icon name='hamburger' />}
        <span className='sr-only' aria-expanded={isOpen}>
          {isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        </span>
      </Button>

      <nav className={`navbar ${isOpen ? 'open' : ''}`}>
        <ul
          id='navbar-primary'
          data-visible={isOpen}
          className='navbar-primary flex underline-indicators'>
          {navItems.map((item, index) => {
            const { label, link } = item;
            return (
              <li key={index}>
                <NavLink
                  to={link}
                  className='navbar-link'
                  onClick={setIsOpen.bind(null, false)}>
                  <span aria-hidden='true'>{`0${index}`}</span>
                  {label}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};
export default Navbar;
