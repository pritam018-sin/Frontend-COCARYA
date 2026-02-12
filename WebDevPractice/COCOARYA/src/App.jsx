import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Shop from './components/Shop';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <main className="bg-dark-bg min-h-screen text-white relative">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
        <Footer />
      </main>
    </Router>
  );
}

export default App;
