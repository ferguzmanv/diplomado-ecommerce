import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Card, Header, Footer, SearchBar } from "./components/index";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const getProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://dummyjson.com/products");
      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
      const json = await response.json();
      setData(json.products ?? []);
    } catch (err) {
      setError(err?.message ?? "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set((data ?? []).map((p) => p.category)));
    return ["all", ...unique];
  }, [data]);

  const filteredProducts = useMemo(() => {
    const list = data ?? [];
    const q = query.trim().toLowerCase();

    return list.filter((p) => {
      const matchCategory =
        selectedCategory === "all" || p.category === selectedCategory;

      const matchQuery =
        q === "" ||
        (p.title ?? "").toLowerCase().includes(q) ||
        (p.category ?? "").toLowerCase().includes(q);

      return matchCategory && matchQuery;
    });
  }, [data, query, selectedCategory]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("all");
  };

  const formatPrice = (value) => {
    const n = Number(value);
    if (Number.isNaN(n)) return String(value ?? "");
    return n.toLocaleString("es-CL", { style: "currency", currency: "CLP" });
  };

  return (
    <>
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

        {loading && (
          <p style={{ textAlign: "center", marginTop: 24 }}>
            Cargando productos...
          </p>
        )}

        {!loading && error && (
          <p style={{ textAlign: "center", marginTop: 24, color: "crimson" }}>
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <div className="container">
              {filteredProducts.map((prd) => (
                <Link
                  key={prd.id}
                  to="/product-detail"
                  state={prd}
                  className="cardLink"
                >
                  <Card
                    title={prd.title}
                    price={formatPrice(prd.price)}
                    category={prd.category}
                    image={prd.thumbnail || prd.images?.[0]}
                  />
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p style={{ textAlign: "center", marginTop: 24 }}>
                No se encontraron productos con esa búsqueda.
              </p>
            )}
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
