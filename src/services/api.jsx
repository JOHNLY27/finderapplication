const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const fetchCategories = async () => {
    try {
        const response = await fetch(`${BASE_URL}/categories.php`);
        const data = await response.json();
        return data.categories || [];
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
};

export const searchMeals = async (query) => {
    try {
        const response = await fetch(`${BASE_URL}/search.php?s=${query}`);
        const data = await response.json();
        return data.meals || [];
    } catch (error) {
        console.error('Error searching meals:', error);
        return [];
    }
};

export const fetchMealsByCategory = async (category) => {
    try {
        const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
        const data = await response.json();
        return data.meals || [];
    } catch (error) {
        console.error('Error fetching meals by category:', error);
        return [];
    }
};

export const fetchMealDetail = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
        const data = await response.json();
        return data.meals ? data.meals[0] : null;
    } catch (error) {
        console.error('Error fetching meal detail:', error);
        return null;
    }
};

export const parseMealIngredients = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim()) {
            ingredients.push(`${measure ? measure.trim() : ''} ${ingredient.trim()}`.trim());
        }
    }
    return ingredients;
};

export const parseMealInstructions = (meal) => {
    if (!meal.strInstructions) return [];
    return meal.strInstructions
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0 && s !== '.');
};
