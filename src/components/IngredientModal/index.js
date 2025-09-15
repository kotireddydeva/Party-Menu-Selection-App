import React from "react";
import './index.css';

const IngredientModal = (props) => {
    const { dish, onClose } = props
    if (!dish) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    ×
                </button>
                <div className="modal-header">
                    <h2>{dish.name}</h2>
                    <span className="modal-sub">{dish.mealType} • {dish.type}</span>
                </div>

                <p className="modal-desc">{dish.description}</p>

                <h4>Ingredients</h4>
                <ul className="ingredient-list">
                    {dish.ingredients.map((ing, idx) => (
                        <li key={idx}>
                            <strong>{ing.name}</strong> — <span>{ing.quantity}</span>
                        </li>
                    ))}
                </ul>

                <div className="modal-actions">
                    <button onClick={onClose} className="primary">Close</button>
                </div>
            </div>
        </div>
    );
}

export default IngredientModal;