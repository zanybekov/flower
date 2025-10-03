import React from 'react'
import Catalog from './Catalog'
import About from './About'
import Gallery from './Gallery'
import Team from './Team'
import News from './News'
import Contact from './Contact'

function Home() {
  return (
    <div>
      <Catalog/>
      <About/>
      <Gallery/>
      <Team/>
      <News/>
      <Contact/>
    </div>
  )
}

export default Home