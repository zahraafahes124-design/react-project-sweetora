import { useState } from "react";
import "./App.css";

const recipes = [
  {
    id: 1,
    name: "Christmas Hot Chocolate",
    category: "Drinks",
    time: "10 min",
    emoji: "☕",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700",
    description: "Rich and creamy hot chocolate with marshmallows.",
    ingredients: ["Milk", "Cocoa powder", "Chocolate", "Marshmallows"],
  },
  {
    id: 2,
    name: "Gingerbread Cookies",
    category: "Cookies",
    time: "30 min",
    emoji: "🍪",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=700",
    description: "Classic Christmas cookies with ginger and cinnamon.",
    ingredients: ["Flour", "Butter", "Brown sugar", "Ginger", "Cinnamon"],
  },
  {
    id: 3,
    name: "Strawberry Cake",
    category: "Cakes",
    time: "45 min",
    emoji: "🍰",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
    description: "A beautiful soft cake with a creamy strawberry topping.",
    ingredients: ["Flour", "Eggs", "Sugar", "Cream", "Strawberries"],
  },
  {
    id: 4,
    name: "Golden Waffles",
    category: "Breakfast",
    time: "20 min",
    emoji: "🧇",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=700",
    description: "Golden crispy waffles served with maple syrup.",
    ingredients: ["Flour", "Milk", "Eggs", "Butter", "Syrup"],
  },
  {
    id: 5,
    name: "Chocolate Crepes",
    category: "Breakfast",
    time: "15 min",
    emoji: "🥞",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=700",
    description: "Delicious thin crepes filled with melted chocolate.",
    ingredients: ["Flour", "Milk", "Eggs", "Chocolate"],
  },
  {
    id: 6,
    name: "Christmas Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
    description: "Fluffy pancakes for a cozy winter morning.",
    ingredients: ["Flour", "Milk", "Eggs", "Sugar", "Vanilla"],
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const categories = ["All", "Drinks", "Cookies", "Cakes", "Breakfast"];

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || recipe.category === category;

    return matchesSearch && matchesCategory;
  });

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">SWEETORA<span> ✦</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#recipes">Recipes</a>
          <a href="#about">About</a>
        </div>
        <div className="favorite-count">
          ♡ {favorites.length} Favorites
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="hero-content">
          <span className="season">✦ THE MAGIC OF CHRISTMAS ✦</span>
          <h1>Sweet Moments,<br /><span>Sweet Memories.</span></h1>
          <p>
            Discover magical holiday recipes, cozy drinks
            and delicious treats made with love.
          </p>
          <a href="#recipes" className="hero-button">
            Explore Recipes →
          </a>
        </div>
        <div className="hero-decoration">🎄</div>
        <div className="snow">❄ ✦ ❄ ✧ ❄</div>
      </header>

      <main id="recipes">
        <section className="section-heading">
          <span className="eyebrow">MADE WITH LOVE</span>
          <h2>Our Christmas Kitchen</h2>
          <p>Find your next favorite holiday treat.</p>
        </section>

        <div className="search-area">
          <input
            type="text"
            placeholder="Search delicious recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span>⌕</span>
        </div>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <section className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <article className="recipe-card" key={recipe.id}>
              <div className="recipe-image">
                <img src={recipe.image} alt={recipe.name} />
                <button
                  className="heart"
                  onClick={() => toggleFavorite(recipe.id)}
                  aria-label="Toggle favorite"
                >
                  {favorites.includes(recipe.id) ? "♥" : "♡"}
                </button>
                <span className="recipe-emoji">{recipe.emoji}</span>
              </div>

              <div className="recipe-info">
                <div className="recipe-meta">
                  <span>{recipe.category}</span>
                  <span>◷ {recipe.time}</span>
                </div>
                <h3>{recipe.name}</h3>
                <p>{recipe.description}</p>
                <button
                  className="details-button"
                  onClick={() => setSelectedRecipe(recipe)}
                >
                  View Recipe →
                </button>
              </div>
            </article>
          ))}
        </section>

        {filteredRecipes.length === 0 && (
          <p className="empty">No recipes found. Try another search! ✨</p>
        )}
      </main>

      <section className="about" id="about">
        <span>❄ MADE FOR THE COZIEST SEASON ❄</span>
        <h2>A little sweetness makes<br />every moment magical.</h2>
        <p>Welcome to SWEETORA, your little corner of holiday happiness.</p>
      </section>

      <footer>
        <h2>SWEETORA ✦</h2>
        <p>Made with love, sugar & a little Christmas magic.</p>
        <span>© 2026 SWEETORA</span>
      </footer>

      {selectedRecipe && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedRecipe(null)}
        >
          <div
            className="recipe-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedRecipe(null)}
            >
              ×
            </button>
            <img src={selectedRecipe.image} alt={selectedRecipe.name} />
            <span className="eyebrow">SWEETORA RECIPE</span>
            <h2>{selectedRecipe.name}</h2>
            <p>{selectedRecipe.description}</p>
            <h3>Ingredients</h3>
            <ul>
              {selectedRecipe.ingredients.map((ingredient) => (
                <li key={ingredient}>✦ {ingredient}</li>
              ))}
            </ul>
            <p className="modal-time">◷ Preparation time: {selectedRecipe.time}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;


