import React from 'react'
import Header from '../../components/Header/Header'
import Banner from '../../components/Banner/banner'
import Footer from '../../components/Footer/Footer'
import Achievements from '../../components/Achievements/Achievements'
import Team from '../../components/Team/Team'
import Services from '../../components/Services/Services'
import Contact from '../../components/Contact/Contact'

export default function HomePage1() {
  return (
    <div>
        <Header />
        <Banner />
        <Achievements />
        <Team />
        <Services />
        <Contact />
        <Footer />
    </div>
  )
}
