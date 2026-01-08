import { useState, useMemo } from "react";
import {
  Card,
  Header,
  Footer,
  SearchBar,
  ImageStatus,
} from "./components/index";
import "./App.css";

function App() {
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
    },
    {
      id: 7,
      name: "Laptop",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
    },

    {
      id: 8,
      name: "Laptop",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
    },

   {
      id: 9,
      name: "Perfume",
      price: "$80,000 CLP",
      category: "Belleza",
      image: "https://picsum.photos/seed/perfume/800/500",
    },

     {
      id: 10,
      name: "Iluminador",
      price: "$3,990 CLP",
      category: "Belleza",
      image: "https://picsum.photos/seed/celular/800/500",
    },

      {
      id: 11,
      name: "Iluminador",
      price: "$990 CLP",
      category: "Belleza",
      image: "https://picsum.photos/seed/celular/800/500",
    },

        {
      id: 12,
      name: "Laptop",
      price: "$355,990 CLP",
      category: "Tecnologia",
      image: "https://picsum.photos/seed/celular/800/500",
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
      <Header />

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

      <Footer />
    </>
  );
}

export default App;
