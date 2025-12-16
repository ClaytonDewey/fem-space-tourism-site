import { useEffect } from 'react';

const Home = () => {
  useEffect(() => {
    document.body.classList.add('home');
    return () => {
      document.body.classList.remove('home');
    };
  }, []);

  return (
    <div>
      <h1>Home</h1>
    </div>
  );
};
export default Home;
