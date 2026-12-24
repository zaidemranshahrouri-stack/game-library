import { useState, useMemo, useEffect } from "react";
import GameCard from "./components/GameCard";
import "./styles/games.css";

const API_URL = "https://game-library-gdkq.onrender.com/api/games";

function GamesPage() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchGames() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load games");
        }

        const data = await response.json();
        setGames(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchGames();
  }, []);

  const filteredGames = useMemo(() => {
    const result = games.filter((game) => {
      const matchesSearch = game.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || game.category === category;

      return matchesSearch && matchesCategory;
    });

    return result.sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [games, search, category, sort]);

  return (
    <div className="games-page">
      <h1>Kingdom of Gamers</h1>
      <p>Discover Your Favorite Games</p>

      <div className="games-controls">
        <input
          type="text"
          placeholder="Search games..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Action">Action</option>
          <option value="Sports">Sports</option>
          <option value="Adventure">Adventure</option>
          <option value="Racing">Racing</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      {loading ? (
        <p>Loading games...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : filteredGames.length > 0 ? (
        <div className="games-grid">
          {filteredGames.map((game) => (
            <GameCard key={game._id} game={game} />
          ))}
        </div>
      ) : (
        <p>No games found.</p>
      )}
    </div>
  );
}

export default GamesPage;