import { useState } from 'react'
import './App.css'
import Name from './components/Name'
import TodoApp from './components/TodoApp';
import SearchFilter from './components/SearchFilter';
import { UseTheme } from './context/ThemeContext.jsx';

function App() {

//   const [button, setButton] = useState(false)
//   // eslint-disable-next-line no-unused-vars
//   const fruits = [
//   "Apple",
//   "Banana",
//   "Mango",
//   "Orange",
//   "Pineapple",
//   "Grapes",
//   "Strawberry",
//   "Watermelon",
//   "Papaya",
//   "Kiwi",
//   "Blueberry",
//   "Cherry",
//   "Guava",
//   "Pomegranate",
//   "Pear"
// ];
  // const handleSwitch = ()=>{
  //   setButton((prev) => (!prev))
  // }

  // const increment = () =>{
  //   setCount((prev) => prev +1)
  // }
  // const decrement = () =>{
  //   setCount((prev) => prev -1)
  // }

  const {theme, toggleTheme} = UseTheme()
  const styles = {
  backgroundColor: theme === "light" ? "#fff" : "#333",
  color: theme === "light" ? "#000" : "#fff",
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  textAlign: "center",
  padding: "20px",
};


  return (
    <>
      <div style={styles}>
        <h1>{theme === "light"? "Light Mode" : "Dark Mode"}</h1>
        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "dark": "light"}
        </button>
      </div>
      {/* <div>
        <div>Switch is {button?"ON":"Off"}</div>
        <button onClick={handleSwitch}>Switch</button>
      </div> */}
      {/* <Name name="Joshi"/> */}

      {/* <ul>{fruits.map((fruit, index) =>(
        <li key={index}>{fruit}</li>
      ))}</ul> */}

      {/* <TodoApp/> */}
      {/* <SearchFilter/> */}
    </>
  )

}
export default App
