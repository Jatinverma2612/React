import { use, useEffect, useState, useSyncExternalStore} from 'react'
import './App.css'

function App() {

  const[count, setCount] = useState(0);
  const[total, totalCount] = useState(1);

  //first -> side-effect function
  //second-> clean-up function
  //third -> comma separated dep list

  //variation:1
  //runs on every render

  // useEffect(() => {
  //     alert("I will run on each render")
  // })

  //variation :2
  //that runs on only first render

  // useEffect(()=>{
  //   alert("i will render only first render")
  // }, [])

  //variation : 3
  //that runs render when i update count button

  // useEffect(() => {
  //   alert("I will run every time When count is updated")
  // }, [count])

  //variation : 4
  //multiple dependencies

  // useEffect(() => {
  //   alert("I will run every time when count/total is updated")
  // }, [count, total])

  //variation:5
  //lets add clean up function

    // useEffect(() => {
    //   alert("Count is updated")

    //   return () => {
    //     alert("count is unmounted form UI")
    //   }
    // }, [count]);
  
  function handleCount(){ 
    totalCount(total+1)
  }

  function handleClick(){
     setCount(count+1);
  }

  

  // useEffect(() => {
  //   first

  //   return() => {
  //     second
  //   }
  // }, [third])

  return (
    <div>
     <button onClick={handleClick}>
      Click me
     </button>
     <br />
     Count is {count}

     <br />

    <button onClick={handleCount}>
      Click me
     </button>
     <br />
     Count is {total}

    </div>
  )
}

export default App
