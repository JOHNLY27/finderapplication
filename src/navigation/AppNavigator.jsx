import React from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen.jsx';
import SearchScreen from '../screens/SearchScreen.jsx';
import FavoritesScreen from '../screens/FavoritesScreen.jsx';
import PlanScreen from '../screens/PlanScreen.jsx';
import RecipeDetailScreen from '../screens/RecipeDetailScreen.jsx';

import { COLORS } from '../constants/theme.jsx';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="HomeMain" component={HomeScreen} />
            <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
        </Stack.Navigator>
    );
}

const TAB_ICONS = {
    Home: { focused: 'home', unfocused: 'home-outline' },
    Search: { focused: 'search', unfocused: 'search-outline' },
    Favorites: { focused: 'heart', unfocused: 'heart-outline' },
    Plan: { focused: 'list', unfocused: 'list-outline' },
};

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ focused, color }) => {
                        const icons = TAB_ICONS[route.name];
                        const iconName = focused ? icons.focused : icons.unfocused;
                        return <Ionicons name={iconName} size={26} color={color} />;
                    },
                    tabBarActiveTintColor: COLORS.primary,
                    tabBarInactiveTintColor: COLORS.slate400,
                    tabBarLabelStyle: {
                        fontSize: 10,
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: 0.5,
                        marginTop: -2,
                    },
                    tabBarStyle: {
                        backgroundColor: COLORS.white,
                        borderTopColor: COLORS.slate200,
                        borderTopWidth: 1,
                        paddingTop: 8,
                        paddingBottom: Platform.OS === 'ios' ? 24 : 10,
                        height: Platform.OS === 'ios' ? 84 : 64,
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeStack} />
                <Tab.Screen name="Search" component={SearchScreen} />
                <Tab.Screen name="Favorites" component={FavoritesScreen} />
                <Tab.Screen name="Plan" component={PlanScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}
