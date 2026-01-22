import { useState, useMemo } from "react";
import {
  Card,
  Header,
  Footer,
  SearchBar,
} from "./components/index";
import "./App.css";
// import { NavLink } from "react-router";
import laptopImg from "./assets/images/products/laptop.jpg";
import laptopImg2 from "./assets/images/products/laptop-2.jpg";
import celularImgA from "./assets/images/products/celular-apple.jpg";
import celularImg2 from "./assets/images/products/celular2.jpg";
import audifonos from "./assets/images/products/audifonos.jpg";
import television from "./assets/images/products/television.jpg";
import perfumeImg from "./assets/images/products/perfume.jpg";
import perfumeImg2 from "./assets/images/products/perfume-2.jpg";
import perfumeImg3 from "./assets/images/products/perfume-3.jpg";
import iluminador from "./assets/images/products/iluminador.jpg";
import maquillaje from "./assets/images/products/maquillaje.jpg";


function App() {
  const hosts = [
    {
      id: 1,
      name: "Notebook",
      price: "$480,260 CLP",
      category: "Tecnologia",
      image: laptopImg2,
    },
    {
      id: 2,
      name: "Perfume",
      price: "$80,000 CLP",
      category: "Belleza",
      image: perfumeImg3,
    },
    {
      id: 3,
      name: "Celular",
      price: "$1.480,000 CLP",
      category: "Tecnologia",
      image: celularImgA,
    },
    {
      id: 4,
      name: "Maquillaje",
      price: "$33,990 CLP",
      category: "Belleza",
      image: maquillaje,
    },
    {
      id: 5,
      name: "Celular",
      price: "$120,500 CLP",
      category: "Tecnologia",
      image: celularImg2,
    },
    {
      id: 6,
      name: "Notebook",
      price: "$880,990 CLP",
      category: "Tecnologia",
      image: laptopImg,
    },
    {
      id: 7,
      name: " Audifonos",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: audifonos,
    },

    {
      id: 8,
      name: "Televisión",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: television ,
    },

   {
      id: 9,
      name: "Perfume",
      price: "$80,000 CLP",
      category: "Belleza",
      image: perfumeImg,
    },

     {
      id: 10,
      name: "Iluminador",
      price: "$3,990 CLP",
      category: "Belleza",
      image: iluminador,
    },

      {
      id: 11,
      name: "Perfume",
      price: "$990 CLP",
      category: "Belleza",
      image: perfumeImg2,
    },

        {
      id: 12,
      name: "Notebook",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: laptopImg,
    },
    
  ];

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(hosts.map((h) => h.category)));
    return ["Todas", ...unique];
  }, [hosts]);

  const filteredHosts = useMemo(() => {
    const q = query.trim().toLowerCase();

    return hosts.filter((h) => {
      const matchCategory =
        selectedCategory === "Todas" || h.category === selectedCategory;

      const matchQuery =
        q === "" ||
        h.name.toLowerCase().includes(q) ||
        h.category.toLowerCase().includes(q) ||
        h.price.toLowerCase().includes(q);

      return matchCategory && matchQuery;
    });
  }, [hosts, query, selectedCategory]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("Todas");
  };

  return (
    <>
       {/* <NavLink to="/product-list" >ir al listado de productos </NavLink>
      <NavLink to="/product-detail" >ir al producto detalle </NavLink> */}

      <Header />
    <main className="page">
      <h1>Productos</h1>
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onClear={clearFilters}
        />
      <div className="container">
        {filteredHosts.map((host) => (
          <Card
            key={host.id}
            title={host.name}
            price={host.price}
            category={host.category}
            image={host.image}
          />
        ))}
      </div>

      {filteredHosts.length === 0 && (
        <p style={{ textAlign: "center", marginTop: 24 }}>
          No se encontraron productos con esa búsqueda.
        </p>
      )}

     </main>
      <Footer />
    </>
  );
}

export default App;
