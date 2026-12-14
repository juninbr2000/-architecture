import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Footer from './Components/Footer/Footer'
import Navbar from './Components/Navbar/Navbar'
import Home from './Page/Home/Home'
import Contacts from './Page/Contacts/Contacts'
import CookiesBanner from './Components/CookiesBanner/CookiesBanner'
import { useEffect, useState } from 'react'

function App() {

  const [showBanner, setShowBanner] = useState(() => {
    const saved = localStorage.getItem('cookies')
    if (!saved) return true

    const { valid } = JSON.parse(saved)
    return new Date(valid) < new Date()
  })

  useEffect(() => {
    const cookies = localStorage.getItem('cookies')

    if (cookies) {
        setShowBanner(false)
    }
  }, [])

  const handleCookies = () => {
    setShowBanner(false)
  }

  return (
    <>
      <Navbar />
      {showBanner ? <CookiesBanner onSave={handleCookies} /> : ''}
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/contatos' element={<Contacts />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  )
}

export default App
