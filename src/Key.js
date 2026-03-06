import React from 'react'

const Key = () => {
    const keydown=(e)=>{
        if(e.key=="Enter")
            alert("Enter is pressed")
    }
  return (
    <div>
      <input type="text" onKeyDown={keydown}/>
    </div>
  )
}

export default Key
