import { Icon } from '../svg';
import { Navbar } from '.';

const Header = () => {
  return (
    <header className='header flex'>
      <div className='logo'>
        <Icon name='logo' />
      </div>
      <Navbar />
    </header>
  );
};
export default Header;
