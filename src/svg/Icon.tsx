import { IconClose, IconHamburger, Logo } from '.';

const Icon = ({ name }: { name: string }) => {
  switch (name) {
    case 'close':
      return <IconClose />;
    case 'hamburger':
      return <IconHamburger />;
    case 'logo':
      return <Logo />;
    default:
      return null;
  }
};

export default Icon;
