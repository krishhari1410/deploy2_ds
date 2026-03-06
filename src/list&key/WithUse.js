import React,{useState} from 'react'

const WithUse = () => {
    const[tasks,setTasks]=useState([
        {id:1,name:"xyz"},
        {id:2,name:"abc"}
    ])
  return (
    <div>
      {tasks.map((task)=>(
        <p key={task.id}>{task.name}</p>
      ))}
    </div>
  )
}

export default WithUse
