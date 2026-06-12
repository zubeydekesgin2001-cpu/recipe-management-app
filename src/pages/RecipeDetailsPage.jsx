import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function RecipeDetailsPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);

  const [ingredients, setIngredients] = useState([]);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    getRecipe();
    getIngredients();
  }, []);

  async function getRecipe() {
    const { data, error } = await supabase
      .from("recipes")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.log(error);
    } else {
      setRecipe(data);
    }
  }

  async function getIngredients() {
    const { data, error } = await supabase
      .from("ingredients")
      .select("*")
      .eq("recipe_id", id);

    if (error) {
      console.log(error);
    } else {
      setIngredients(data);
    }
  }

  async function addIngredient(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("ingredients")
      .insert([
        {
          recipe_id: id,
          name: name,
          amount: amount,
        },
      ]);

    if (error) {
      console.log(error);
    } else {
      setName("");
      setAmount("");
      getIngredients();
    }
  }

  async function deleteRecipe() {
    const { error } = await supabase
      .from("recipes")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Error deleting recipe");
    } else {
      alert("Recipe deleted");
      navigate("/");
    }
  }

  if (!recipe) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>{recipe.title}</h1>

      <p>Category: {recipe.category}</p>

      <p>Prep Time: {recipe.prep_time} min</p>

      <p>Servings: {recipe.servings}</p>

      <p>Instructions: {recipe.instructions}</p>

      <button onClick={deleteRecipe}>
        Delete Recipe
      </button>

      <br />
      <br />

      <button onClick={() => navigate(`/edit/${id}`)}>
        Edit Recipe
      </button>

      <h2>Ingredients</h2>

      {ingredients.map((ingredient) => (
        <div key={ingredient.id}>
          <p>
            {ingredient.name} - {ingredient.amount}
          </p>
        </div>
      ))}

      <form onSubmit={addIngredient}>
        <input
          type="text"
          placeholder="Ingredient name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">
          Add Ingredient
        </button>
      </form>
    </div>
  );
}

export default RecipeDetailsPage;