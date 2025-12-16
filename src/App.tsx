import { Routes, Route } from 'react-router-dom';
import { Header } from './components';
import { Home, Destination, Crew, Technology } from './pages';

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/destination' element={<Destination />} />
        <Route path='/crew' element={<Crew />} />
        <Route path='/technology' element={<Technology />} />
      </Routes>
    </>
  );
};
export default App;
