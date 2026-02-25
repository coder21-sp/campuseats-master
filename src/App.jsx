import React from 'react'
import Navbar from "./components/Navbar"
import Filter from "./components/Filter"
import MenuList from "./components/MenuList"
import Cart from "./components/Cart"

const App = () => {
  return (
    <div className="min-vh-100 pb-5">
      <Navbar />
      <main className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-2">Exquisite Campus Dining</h2>
          <p className="text-muted lead">Savor the finest culinary delights at your fingertips</p>
        </div>
        <Filter />
        <MenuList />
      </main>
      <Cart />
    </div>
  )
}

export default App;