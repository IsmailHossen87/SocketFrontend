import Home from "./components/Home/Home"
import Footer from "./components/shared/Footer"
import Navbar from "./components/shared/Navabr"

function App() {


  return (
    <>
    <div className="min-h-screen flex flex-col">
     <Navbar/>
      <div className="flex-grow">
        <Home/>
      </div>
      <Footer />
    </div>
    </>
  )
}

export default App
