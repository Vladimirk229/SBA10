import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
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

type CategoryRecipeResponse = {
    meals: Recipe[];
};

//===========================================

function CategoryPage() {
    const { categoryName } = useParams<{ categoryName: string }>();

    const { data, isLoading, error } = useFetch<CategoryRecipeResponse>(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(categoryName || "")}`
    );

    if (isLoading) return <Spinner />;
    if (error) return <ErrorMessage message={error} />;

    return (
        <div className="category-page">
            <h2>Category: {categoryName}</h2>
            <div className="category-page__grid">
                {data?.meals.map((recipe) => (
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

export default CategoryPage;
