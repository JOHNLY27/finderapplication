import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FavoritesProvider } from './src/context/FavoritesContext.jsx';
import AppNavigator from './src/navigation/AppNavigator.jsx';

export default function App() {
    return (
        <SafeAreaProvider>
            <FavoritesProvider>
                <AppNavigator />
            </FavoritesProvider>
        </SafeAreaProvider>
    );
}
