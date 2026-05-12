import React, { useState, useEffect } from "react";

// search with debounce
function useDebounce(value, delay = 1000) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

function App() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (!debouncedQuery) {
      setSuggestions([]);
      return;
    }
    fetch(`https://dummyjson.com/products/search?q=${debouncedQuery}`)
      .then((res) => res.json())
      .then((data) => {
        setSuggestions(data.products || []);
      })
  }, [debouncedQuery]);

  const handleSelect = (item) => {
    setQuery(item.title);
    setSuggestions([]);
  };

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
      />

      {suggestions.length > 0 && (
        <ul>
          {suggestions.map((item) => (
            <li
              key={item.id}
              onClick={() => handleSelect(item)}
            >
              {item.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;