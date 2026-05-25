/* eslint-disable no-unused-vars */
import React from 'react'
import Navbar from './components/layout/Navbar';
import Hero from './sections/Hero';
import Brands from './sections/Brands';
import Process from './sections/Process';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Pricing from './sections/Pricing';
import FAQ from './sections/FAQ';
import CTA from './sections/CAT';
import Footer from './components/layout/Footer';

const App = () => {
  return (
    <>
     <Navbar />
      {/* HERO SECTION */}
      <Hero />
      <Brands />
      <Process/>
      <Services/>
      <Projects/>
      <Pricing/>
      <FAQ/>
      <CTA/>
      <Footer/>
    </>
  )
}

export default App