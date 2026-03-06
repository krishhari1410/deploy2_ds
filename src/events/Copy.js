import React from 'react'

const Copy = () => {
  return (
    <div>
      <p onCopy={()=>alert("Text Copied")}>
        Copy Value
      </p>
      <input onPaste={()=>alert("Pasted")}/> 
      <input defaultValue="Cut this" onCut={()=>alert("Text Cuted")}/>
    </div>    
  )
}
                            
export default Copy
