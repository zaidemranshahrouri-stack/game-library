import { useState, useMemo } from "react";
import games from "./data/games";
import GameCard from "./components/GameCard";
import "./styles/games.css";

function GamesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Filter and sort games immutably with useMemo for performance optimization
  const filteredGames = useMemo(() => {
    const result = games.filter((game) => {
      const matchesSearch = game.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || game.category === category;

      return matchesSearch && matchesCategory;
    });

    // Sort a shallow copy so we don't mutate the filtered result array reference improperly
    return result.sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0; // "default" or any other value keeps original order
    });
  }, [search, category, sort]);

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

      <div className="games-grid">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))
        ) : (
          <p>No games found.</p>
        )}
      </div>
    </div>
  );
}

export default GamesPage;