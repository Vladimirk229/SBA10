import { Link } from "react-router-dom";

type RecipeCardProps = {
    title: string;
    imageUrl: string;
    linkTo: string;
};

function RecipeCard({ title, imageUrl, linkTo }: RecipeCardProps) {
    return (
        <div className="recipe-card">
            <Link to={linkTo} className="recipe-card__link">
                <img src={imageUrl} alt={title} className="recipe-card__image" />
                <h3 className="recipe-card__title">{title}</h3>
            </Link>
        </div>
    );
}

export default RecipeCard;
