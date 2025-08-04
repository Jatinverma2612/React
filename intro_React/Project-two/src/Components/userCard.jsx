import React from 'react'
import jatin from '../assets/jatin.jpg'
import "./userCard.css"
const userCard = (props) => {
  return (
    <div className='user-container'>

      <p id='name'>{props.name}</p>
      <img id='user-img' src={jatin} alt="jatin"></img>
      <p id='user-des'>{props.decs}</p>

    </div>
  )
}

export default userCard
