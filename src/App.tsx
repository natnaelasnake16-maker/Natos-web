import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Home from './pages/Home';
import Artifacts from './pages/Artifacts';
import Writings from './pages/Writings';
import ComingSoon from './pages/ComingSoon';

function App() {
  return (
    <Router>
      <SmoothScroll>
        <Cursor />
        <Loader />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artifacts" element={<Artifacts />} />
          <Route path="/writings" element={<Writings />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
        </Routes>
      </SmoothScroll>
    </Router>
  );
}

export default App;
