import React, { useState } from 'react'

const LearnUseState = () => {
    let [name, setName] = useState("Messi");
    let [count, setCount] = useState(1);

  return (
    <div>
        <p>Name is {name}</p>
        <button onclick={() => {
            console.log("Button is clicked");
        }}>Click Button</button>


        <button onClick={() =>{
            setName("Ronaldo");
            
        }}>Change name</button>


        <p>Count is {count}</p>
        <button onClick={()=>{
            setCount(count-1)
        }}>-</button>
        
        <button onClick={() => { 
            setCount(count+1)
            }}>+</button>

    </div>
  );
};

export default LearnUseState