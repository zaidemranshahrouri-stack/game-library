import { useState } from "react";
import { useAuth } from "../AuthContext";
import { gamesAPI } from "../services/api";

function GameCard({ game, onGameUpdated }) {
  const { user } = useAuth();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: game.name,
    price: game.price,
    category: game.category,
    platform: game.platform,
    image: game.image || "",
    description: game.description || "",
  });

  const ownerId =
    typeof game.owner === "object"
      ? game.owner?._id
      : game.owner;

  const isOwner =
    user && String(user._id) === String(ownerId);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await gamesAPI.update(game._id, {
        ...formData,
        price: Number(formData.price),
      });

      setMessage("Game updated successfully!");
      setEditing(false);
      onGameUpdated();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this game?"
    );

    if (!confirmed) return;

    try {
      await gamesAPI.delete(game._id);
      onGameUpdated();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="game-card">
      <img
        src={game.image}
        alt={game.name}
        className="game-image"
      />

      <div className="game-info">
        {editing ? (
          <form onSubmit={handleUpdate}>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              name="price"
              type="number"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Action">Action</option>
              <option value="Sports">Sports</option>
              <option value="Adventure">Adventure</option>
              <option value="Racing">Racing</option>
              <option value="Strategy">Strategy</option>
            </select>

            <input
              name="platform"
              value={formData.platform}
              onChange={handleChange}
              required
            />

            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Image URL"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
            />

            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </form>
        ) : (
          <>
            <h3>{game.name}</h3>
            <p>{game.description}</p>
            <p>Category: {game.category}</p>
            <p>Platform: {game.platform}</p>
            <h4>${game.price}</h4>

            {isOwner && (
              <div>
                <button onClick={() => setEditing(true)}>
                  Edit
                </button>

                <button onClick={handleDelete}>
                  Delete
                </button>
              </div>
            )}
          </>
        )}

        {message && <p>{message}</p>}
      </div>
    </div>
  );
}

export default GameCard;