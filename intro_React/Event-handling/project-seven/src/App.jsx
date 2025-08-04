import './App.css'

function App() {

  function handleClick(){
    alert("i am clicked");
  }

  function handleMouseOver(){
    alert("para ke uper mouse hover krdiya h")
  }

  function handleInputChange(e){
    console.log("value till now:", e.target.value);
  }

  function handleSubmit(e){
     e.preventDefault();

     alert("form submit cho chuka h")
  }

  return (
 <div>


    {/* 
    <button onClick={() => alert("button clicked ho chuka h ")}>
      click me 
    </button>  */}

     {/* <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleInputChange}/>
        <button type='submit'>
          submit
        </button>
     </form> */}

     
     {/* <p onMouseOver={handleMouseOver}>
      im a para
     </p>
   
    <button onClick={handleClick}>
      click me
    </button> */}
 </div>
  )
}

export default App
