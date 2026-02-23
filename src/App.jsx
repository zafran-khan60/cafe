import React from 'react'
import { Navbar } from './pages/Navbar'
import OurStory from './pages/OurStory'
import './App.css'
import Home from './pages/Home'
import Services from './pages/Services'
import Featured from './pages/Featured'
import Testimonials from './pages/Testimonials'
import Events from './pages/Events'
import Gallery from './pages/Gallery'
import Reservation from './pages/Reservation'
import Footer from './pages/Footer'


const App = () => {
  return (
    <>
      <Navbar />
      <Home />
      <OurStory />
      <Services />
      <Featured />
      <Events />
      <Testimonials />
      <Gallery />
      <Reservation />
      <Footer />
      
    </>
  )
}

export default App
