import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import RandomMeal from "./pages/RandomMeal";
import { FavoritesProvider } from "./context/FavoritesContext";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <FavoritesProvider>
                <Navbar />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/category/:categoryName" element={<CategoryPage />} />
                    <Route path="/recipe/:recipeId" element={<RecipeDetailPage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/search" element={<SearchResultsPage />} />
                    <Route path="/random" element={<RandomMeal />} />
                </Routes>
            </FavoritesProvider>
        </BrowserRouter>
    );
}

export default App;
