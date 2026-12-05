import { useState, useRef } from "react";
export default function Player() {
  const playerName = useRef(); // mirip viewChild

  const [nama, setNama] = useState('');

  function setName(event){
    setNama(event.target.value)
  }

  function handleClick(){
    setNama(playerName.current.value);
    playerName.current.value = '';
  }


  return (
    <section id="player">
      <h2>Welcome {nama ?? 'unknown entity'} </h2>
      <p>
        <input ref={playerName} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
