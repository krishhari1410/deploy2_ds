import React from 'react'

const Click = () => {
    const click=()=>{
        alert("Button Clicked")
    }
  return (
    <div>
      <button onClick={click}>Click me</button>
    </div>
  )
}

export default Click
