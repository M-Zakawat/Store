import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Mens from './pages/Mens';
import Womens from './pages/Womens';
import Kids from './pages/Kids';
import HomeTextiles from './pages/HomeTextiles';
import FabricType from './pages/FabricType';
import Contact from './pages/Contact';
import About from './pages/About';

export default function App(){
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-grey-100">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8  bg-grey-100" >
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/shop' element={<Shop />} />
            <Route path='/mens' element={<Mens />} />
            <Route path='/womens' element={<Womens />} />
            <Route path='/kids' element={<Kids />} />
            <Route path='/home-textiles' element={<HomeTextiles />} />
            <Route path='/fabric-type' element={<FabricType />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
