import React, { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([]);

    const addFavorite = (meal) => {
        setFavorites((prev) => {
            if (prev.find((f) => f.idMeal === meal.idMeal)) return prev;
            return [...prev, meal];
        });
    };

    const removeFavorite = (idMeal) => {
        setFavorites((prev) => prev.filter((f) => f.idMeal !== idMeal));
    };

    const isFavorite = (idMeal) => {
        return favorites.some((f) => f.idMeal === idMeal);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
}
