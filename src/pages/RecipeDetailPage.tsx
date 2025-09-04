import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import FavoriteButton from "../components/FavoriteButton";

//===========================================

type Recipe = {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strInstructions: string;
    [key: string]: string | undefined;
};

//===========================================

type RecipeDetailResponse = {
    meals: Recipe[];
};

//===========================================

function RecipeDetailPage() {
    const { recipeId } = useParams<{ recipeId: string }>();

    const { data, isLoading, error } = useFetch<RecipeDetailResponse>(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(recipeId || "")}`
    );

    //===========================================

    if (isLoading) return <Spinner />;
    if (error) return <ErrorMessage message={error} />;

    const recipe = data?.meals?.[0];
    if (!recipe) return <p>Recipe not found.</p>;

    //===========================================

    const ingredients: string[] = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];
        if (ingredient && ingredient.trim()) {
            ingredients.push(`${measure} ${ingredient}`.trim());
        }
    }

    //===========================================

    return (
        <div className="recipe-detail">
            <h2>{recipe.strMeal}</h2>
            <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="recipe-detail__image"
            />
            <FavoriteButton recipeId={recipe.idMeal} />

            <h3>Ingredients</h3>
            <ul>
                {ingredients.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Instructions</h3>
            <p>{recipe.strInstructions}</p>
        </div>
    );
}

//===========================================

export default RecipeDetailPage;
