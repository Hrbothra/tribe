import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from '../pages/Home';
import Explore from '../pages/Explore';
import Tribe from '../pages/Tribe';
import About from '../pages/About';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/tribe/:tribeName" element={<Tribe />} />
        <Route path="/about" element={<About />} />
        <Route path="/feedback" element={<div className="min-h-screen pt-32 text-center text-accent uppercase tracking-widest font-black">Transmission Portal Under Construction</div>} />
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
