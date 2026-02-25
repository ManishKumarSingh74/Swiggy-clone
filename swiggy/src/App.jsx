
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Components/Home"
import Restourants from "./Components/Restourants"
import RestourantMenu from "./Components/RestourantMenu"
function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/restourant" element={<Restourants/>}/>
        <Route path="/city/restourant/:id" element={<RestourantMenu/>}/>
       </Routes>
    </BrowserRouter>  
    </>
  )
}

export default App
