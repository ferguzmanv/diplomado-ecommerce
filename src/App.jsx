import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Card, ImageStatus } from './components/index'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
    // const [host, setHosts] = useState([]);

    
  const hosts = [
    {
      id: 1,
      name: "Laptop",
      price: "$480,260 CLP",
      category: "Tecnologia",

      // isSuperHost: true,
      // imageUrl: hospImg,
    },
    {
      id: 2,
      name: "Perfume",
      price: "$480,260 CLP",
      category: "Belleza",

     
    },
    {
      id: 3,
      name: "Celular",
      price: "$480,260 CLP",
      category: "Tecnologia",
     
    },
    {
      id: 4,
      name: "Iluminador",
      price: "$480,260 CLP",
      category: "Belleza",
     
      
    },
    {
      id: 5,
      name: "Celular",
      price: "$480,260 CLP",
      category: "Tecnologia",
     
    },
    {
      id: 6,
      name: "Laptop",
      price: "$480,260 CLP",
      category: "Tecnologia",
      // imageUrl: hospImg,
    },
  ];


  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

<div className="container">
{hosts.map((host) => (
<Card  key={host.id} title={host.name} price={host.price} />

  ))}
</div>

    </>
  );
}

export default App
