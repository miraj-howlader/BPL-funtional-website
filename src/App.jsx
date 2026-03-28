import React, { Suspense, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Players from './components/Players'
import {Toaster} from 'react-hot-toast'
import NewsLetter from './components/NewsLetter'
import Footer from './components/Footer'

const fetchPlayer = async ()=>{
  const res = await fetch('data.json')
  
  return res.json()
}


const App = () => {

  const playerPromise = fetchPlayer()
  
  const [coin,setCoin]=useState(50000)


  return (
    <div>
      <Navbar coin={coin}/>
      <Hero/>
      <Suspense fallback={<span className=' loading loading-dots loading-xl'></span>}>
        <Players playerPromise={playerPromise} setCoin={setCoin} coin={coin}/>
      </Suspense>
      <NewsLetter/>
      <Footer/>

      <Toaster/>
    </div>
  )
}

export default App