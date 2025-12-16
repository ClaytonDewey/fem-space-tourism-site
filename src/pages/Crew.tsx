import { useEffect } from 'react';

const Crew = () => {
  useEffect(() => {
    document.body.classList.add('crew');
    return () => {
      document.body.classList.remove('crew');
    };
  }, []);

  return (
    <div>
      <h1>Crew</h1>
    </div>
  );
};
export default Crew;
