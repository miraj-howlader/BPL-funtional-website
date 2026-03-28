import React, { useState } from "react";
import {Flag, User} from 'lucide-react'
import toast from "react-hot-toast";
const AvailablePlayers = ({setSelectedPlayers,selecctedPlayers,player,setCoin,coin }) => {
  const [isSelected,setIsSelected]=useState(false)

  const handleChoosePlayer = ()=>{
    const newCon = coin - player.price
    
    if(newCon>=0){
      setCoin(coin - player.price)
    }else{
      toast("Not enough con to purchase this player")
      return
    }
    setIsSelected(true)
    setSelectedPlayers([...selecctedPlayers, player])
  }

  return (
    <div className="">
      <div className="card bg-base-100 w-96 shadow-lg">
        <figure>
          <img
            src={player.playerImg}
            alt="image"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title"><User/> {player.playerName}</h2>
           <div className="flex justify-between gap-2 items-center">
            <div className="flex items-center gap-2">
                <Flag/>
                <p>{player.playerCountry}</p>
            </div>
            <button className="btn btn-ghost">{player.playerType}</button>
           </div>
           <div className=" divider"></div>
           <h1 className=" font-bold">Rating: {player.rating}</h1>
           <div className="flex justify-between gap-4 font-bold">
            <p>{player.batingStyle}</p>
            <p className="text-right">{player.bowlingStyle}</p>
           </div>
          <div className="card-actions justify-between items-center">
            <p className=" font-semibold">Price: ${player.price}</p>
            <button disabled={isSelected ? true:false} onClick={handleChoosePlayer} className="btn ">{isSelected ? "Selected":"Choose Player"}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailablePlayers;
