import { useFavorites } from "../context/FavoritesContext";

//===========================================

type FavoriteButtonProps = {
    recipeId: string;
};

//===========================================

function FavoriteButton({ recipeId }: FavoriteButtonProps) {
    const {
        isRecipeInFavorites,
        addRecipeToFavorites,
        removeRecipeFromFavorites
    } = useFavorites();

    const isFavorite = isRecipeInFavorites(recipeId);

    //===========================================

    function handleClick() {
        if (isFavorite) {
            removeRecipeFromFavorites(recipeId);
        } else {
            addRecipeToFavorites(recipeId);
        }
    }

    //===========================================

    return (
        <button onClick={handleClick} className="favorite-button">
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
    );
}

//===========================================

export default FavoriteButton;
