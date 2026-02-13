import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './App.css';

function App() {
  
  return (
    <>
      <h1 className='text-3xl font-bold'>Hello World</h1>
      <Routes>
        {/* <Route index element={<Home />} />*/}
        <Route path="/menu" element={<Categories />} />
        <Route path='/about' element={<Features />} />
        <Route path='/reviews' element={<Testimonials />} />
        <Route path='*' element={<h2>No match found</h2>} /> 
      </Routes>
      
      <Navbar />
      <Hero />
      <Categories />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  )
}

export default App
