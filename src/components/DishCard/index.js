import React from "react";
import './index.css';

const DishCard = (props) => {

    const {
  dish,
  isSelected,
  onAddDish,
  onRemoveDish,
  onViewIngredients
} = props

  return (
    <div className="dish-card">
      <img className="dish-image" src={dish.image } alt={dish.name} />
      <div className="dish-body">
        <div className="dish-header">
          <h3>{dish.name}</h3>
          <span className={`tag ${dish.type === "VEG" ? "veg" : "non-veg"}`}>
            {dish.type}
          </span>
        </div>
        <p className="dish-desc">{dish.description}</p>

        <div className="dish-footer">
          <div className="left-actions">
            <button className="small" onClick={() => onViewIngredients(dish)}>
              Ingredients
            </button>
          </div>

          <div className="right-actions">
            {!isSelected ? (
              <button className="primary" onClick={() => onAddDish(dish.id)}>
                Add
              </button>
            ) : (
              <button className="secondary" onClick={() => onRemoveDish(dish.id)}>
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DishCard;