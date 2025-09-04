import { useEffect, useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

//===========================================

type Recipe = {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
};

//===========================================

type RecipeDetailResponse = {
    meals: Recipe[]; 
};

//===========================================

function FavoritesPage() {
    const { favoriteRecipeIds } = useFavorites();
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    //===========================================

    useEffect(() => {
        async function fetchFavorites() {
            setIsLoading(true);
            setError(null);
            setRecipes([]);

            try {
                const results = await Promise.all(
                    favoriteRecipeIds.map(async (id) => {
                        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
                        const json: RecipeDetailResponse = await response.json();
                        return json.meals?.[0];
                    })
                );

                const validRecipes = results.filter((recipe): recipe is Recipe => Boolean(recipe));
                setRecipes(validRecipes);
            } catch (err) {
                setError("Failed to load favorite recipes.");
            } finally {
                setIsLoading(false);
            }
        }

        if (favoriteRecipeIds.length > 0) {
            fetchFavorites();
        }
    }, [favoriteRecipeIds]);

    //===========================================

    if (isLoading) return <Spinner />;
    if (error) return <ErrorMessage message={error} />;
    if (favoriteRecipeIds.length === 0) return <p>No favorite recipes yet.</p>;

    //===========================================

    return (
        <div className="favorites-page">
            <h2>Your Favorites</h2>
            <div className="favorites-page__grid">
                {recipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.idMeal}
                        title={recipe.strMeal}
                        imageUrl={recipe.strMealThumb}
                        linkTo={`/recipe/${recipe.idMeal}`}
                    />
                ))}
            </div>
        </div>
    );
}

//===========================================

export default FavoritesPage;
