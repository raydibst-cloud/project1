import { Outlet } from 'react-router-dom'
import './App.css'
import Nav from './components/Nav'
import Footer from './components/Footer'

function App() {


  return (
    <>

        <div className="parent">
          <Nav />
          <br />
          <Outlet />
          <br />
          <Footer />
        </div>


    </>
  )
}

export default App
