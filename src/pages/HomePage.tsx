import useFetch from "../hooks/useFetch";
import RecipeCard from "../components/RecipeCard";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

//===========================================

type Category = {
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
};

//===========================================

type CategoryResponse = {
    categories: Category[];
};

//===========================================

function HomePage() {
    const { data, isLoading, error } = useFetch<CategoryResponse>(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
    );

    if (isLoading) return <Spinner />;
    if (error) return <ErrorMessage message={error} />;

    return (
        <div className="homepage">
            <h2>Recipe Categories</h2>
            <div className="homepage__grid">
                {data?.categories.map((category) => (
                    <RecipeCard
                        key={category.idCategory}
                        title={category.strCategory}
                        imageUrl={category.strCategoryThumb}
                        linkTo={`/category/${encodeURIComponent(category.strCategory)}`}
                    />
                ))}
            </div>
        </div>
    );
}

//===========================================

export default HomePage;
