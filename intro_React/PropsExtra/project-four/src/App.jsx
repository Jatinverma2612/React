import './App.css'
import Card from './components/card'
import Button from './components/button';
import { useState } from 'react'

function App() {

  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
      <div>

        <Button handleClick={handleClick} text="Click me">
          <h1>{count}</h1>
        </Button>

       {/* <Card name="jatin verma">
            <h1>description about jatin</h1>
            <p>here's im learning react</p>
            <p>lets do it and complete react</p>
       </Card>
       <Card children="mera nam jatin hain">
        hello jee, my self jatin verma
       </Card> */}
      </div>
  )
}

export default App
