import { Link,Route,Routes } from "react-router-dom"
import Home from "./components/Home"
import About from "./components/About"
import Games from "./components/Games"
import NotFound from "./components/NotFound"
import Game from "./components/Game"

function App() {
 
  return (
    <>
    <h1>U1 GAMES</h1>
      <nav>
        <ul className="navbar">
          <li className="nav"><Link to= "/home">Home</Link></li>
          <li className="nav"><Link to= "/about">About</Link></li>
          <li className="nav"><Link to= "/games">Games</Link></li>
        </ul>
      </nav>

       {/*Routes for Application */}
       <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/games">
        <Route index element = {<Games/>}/>
        <Route path = ":gameId" element = {<Game/>}/>
        </Route>
        <Route path="*" element={<NotFound/>}/>
       </Routes>
    </>
  )
}

export default App
