import React, { use, useState } from 'react'
import AvailablePlayers from './AvailablePlayers'
import SelectedPlayers from './SelectedPlayers'

const Players = ({playerPromise,setCoin,coin}) => {
  const players = use(playerPromise)
  const [selected,setSelected]=useState('available')
  const [selecctedPlayers,setSelectedPlayers]=useState([])


    return (
    <div className='px-14 py-2'>
     
     <div className='flex justify-between items-center gap-4'>
       {selected ==='available' ?<h1 className='text-2xl font-bold'>Available Players</h1>:<h1 className='text-2xl font-bold'>Selected Players ({selecctedPlayers.length} / {players.length})</h1>}
        <div className=' gap-4 flex items-center justify-center'>
            <button onClick={()=>setSelected('available')} className={`btn ${selected === 'available' ? "bg-[#E7FE29]":""}  rounded-r-none rounded-l-xl`}>Available</button>
            <button onClick={()=>setSelected('selected')}  className={`btn ${selected === 'selected' ? "bg-[#E7FE29]":""}  rounded-l-none rounded-r-xl`}>Selected ({selecctedPlayers.length})</button>
        </div>
     </div>
     { selected ==='available' ? <div className=' grid grid-cols-1 md:grid-cols-3  gap-8 mt-8'>
        
     {
        players.map((player,index)=>(
            <AvailablePlayers player={player} key={index} setCoin={setCoin} coin={coin}
            setSelectedPlayers={setSelectedPlayers} selecctedPlayers={selecctedPlayers}/>
        ))
     }
     </div>
     :<SelectedPlayers selecctedPlayers={selecctedPlayers} setSelectedPlayers={setSelectedPlayers}
     coin={coin} setCoin={setCoin}/>}
    
    </div>
  )
}

export default Players