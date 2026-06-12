import { Routes, Route } from "react-router-dom";

import RecipesPage from "./pages/RecipesPage";
import NewRecipePage from "./pages/NewRecipePage";
import RecipeDetailsPage from "./pages/RecipeDetailsPage";
import EditRecipePage from "./pages/EditRecipePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RecipesPage />} />

      <Route path="/new" element={<NewRecipePage />} />

      <Route path="/recipe/:id" element={<RecipeDetailsPage />} />

      <Route path="/edit/:id" element={<EditRecipePage />} />
    </Routes>
  );
}

export default App;
