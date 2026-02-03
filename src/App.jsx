import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { DishInfo } from './components/DishInfo'

function App() {
  
  return (
    <>
      <main className='mt-5 container'>
        <h1>Menu Restaurant</h1>

        <div className='row'>
          <div className='col-md-4 mb-3'>
            <DishInfo name={"Pizza"} description={"New Yorks Pizza is amazing!"} price={"5.00"} />
          </div>
          <div className='col-md-4 mb-3'>
             <DishInfo name={"Burger"} description={"Add bacon to it and it would be amazing!"} price={"7.00"} />
          </div>
           <div className='col-md-4 mb-3'>
             <DishInfo name={"Spagettis"} description={"Direct from Italy"} price={"5.00"} />
          </div>
          <div className='col-md-4 mb-3'>
             <DishInfo name={"Tacos"} description={"Direct from Mexico"} price={"4.00"} />
          </div>
        </div>

      </main>
    </>
  )
}

export default App
