import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

//===========================================

type Meal = {
    idMeal: string;
    strMeal: string;
    strInstructions: string;
    strMealThumb: string;
};

//===========================================

export default function RandomMeal() {
    const [meal, setMeal] = useState<Meal | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        fetch("https://www.themealdb.com/api/json/v1/1/random.php")
            .then((response) => {
                if (!response.ok) throw new Error("Failed to fetch random meal");
                return response.json();
            })
            .then((data) => {
                setMeal(data.meals[0]);
                setIsError(false);
            })
            .catch(() => setIsError(true))
            .finally(() => setIsLoading(false));
    }, []);

    if (isLoading) return <Spinner />;
    if (isError || !meal) return <ErrorMessage message="Could not load meal." />;

    return (
        <section className="random-meal">
            <h1>{meal.strMeal}</h1>
            <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-image" />
            <p>{meal.strInstructions}</p>
            <Link to="/" className="back-link">← Back to Categories</Link>
        </section>
    );
}
