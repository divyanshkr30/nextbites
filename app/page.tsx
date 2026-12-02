
import RecipeGrid from "./components/RecipeGrid";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main className="container">
      <h1>Find your next bite.</h1>

      <p className="subtitle">
        Discover delicious recipes from around the world.
      </p>

      <RecipeGrid recipes={recipes} />
    </main>
  );
}
