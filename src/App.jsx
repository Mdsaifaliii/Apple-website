import React from 'react'
import { NavBar } from './components/NavBar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);


function App() {
  return (
  <main>
     <NavBar />
     <Hero />
     <ProductViewer />
  </main>
  )
}

export default App