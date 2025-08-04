import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Dasboard = () => {
   
  const navigate = useNavigate();

  function handleClick(){
    navigate('/');
  }

  return (
    <div>
      dasboard page
      <Outlet/>
       {/* <button onClick={handleClick}>
        Move to Home Page
      </button> */}
    </div>
  )
}

export default Dasboard
