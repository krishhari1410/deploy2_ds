import React ,{useState,useEffect}from 'react'

const Update = () => {
    const [count,setCount]=useState(0)
    useEffect(()=>{
        console.log("Count updated ",count)
    },[count])
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>
        +
      </button>
    </div>
  )
}

export default Update
