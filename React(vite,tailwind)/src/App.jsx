import './App.css'
import { useState } from 'react'
import Greeting from './components/Greeting.jsx'

function App (){
  let setstate = useState(0);
  let count = setstate[0];
  let setcount = setstate[1];

  function increase(){
    setcount( count +1)
  }
  function decrease() {
    setcount(count - 1)
  }
  function reset(){
    setcount(0)
  }
return(
  <>
  <div className='text-4xl text-emerald-600 m-10 p-5  '>Counting Increment & decrement </div>
  <p className='text-3xl text-pink-950 m-8 p-6'>Clicked me!{count}</p>
  <button className='m-2 p-3 border-2 border-amber-200 hover:bg-amber-300 font-bold'  onClick={increase}>Increment</button> 
  <button className='m-2 p-3 border-2 border-amber-200  hover:bg-amber-300 font-bold'  onClick={decrease}>decrement</button>
  <button className='m-2 p-3 border-2 border-amber-200  hover:bg-amber-300 font-bold'  onClick={reset}>reset</button>
  </>
)

}






































// function App() {
//   // let [count, setcount] = useState(0)
// let setstate = useState(0);  
// let count = setstate[0];
// let setcount = setstate[1];

// function increase(){
//   setcount(count + 1)
// }  
// function decrease(){
//   setcount(count - 1)
// }
// function reset() {
//   setcount(0)
// }
//   return(
//    <>
//     <div className='text-red-400 m-4'>Hello World!</div> 
//     <p>Clicked me!{count}</p>
//    <button onClick={increase}>Incrment!</button><br />
//    <button onClick={decrease}>decrment!</button><br />
//     <button onClick={reset}>Reset!</button>
//     <Greeting name="Sarib" age={18}/>   
//     </>
//   )
// }

export default App
