import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Home', link: '/' },
  { label: 'Destination', link: '/destination' },
  { label: 'Crew', link: '/crew' },
  { label: 'Technology', link: '/technology' },
];

const Navbar = () => {
  return (
    <nav className='navbar'>
      <ul id='primary-navigation' className='navbar underline-indicators'>
        {navItems.map((item, index) => {
          const { label, link } = item;
          return (
            <li key={index}>
              <Link to={link}>
                <span>{`0${index}`}</span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
export default Navbar;
