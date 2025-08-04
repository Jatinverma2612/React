import React from 'react'

const Card = (props) => { //or we cam use childrem instead of props
  return (
    <div>
      {props.children}
    </div>
  )
}

export default Card

