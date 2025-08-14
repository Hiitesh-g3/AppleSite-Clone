import Navbar from './components/navbar'
import './App.css'
import Hero from './components/hero';
import Highlights from './components/highlights';
import Model from './components/Model'

function App() {
  return (
    <main className="bg-black">
      {/* Create components of 
      Navbar
      hero
      highlights */}

      <Navbar></Navbar>
      <Hero></Hero>
      <Highlights></Highlights>
      <Model></Model>
    </main>
  )
}

export default App
