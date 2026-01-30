import React, { useEffect, useState } from 'react';

function Study_Timer() {
  const[second,setSecond]=useState(0);
 
  useEffect(()=>{
    const id=setInterval(()=>{
      setSecond((prev)=>prev+1)
    },1000);

    return () => clearInterval(id);
  },[])
  return (
    <div>
      <h1>Study Timer</h1>
      You have been on this page for {second} seconds.
    </div>
  );
}

export default Study_Timer;
