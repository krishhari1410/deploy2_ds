import React,{useEffect,useState} from 'react'

const Fetch = () => {
    const[state,setState]=useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(ds=>ds.json())
        .then(data=>setState(data))
    })
  return (
    <div>
      {state.map(user=>
      <h2 key={user.id}>{user.name}</h2>
      )}
    </div>
  )
}

export default Fetch
