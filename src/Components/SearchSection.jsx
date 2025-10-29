import React from 'react';
import { Search, Clock, Sparkles } from 'lucide-react';
import { quickIngredients, moodCategories, quickSearchIngredients } from '../Constants/data';

const SearchSection = ({
  searchMode,
  setSearchMode,
  ingredient,
  setIngredient,
  handleSearch,
  handleQuickSearch,
  handleMoodSearch
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      {/* Search Mode Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setSearchMode(`${ingredient}`)}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            searchMode === 'ingredient'
              ? 'bg-orange-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Search className="w-4 h-4 inline mr-2" />
          By Ingredient
        </button>
        <button
          onClick={() => setSearchMode('mood')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            searchMode === 'mood'
              ? 'bg-orange-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Sparkles className="w-4 h-4 inline mr-2" />
          By Mood
        </button>
        <button
          onClick={() => setSearchMode('quick')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            searchMode === 'quick'
              ? 'bg-orange-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Clock className="w-4 h-4 inline mr-2" />
          Quick Ideas
        </button>
      </div>

    {searchMode === 'quick' && (
        <div className="text-center py-8">
          <Clock className="w-16 h-16 text-orange-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Limited on Time?
          </h3>
          <p className="text-gray-600 mb-6">
            Try these quick ingredient searches that typically yield fast recipes
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {quickSearchIngredients.map((ing) => (
              <button
                key={ing}
                onClick={() => handleQuickSearch(ing)}
                className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
              >
                {ing.charAt(0).toUpperCase() + ing.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


export default SearchSection;
