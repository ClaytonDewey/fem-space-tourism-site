import { useEffect } from 'react';

const Technology = () => {
  useEffect(() => {
    document.body.classList.add('technology');
    return () => {
      document.body.classList.remove('technology');
    };
  }, []);

  return (
    <div>
      <h1>Technology</h1>
    </div>
  );
};
export default Technology;
