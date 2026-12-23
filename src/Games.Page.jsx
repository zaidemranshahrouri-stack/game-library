import { useState, useMemo, useEffect } from "react";
import { gamesAPI } from "./services/api";
import { useAuth } from "./AuthContext";
import GameCard from "./components/GameCard";
import "./styles/games.css";

function GamesPage() {
  const { user } = useAuth();

  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [formError, setFormError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Action",
    platform: "",
    image: "",
    description: "",
  });

  async function fetchGames() {
    try {
      const data = await gamesAPI.getAll();
      setGames(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchGames();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleAddGame(e) {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    setSuccess("");

    try {
      await gamesAPI.create({
        ...formData,
        price: Number(formData.price),
      });

      await fetchGames();

      setSuccess("Game added successfully!");
      setShowForm(false);

      setFormData({
        name: "",
        price: "",
        category: "Action",
        platform: "",
        image: "",
        description: "",
      });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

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

      {user && (
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Add Game"}
        </button>
      )}

      {showForm && (
        <form onSubmit={handleAddGame}>
          <h2>Add New Game</h2>

          <input name="name" placeholder="Game Name" value={formData.name} onChange={handleChange} required />
          <input name="price" type="number" min="0" placeholder="Price" value={formData.price} onChange={handleChange} required />

          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="Action">Action</option>
            <option value="Sports">Sports</option>
            <option value="Adventure">Adventure</option>
            <option value="Racing">Racing</option>
            <option value="Strategy">Strategy</option>
          </select>

          <input name="platform" placeholder="Platform" value={formData.platform} onChange={handleChange} required />
          <input name="image" placeholder="Image URL (optional)" value={formData.image} onChange={handleChange} />
          <textarea name="description" placeholder="Description (optional)" value={formData.description} onChange={handleChange} />

          {formError && <p>Error: {formError}</p>}

          <button type="submit" disabled={saving}>
            {saving ? "Adding..." : "Submit Game"}
          </button>
        </form>
      )}

      {success && <p>{success}</p>}

      <div className="games-controls">
        <input
          type="text"
          placeholder="Search games..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Action">Action</option>
          <option value="Sports">Sports</option>
          <option value="Adventure">Adventure</option>
          <option value="Racing">Racing</option>
          <option value="Strategy">Strategy</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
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
            <GameCard
              key={game._id}
              game={game}
              onGameUpdated={fetchGames}
            />
          ))}
        </div>
      ) : (
        <p>No games found.</p>
      )}
    </div>
  );
}

export default GamesPage;