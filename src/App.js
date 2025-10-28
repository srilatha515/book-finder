import { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Enter a book title");
      setBooks([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      if (!data.docs || data.docs.length === 0) {
        setError("No books found");
        setBooks([]);
      } else {
        setBooks(data.docs.slice(0, 50)); 
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
      setBooks([]);
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <h1>Book Finder</h1>
      <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />

      {loading && <p className="info">Searching...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && <BookList books={books} />}
    </div>
  );
}

export default App;
