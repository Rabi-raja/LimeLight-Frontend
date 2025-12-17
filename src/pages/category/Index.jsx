import React from 'react'
import Header from '../../components/Header'
import Navbar from '../../components/Navbar.jsx'
import Video from '../../components/Video.jsx'
import CategoryPage from './CategoryPage.jsx'

const Index = () => {
  return (
    <div>
          <Navbar />
    <Header />
    <Video />
    <CategoryPage />

    </div>
  )
}

export default Index