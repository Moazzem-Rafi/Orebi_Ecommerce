
import './App.css'
import Home from './components/pages/Home'
import { Routes, Route } from 'react-router-dom'
import RootLayout from './components/layouts/RootLayout'
import About from './components/pages/About'
import Shop from './components/pages/Shop'
import Contact from './components/pages/Contact'
import Error from './components/pages/Error'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="*" element={<Error />} />
      </Routes>
    </>
  )
}

export default App
