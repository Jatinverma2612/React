import UserCard from "./Components/userCard"
import "./App.css"
function App() {

  return (
      <div className="Container">
        <UserCard name = "jatin verma" decs="description about jatin"/>
        <UserCard name = "shankar jangid" decs="description about shankar"/>
        <UserCard name = "piyush yadav" decs="description about piyush"/>
      </div>
  )
}

export default App
