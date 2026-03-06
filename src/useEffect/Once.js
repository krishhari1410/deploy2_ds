import React,{useEffect} from 'react'


const Once = () => {
    useEffect(()=>{
        console.log("Component Loaded")
    },[])
  return (
    <div>
        <h2>hello vignan</h2>
    </div>
  )
}

export default Once
