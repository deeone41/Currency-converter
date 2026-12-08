import React from 'react'

const Test = () => {
    const name = "Dayo"

    const handleClick = () => {
      alert(Date()) 
    }
  return (
    <div>
      <h1> hello, {name}!</h1>
      <button onClick={handleClick}> get date</button>
    </div>
  )
}

export default Test
