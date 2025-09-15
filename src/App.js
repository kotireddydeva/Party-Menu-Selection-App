import React, { useMemo, useState } from "react";
import { dishes as allDishes } from "./data/mockDishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientModal from "./components/IngredientModal";
import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [currentDish, setCurrentDish] = useState(null);

  const filteredDishes = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return allDishes.filter((d) => {
      if (selectedCategory !== "ALL" && d.mealType !== selectedCategory) {
        return false ;
      }
      if (vegOnly && d.type !== "VEG") {
        return false;
      }
      if (!term) return true;
      return (
        d.name.toLowerCase().includes(term) ||
        (d.description && d.description.toLowerCase().includes(term))
      );
    });
  }, [searchTerm, vegOnly, selectedCategory]);

  const handleAdd = (id) => {
    setSelectedDishes((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleRemove = (id) => {
    setSelectedDishes((prev) => prev.filter((x) => x !== id));
  };

  const selectedDishObjects = allDishes.filter((d) => selectedDishes.includes(d.id));

  return (
    <div className="app-container">
      <header>
        <h1>Party Menu Selection App</h1>
        <p className="subtitle">Choose dishes for your event. Filter, search, and view ingredients.</p>
      </header>

      <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />

      <main>
        <div className="content-grid">
          <section className="menu-section">
            <DishList
              dishes={filteredDishes}
              onAddDish={handleAdd}
              onRemoveDish={handleRemove}
              selectedDishes={selectedDishes}
              onViewIngredients={(dish) => setCurrentDish(dish)}
            />
          </section>

          <aside className="summary-section">
            <div className="summary-card">
              <h3>Selected Items ({selectedDishes.length})</h3>
              {selectedDishObjects.length ? (
                <ul className="summary-list">
                  {selectedDishObjects.map((d) => (
                    <li key={d.id}>
                      <div className="summary-item">
                        <img src={d.image} alt={d.name} />
                        <div>
                          <strong>{d.name}</strong>
                          <div className="small">{d.mealType} <br /> {d.type}</div>
                        </div>
                        <div>
                          <button className="tiny" onClick={() => handleRemove(d.id)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-msg">No items chosen yet.</div>
              )}

              <div className="summary-footer">
                <button
                  className="primary"
                  onClick={() => alert(`You've chosen ${selectedDishes.length} items.`)}
                  disabled={!selectedDishes.length}
                >
                  Confirm Selection
                </button>
                <button
                  className="secondary"
                  onClick={() => setSelectedDishes([])}
                  disabled={!selectedDishes.length}
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="info-card">
              <h4>Tips</h4>
              <ul>
                <li>Use the category tabs to narrow down meal type.</li>
                <li>Toggle "Veg only" to hide non-veg dishes.</li>
                <li>Click Ingredients to view the recipe items.</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <IngredientModal
        dish={currentDish}
        onClose={() => setCurrentDish(null)}
      />
    </div>
  );
}

export default App;
