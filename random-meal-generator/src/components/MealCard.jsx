import React from "react";

const MealCard=({meal})=>{
  return(
    <div className="card">
    <h2>{meal.strMeal}</h2>
      <p><strong>Cuisine:</strong> {meal.strArea}</p>
      <p><strong>Category:</strong> {meal.strCategory}</p>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <p>{meal.strInstructions.slice(0, 200)}...</p>
  </div>

  );

}
export default MealCard;