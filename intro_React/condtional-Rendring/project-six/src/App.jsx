import { useState } from 'react'
import './App.css'
import LogoutBtn from './Components/LogoutBtn';
import LoginBtn from './Components/LoginBtn';

function App() {

  const [isLoggedin, setLoggedIn] = useState(false);

   //using ternary Operator

   return(
    <div>
      {isLoggedin ? <LogoutBtn/> : <LoginBtn/>}
    </div>
   )

   
  // if(isLoggedin){
  //   return(
  //     <LogoutBtn/>
  //   )
  // }else{
  //   return(
  //     <LoginBtn/>
  //   )
  // }

}

export default App
