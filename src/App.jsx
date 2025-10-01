import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ItemList from './components/itemlist.jsx'

function App() {
  const [count, setCount] = useState(0)
  const items = ["React","Js","Css"]
  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React {count}</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          plus 
        </button>
        <button onClick={() => setCount((count) => count - 1)}>
          minus
        </button>
      </div> */}
      <div>
        <h3>Agregar elemento a la lista:</h3>
        <input type="text" id="inputText" placeholder='Ingrese un item'/>
        <button onClick={(document.getElementById("inputText").innerText())}>Agregar</button>
      </div>
      <div className='card'>
        <h2>Lista de items:</h2>
        <ol>
            <ItemList items={items}/>
        </ol>
      </div>
    </>
  )
}

export default App
