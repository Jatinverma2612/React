import { useState } from 'react'
import './App.css'
import Card from './Components/Card'

function App() {

  //Create state
  //Manage state
  //change state
  //sabhi child me state ko sync karwadunga 
  const [name, setName]  = useState('');

  return (
       <div>
           <Card  title='Card 1' name={name} setName={setName}/>
            <Card title='Card 2' name={name} setName={setName}/>
       </div>
  )
}

export default App
