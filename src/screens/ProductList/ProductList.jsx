import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Card, Loader, ErrorMessage, SearchBar, Header } from "../../components";
import "./ProductList.css";

export default function ProductList() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const getProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const json = await response.json();
      setData(json.products ?? []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);


  const categories = useMemo(() => {
    return ["all", ...new Set((data ?? []).map((p) => p.category))];
  }, [data]);

  const filtered = useMemo(() => {
    const list = data ?? [];
    const q = query.trim().toLowerCase();

    return list.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;

      const matchesQuery =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [data, query, selectedCategory]);


  if (loading) return <Loader text="Cargando productos..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>

     <Header />

      <h1 className="page-title">Listado de productos</h1>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onClear={() => {
          setQuery("");
          setSelectedCategory("all");
        }}
      />

      {filtered.length === 0 ? (
        <h1>No hay resultados</h1>
      ) : (
        <div className="product-grid">
          {filtered.map((prd) => (
            <Link key={prd.id} to="/product-detail" state={prd}>
              <Card
                title={prd.title}
                price={prd.price}
                category={prd.category}
                image={prd.images?.[0]}
              />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
