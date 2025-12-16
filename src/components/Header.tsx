import { Icon } from '../svg';
import { Button, Navbar } from '.';

const Header = () => {
  return (
    <header className='header'>
      <div className='logo'>
        <Icon name='logo' />
      </div>
      <Button className='btn navbar__toggle' aria-controls='primary-navigation'>
        <Icon name='hamburger' />
        <span className='sr-only' aria-expanded='false'>
          Menu
        </span>
      </Button>
      <Navbar />
    </header>
  );
};
export default Header;
