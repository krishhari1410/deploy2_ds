import React,{useState,useEffect} from 'react'

const Time = () => {
    const[time,setTime]=useState(0)
    useEffect(()=>{
        setInterval(()=>{
            setTime(time=>time+1)
        },1000)
    },[])
  return (
    <div>
      <h2>{time}</h2>
    </div>
  )
}

export default Time
