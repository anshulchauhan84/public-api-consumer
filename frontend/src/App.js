import { useEffect, useState } from "react";
import NewsCard from "./components/NewsCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("india");

  const fetchNews = async (searchQuery) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `http://localhost:5000/api/news?q=${searchQuery}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch news");
      }

      const data = await res.json();
      setArticles(data.articles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(query);
  }, []);

  return (
    <div className="app">
      <h1>News API</h1>

      <SearchBar
        onSearch={(value) => {
          setQuery(value);
          fetchNews(value);
        }}
      />

      {loading && <p className="loading">Loading news...</p>}
      {error && <p className="error">{error}</p>}

      <div className="news-grid">
        {articles.map((article, index) => (
          <NewsCard key={index} article={article} />
        ))}
      </div>
    </div>
  );
}

export default App;
