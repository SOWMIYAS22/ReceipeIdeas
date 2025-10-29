import React from 'react';
import { X, Clock, ExternalLink, Loader } from 'lucide-react';
import { getIngredientsList, estimateCookingTime } from '../Utils/helpers';

const RecipeModel = ({ recipe, recipeDetails, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full my-8 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {recipe.strMeal}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {recipeDetails ? (
          <div className="p-6">
            <img
              src={recipeDetails.strMealThumb}
              alt={recipeDetails.strMeal}
              className="w-full h-64 object-cover rounded-xl mb-6"
            />

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Category</div>
                <div className="font-semibold text-gray-800">
                  {recipeDetails.strCategory}
                </div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Cuisine</div>
                <div className="font-semibold text-gray-800">
                  {recipeDetails.strArea}
                </div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Est. Time</div>
                <div className="font-semibold text-gray-800">
                  <Clock className="w-4 h-4 inline mr-1" />
                  {estimateCookingTime(recipeDetails.strInstructions)}
                </div>
              </div>
              {recipeDetails.strYoutube && (
                <div className="bg-orange-50 p-4 rounded-lg">
                  <a
                    href={recipeDetails.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 font-semibold hover:text-orange-700 flex items-center"
                  >
                    Watch Video
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                </div>
              )}
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Ingredients
              </h3>
              <ul className="space-y-2">
                {getIngredientsList(recipeDetails).map((ing, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    <span className="text-gray-700">{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Instructions
              </h3>
              <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                {recipeDetails.strInstructions}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Loader className="w-12 h-12 text-orange-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading recipe details...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeModel;