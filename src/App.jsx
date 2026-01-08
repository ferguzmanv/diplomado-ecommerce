import { useState } from "react";
import { Card, Header, Footer, ImageStatus } from "./components/index";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  // const [host, setHosts] = useState([]);

  const hosts = [
    {
      id: 1,
      name: "Laptop",
      price: "$480,260 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/laptop/800/500",
    },
    {
      id: 2,
      name: "Perfume",
      price: "$80,000 CLP",
      category: "Belleza",
      image: "https://picsum.photos/seed/perfume/800/500",
    },
    {
      id: 3,
      name: "Celular",
      price: "$1.480,000 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
    },
    {
      id: 4,
      name: "Iluminador",
      price: "$33,990 CLP",
      category: "Belleza",
      image: "https://picsum.photos/seed/celular/800/500",
    },
    {
      id: 5,
      name: "Celular",
      price: "$120,500 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
    },
    {
      id: 6,
      name: "Laptop",
      price: "$880,990 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
      // imageUrl: hospImg,
    },
    {
      id: 7,
      name: "Laptop",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
      // imageUrl: hospImg,
    },

    {
      id: 8,
      name: "Laptop",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
      // imageUrl: hospImg,
    },
  ];

  return (
    <>
      <Header></Header>

      <h1>Productos</h1>
      <div className="card"></div>

      <div className="container">
        {hosts.map((host) => (
          <Card
            key={host.id}
            title={host.name}
            price={host.price}
            category={host.category}
            image={host.image}
          />
        ))}
      </div>
        <Footer></Footer>
    </>
  );
}

export default App;
