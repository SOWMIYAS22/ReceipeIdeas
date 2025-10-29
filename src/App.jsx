import React, { useState } from 'react';
import Header from './Components/Header';
import SearchSection from './Components/SearchSection';
import RecipeCard from './Components/RecipeCard';
import RecipeModal from './Components/RecipeModel';
import LoadingSpinner from './Components/LoadingSpinner';
import { searchByIngredient, fetchRecipeDetails } from './Services/api';
import { moodCategories } from './Constants/data';
import { Search } from 'lucide-react';

function App() {
  const [searchMode, setSearchMode] = useState('ingredient');
  const [ingredient, setIngredient] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeDetails, setRecipeDetails] = useState(null);

  const handleSearch = async () => {
    if (ingredient.trim()) {
      setLoading(true);
      const results = await searchByIngredient(ingredient.trim());
      setRecipes(results);
      setLoading(false);
    }
  };

  const handleQuickSearch = async (ing) => {
    setIngredient(ing);
    setLoading(true);
    const results = await searchByIngredient(ing);
    setRecipes(results);
    setLoading(false);
  };

  const handleMoodSearch = async (mood) => {
    const ingredients = moodCategories[mood].ingredients;
    if (ingredients && ingredients.length > 0) {
      setLoading(true);
      const results = await searchByIngredient(ingredients[0]);
      setRecipes(results);
      setLoading(false);
    }
  };

  const openRecipeDetails = async (recipe) => {
    setSelectedRecipe(recipe);
    const details = await fetchRecipeDetails(recipe.idMeal);
    setRecipeDetails(details);
  };

  const closeRecipeDetails = () => {
    setSelectedRecipe(null);
    setRecipeDetails(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <SearchSection
          searchMode={searchMode}
          setSearchMode={setSearchMode}
          ingredient={ingredient}
          setIngredient={setIngredient}
          handleSearch={handleSearch}
          handleQuickSearch={handleQuickSearch}
          handleMoodSearch={handleMoodSearch}
        />

        {loading && <LoadingSpinner message="Searching for delicious recipes..." />}

        {!loading && recipes.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Found {recipes.length} Recipe{recipes.length !== 1 ? 's' : ''}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  onClick={openRecipeDetails}
                />
              ))}
            </div>
          </div>
        )}

        {!loading && recipes.length === 0 && ingredient && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No recipes found
            </h3>
            <p className="text-gray-600">
              Try searching for a different ingredient or check your spelling
            </p>
          </div>
        )}
      </div>

      <RecipeModal
        recipe={selectedRecipe}
        recipeDetails={recipeDetails}
        onClose={closeRecipeDetails}
      />
    </div>
  );
}

export default App;