import React from 'react'
import Dolor from '../assets/Currency.png'
import Logo from '../assets/logo.png'
const Navbar = ({coin}) => {
  return (
    <div className='px-14 py-2 items-center justify-center'>
        <div className="navbar bg-base-100 ">
  <div className="flex-1">
    <img src={Logo} alt=""  className='w-10 h-10'/>
  </div>
  <div className='flex gap-4 mr-8 items-center justify-center font-semibold cursor-pointer'>
    <p>Home</p>
    <p>Feature</p>
    <p>Teams</p>
    <p>Schedules</p>
  </div>
  <div className="flex-none">
    <button className=" flex justify-between items-center gap-2 font-bold text-xl">
        {coin} Coins
     <img src={Dolor} alt="" />
    </button>
  </div>
</div>
    </div>
  )
}

export default Navbar