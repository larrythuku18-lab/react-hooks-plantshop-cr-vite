import React from "react";

function PlantCard({ plant, onUpdatePlant }) {
  function handleToggleSoldOut() {
    const updatedPlant = { ...plant, soldOut: !plant.soldOut };
    onUpdatePlant(updatedPlant);
  }

  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: {plant.price}</p>
      {plant.soldOut ? (
        <button onClick={handleToggleSoldOut}>Out of Stock</button>
      ) : (
        <button className="primary" onClick={handleToggleSoldOut}>
          In Stock
        </button>
      )}
    </li>
  );
}

export default PlantCard;
