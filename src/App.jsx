import Nav from './components/nav'
import GetStarted from './pages/getStarted'
import Home from './pages/home'
import {Routes, Route} from 'react-router-dom'
import Product from './components/product'
import Solution from './components/solution'
import Contact from './components/contact'
import About from './components/about'
function App() {

  return (
    <> 
    <Nav/>    
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Solution" element={<Solution />} />
    <Route path="/Product" element={<Product />} />
    <Route path="/Contact" element={<Contact />} />
    <Route path="/About" element={<About />} />
    <Route path="/GetStarted" element={<GetStarted />} />
    </Routes>
    
    </>
  )
}

export default App
