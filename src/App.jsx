import { Routes, Route } from 'react-router-dom'
import './App.css'
import Cart from './components/Cart/Cart'
import Header from './components/Header/Header'
import Home from './components/Home'


function App() {


  return (
    <>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </>
  )
}

export default App
