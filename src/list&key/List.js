import React from 'react'

const List = () => {
    const ds=[
        {id:1,name:"abc",role:"student",email:"abc@gmail.com"},
        {id:2,name:"xyz",role:"staff",email:"xyz@gmail.com"},
        {id:3,name:"pqr",role:"developer",email:"pqr@gmail.com"}
    ]
  return (
    <div>
      {ds.map((data)=>
    <h2 key={data.id}>
        {"Name: "+data.name}<br/>
        {"Role: "+data.role}<br/>
        {"Mail: "+data.email}<br/>
        </h2>
    )}
    </div>
  )
}

export default List
