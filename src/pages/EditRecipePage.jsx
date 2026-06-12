import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function EditRecipePage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [servings, setServings] = useState("");
  const [instructions, setInstructions] = useState("");

  useEffect(() => {
    getRecipe();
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
      setTitle(data.title);
      setCategory(data.category);
      setPrepTime(data.prep_time);
      setServings(data.servings);
      setInstructions(data.instructions);
    }
  }

  async function updateRecipe(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("recipes")
      .update({
        title: title,
        category: category,
        prep_time: prepTime,
        servings: servings,
        instructions: instructions,
      })
      .eq("id", id);

    if (error) {
      console.log(error);
    } else {
      alert("Recipe updated!");
      navigate(`/recipe/${id}`);
    }
  }

  return (
    <div>
      <h1>Edit Recipe Page</h1>

      <form onSubmit={updateRecipe}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        <br />
        <br />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="dessert">Dessert</option>
        </select>

        <br />
        <br />

        <input
          type="number"
          value={prepTime}
          onChange={(e) => setPrepTime(e.target.value)}
          placeholder="Prep Time"
        />

        <br />
        <br />

        <input
          type="number"
          value={servings}
          onChange={(e) => setServings(e.target.value)}
          placeholder="Servings"
        />

        <br />
        <br />

        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder="Instructions"
        />

        <br />
        <br />

        <button type="submit">
          Update Recipe
        </button>
      </form>
    </div>
  );
}

export default EditRecipePage;