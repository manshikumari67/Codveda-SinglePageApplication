import './App.css'
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home"
import About from './pages/About'
import Contact from './pages/Contact'
import NavBar from './components/NavBar'
import ScrollToTop from "./components/ScrollToTop"
import Footer from './components/Footer'


function App() {
 

  return (
    <div className="w-full h-full flex flex-col">
      <NavBar />
      <ScrollToTop />

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
