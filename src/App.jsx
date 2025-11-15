import { Routes, Route } from "react-router-dom"
import { MainLayout } from "./layout/main-layout"
import { Home } from "./page/home/home"
import { About } from "./page/about/about"
import { Shop } from "./page/shop/shop"
import { ShopSingle } from "./page/shop-single/shop-single"



function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<MainLayout/>} >
        <Route index element={<Home/>}/>
        <Route path="about" element={<About/>}/>
        <Route path="shop" element={<Shop/>}/>
        <Route path="shop-single/:id" element={<ShopSingle/>}/>
      </Route>
      <Route path="*" element={<h2>Not found</h2>}/>
    </Routes>
      
    </>
  )
}

export default App
