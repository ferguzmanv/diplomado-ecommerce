import "./SearchBar.css";

function SearchBar({
  query = "",
  onQueryChange = () => {},
  categories = [],             
  selectedCategory = "all",
  onCategoryChange = () => {},
  onClear = () => {},
}) {
  return (
    <div className="filters">
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
            type="button"
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="searchRow">
        <input
          className="search"
          type="text"
          placeholder="Buscar por producto o categoría ..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />

        <button className="clear" onClick={onClear} type="button">
          Limpiar
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
