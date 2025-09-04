import { createContext, useContext, useCallback, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

//===========================================

type FavoritesContextType = {
    favoriteRecipeIds: string[];
    addRecipeToFavorites: (recipeId: string) => void;
    removeRecipeFromFavorites: (recipeId: string) => void;
    isRecipeInFavorites: (recipeId: string) => boolean;
};

//===========================================

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

//===========================================

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const [favoriteRecipeIds, setFavoriteRecipeIds] = useLocalStorage<string[]>(
        "favoriteRecipes",
        []
    );

    //===========================================

    const addRecipeToFavorites = useCallback((recipeId: string) => {
        setFavoriteRecipeIds(currentRecipeIds => {
            const alreadyExists = currentRecipeIds.includes(recipeId);
            return alreadyExists ? currentRecipeIds : [...currentRecipeIds, recipeId];
        });
    }, [setFavoriteRecipeIds]);

    //===========================================

    const removeRecipeFromFavorites = useCallback((recipeId: string) => {
        setFavoriteRecipeIds(currentRecipeIds =>
            currentRecipeIds.filter(currentId => currentId !== recipeId)
        );
    }, [setFavoriteRecipeIds]);

    //===========================================

    const isRecipeInFavorites = useCallback((recipeId: string) => {
        return favoriteRecipeIds.includes(recipeId);
    }, [favoriteRecipeIds]);

    //===========================================

    const contextValue = useMemo(() => ({
        favoriteRecipeIds,
        addRecipeToFavorites,
        removeRecipeFromFavorites,
        isRecipeInFavorites
    }), [
        favoriteRecipeIds,
        addRecipeToFavorites,
        removeRecipeFromFavorites,
        isRecipeInFavorites
    ]);

    //===========================================

    return (
        <FavoritesContext.Provider value={contextValue}>
            {children}
        </FavoritesContext.Provider>
    );
}

//===========================================

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error("useFavorites must be used within a FavoritesProvider");
    }
    return context;
}
