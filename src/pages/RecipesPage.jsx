import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";

function RecipesPage() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    getRecipes();
  }, []);

  async function getRecipes() {
    const { data, error } = await supabase
      .from("recipes")
      .select("*")
      .order("title", { ascending: true });

    if (error) {
      console.log(error);
    } else {
      setRecipes(data);
    }
  }

  const breakfast = recipes.filter(
    (recipe) => recipe.category === "breakfast"
  );

  const lunch = recipes.filter(
    (recipe) => recipe.category === "lunch"
  );

  const dinner = recipes.filter(
    (recipe) => recipe.category === "dinner"
  );

  const dessert = recipes.filter(
    (recipe) => recipe.category === "dessert"
  );

  return (
    <div>
      <h1>Recipes</h1>

      <Link to="/new">
        <button>Add Recipe</button>
      </Link>

      <h2>Breakfast</h2>

      {breakfast.map((recipe) => (
        <div key={recipe.id}>
          <Link to={`/recipe/${recipe.id}`}>
            <h3>{recipe.title}</h3>
          </Link>

          <p>{recipe.prep_time} min</p>

          <p>Servings: {recipe.servings}</p>
        </div>
      ))}

      <h2>Lunch</h2>

      {lunch.map((recipe) => (
        <div key={recipe.id}>
          <Link to={`/recipe/${recipe.id}`}>
            <h3>{recipe.title}</h3>
          </Link>

          <p>{recipe.prep_time} min</p>

          <p>Servings: {recipe.servings}</p>
        </div>
      ))}

      <h2>Dinner</h2>

      {dinner.map((recipe) => (
        <div key={recipe.id}>
          <Link to={`/recipe/${recipe.id}`}>
            <h3>{recipe.title}</h3>
          </Link>

          <p>{recipe.prep_time} min</p>

          <p>Servings: {recipe.servings}</p>
        </div>
      ))}

      <h2>Dessert</h2>

      {dessert.map((recipe) => (
        <div key={recipe.id}>
          <Link to={`/recipe/${recipe.id}`}>
            <h3>{recipe.title}</h3>
          </Link>

          <p>{recipe.prep_time} min</p>

          <p>Servings: {recipe.servings}</p>
        </div>
      ))}
    </div>
  );
}

export default RecipesPage;