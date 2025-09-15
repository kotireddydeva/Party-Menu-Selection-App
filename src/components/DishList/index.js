import React from "react";
import DishCard from "../DishCard";
import './index.css'

const DishList = (props) => {
  const {
    dishes,
    onAddDish,
    onRemoveDish,
    selectedDishes,
    onViewIngredients
  } = props
  if (!dishes.length) {
    return <div className="no-results">No dishes found.</div>;
  }

  return (
    <div className="dish-list">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}

export default DishList;