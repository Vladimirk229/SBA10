import { useSearchParams } from "react-router-dom";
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

type SearchResponse = {
    meals: Recipe[] | null;
};

//===========================================

function SearchResultsPage() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("query") || "";

    const { data, isLoading, error } = useFetch<SearchResponse>(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
    );

    //===========================================

    if (isLoading) return <Spinner />;
    if (error) return <ErrorMessage message={error} />;
    if (!data?.meals || data.meals.length === 0) return <p>No results found for "{query}".</p>;

    //===========================================

    return (
        <div className="search-results-page">
            <h2>Search results for "{query}"</h2>
            <div className="search-results-page__grid">
                {data.meals.map((recipe) => (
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

export default SearchResultsPage;
