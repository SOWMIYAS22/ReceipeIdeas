export const getIngredientsList = (recipeDetails) => {
  if (!recipeDetails) return [];
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipeDetails[`strIngredient${i}`];
    const measure = recipeDetails[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }
  return ingredients;
};

export const estimateCookingTime = (instructions) => {
  if (!instructions) return 'Unknown';
  const wordCount = instructions.split(' ').length;
  if (wordCount < 100) return '15-20 min';
  if (wordCount < 200) return '30-40 min';
  return '45-60 min';
};

export const capitalizeFirst = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};