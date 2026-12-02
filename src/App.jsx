import { useState } from 'react'
import './App.css'

function App() {
  const [color, setcolor] = useState("grey");

  return (
    <div className="w-full h-screen transition-colors duration-400 ease-in-out"
    style ={{backgroundColor : color}}>
    <h1 className="pt-20 font-bold text-white justify-center text-center text-5xl shadow-sm">Background changer</h1>
    <h4 className="pt-10 text-3xl text-center font-bold  text-emerald-400">Tap  one  color  to  change  the  Background Color
    </h4>
    <div className ="fixed flex  flex-wrap 
    justify-center px-2 inset-x-0 bottom-12">
    <div className="flex flex-wrap justify-center 
    rounded-xl border-none gap-4 text-2xl ">
      <button
      onClick={() => setcolor("red")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "red"}}>Red</button>
       <button
      onClick={() => setcolor("green")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "green"}}>Green</button>
       <button
      onClick={() => setcolor("purple")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "purple"}}>Purple</button>
       <button
      onClick={() => setcolor("Pink")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "Pink"}}>Pink</button>
       <button
      onClick={() => setcolor("olive")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "olive"}}>Olive</button>
       <button
      onClick={() => setcolor("blue")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "blue"}}>blue</button>
       <button
      onClick={() => setcolor("silver")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "silver"}}>silver</button>
       <button
      onClick={() => setcolor("orange")}
      className="
      outline-none shadow-lg text-white px-3 py-5 rounded-xl cursor-pointer hover:scale-110"
      style ={{backgroundColor : "orange"}}>orange</button>
    </div>
    </div>
    </div>
   
   
  );
}

export default App
