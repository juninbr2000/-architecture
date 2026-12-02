import { BrowserRouter, Route, Router, Routes } from 'react-router'
import './App.css'
import Footer from './Components/Footer/Footer'
import Navbar from './Components/Navbar/Navbar'
import Home from './Page/Home/Home'
import Contacts from './Page/Contacts/Contacts'

function App() {

  return (
    <>
      <Navbar />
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
