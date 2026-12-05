import { useState } from "react";
export default function Player() {
  const [nama, setNama] = useState('');
  const [submitted, setSubmited] = useState(false);

  function setName(event){
    setSubmited(false)
    setNama(event.target.value)
  }

  function handleClick(){
    setSubmited(true)
  }


  return (
    <section id="player">
      <h2>Welcome {submitted ? nama : 'unknown entity'} </h2>
      <p>
        <input type="text" onChange={setName} value={nama}/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
