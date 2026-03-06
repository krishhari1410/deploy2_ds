import React from 'react'

const Mouse = () => {
  return (
    <div>
      <h2 onMouseEnter={()=>alert("Mouse Entered")}>
        Mouse enter
      </h2>
    </div>
  )
}

export default Mouse
