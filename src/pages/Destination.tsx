import { useEffect } from 'react';

const Destination = () => {
  useEffect(() => {
    document.body.classList.add('destination');
    return () => {
      document.body.classList.remove('destination');
    };
  }, []);

  return (
    <div>
      <h1>Destination</h1>
    </div>
  );
};
export default Destination;
