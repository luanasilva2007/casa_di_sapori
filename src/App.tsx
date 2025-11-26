import { BrowserRouter, Route, Routes } from "react-router-dom"
import Pizzas from "./pages/Pizzas/Pizzas"
import Home from "./pages/Home/Home"

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Pizzas" element={<Pizzas />} />
          <Route path="/Pizzas/pesquisa" element={<Pizzas />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
