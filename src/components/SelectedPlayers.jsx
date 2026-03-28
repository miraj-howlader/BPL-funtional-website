import { Trash2, User } from 'lucide-react'
import React from 'react'
import toast from 'react-hot-toast'

const SelectedPlayers = ({selecctedPlayers,setSelectedPlayers,setCoin,coin}) => {
  
  const handleDeletePlayer = (player)=>{
   const filteredPlayers = selecctedPlayers.filter(selectedPlayer=>selectedPlayer.playerName !=player.playerName)
   setSelectedPlayers(filteredPlayers)
   setCoin(coin+ player.price)
   toast.success('Item deleted successfully')
  }

  return (
    <div className=' space-y-5'>
      {selecctedPlayers.length===0 ? 
      <div className='h-100 flex items-center justify-center flex-col gap-6'>
       <h1 className=' font-bold text-3xl'>No Players seleted yet</h1>
       <p className='text-gray-500'>Go to Available tab to select players</p>
      </div>:
      selecctedPlayers.map((select,index)=>(
        <div key={index} className='flex justify-between items-center p-8 rounded-2xl border mt-8'>
          <div className=' flex gap-8'>
            <img src={select.playerImg} alt="" className='w-20 h-20 rounded-full' />
            <div className='mt-2'>
            <h2 className='flex items-center gap-2 font-bold text-xl'><User/>{select.playerName}</h2>
            <h2>{select.playerType}</h2>
          </div>
          </div>
          
          <button className='text-red-500 cursor-pointer' onClick={()=>handleDeletePlayer(select)}>
            <Trash2/>
          </button>
        </div>
      ))}
    </div>
  )
}

export default SelectedPlayers