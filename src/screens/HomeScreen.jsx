import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    Image,
    TouchableOpacity,
    FlatList,
    Dimensions,
    StatusBar,
    ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme.jsx';
import { fetchMealsByCategory, fetchCategories, searchMeals } from '../services/api.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SIZES.padding * 2 - SIZES.cardGap) / 2;

const CATEGORY_ICONS = {
    Beef: 'flame',
    Chicken: 'egg',
    Dessert: 'ice-cream',
    Lamb: 'restaurant',
    Miscellaneous: 'apps',
    Pasta: 'fast-food',
    Pork: 'restaurant',
    Seafood: 'fish',
    Side: 'leaf',
    Starter: 'sunny',
    Vegan: 'leaf',
    Vegetarian: 'nutrition',
    Breakfast: 'sunny',
    Goat: 'flame',
};

export default function HomeScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();

    const [categories, setCategories] = useState([]);
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('Chicken');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchTimeout, setSearchTimeout] = useState(null);

    useEffect(() => {
        loadCategories();
        loadMeals('Chicken');
    }, []);

    const loadCategories = async () => {
        const cats = await fetchCategories();
        setCategories(cats.slice(0, 8));
    };

    const loadMeals = async (category) => {
        setLoading(true);
        const data = await fetchMealsByCategory(category);
        setMeals(data.slice(0, 8));
        setLoading(false);
    };

    const handleCategoryPress = (catName) => {
        setActiveCategory(catName);
        setSearchQuery('');
        loadMeals(catName);
    };

    const handleSearch = useCallback((text) => {
        setSearchQuery(text);
        if (searchTimeout) clearTimeout(searchTimeout);
        if (text.trim().length === 0) {
            loadMeals(activeCategory);
            return;
        }
        const timeout = setTimeout(async () => {
            setLoading(true);
            const results = await searchMeals(text);
            setMeals(results.slice(0, 10));
            setLoading(false);
        }, 500);
        setSearchTimeout(timeout);
    }, [activeCategory, searchTimeout]);

    const toggleFavorite = (meal) => {
        if (isFavorite(meal.idMeal)) {
            removeFavorite(meal.idMeal);
        } else {
            addFavorite(meal);
        }
    };

    const renderCategoryChip = (cat) => {
        const isActive = cat.strCategory === activeCategory;
        const iconName = CATEGORY_ICONS[cat.strCategory] || 'restaurant';
        return (
            <TouchableOpacity
                key={cat.idCategory}
                style={[styles.chip, isActive ? styles.chipActive : styles.chipInactive]}
                onPress={() => handleCategoryPress(cat.strCategory)}
                activeOpacity={0.7}
            >
                <Ionicons name={iconName} size={16} color={isActive ? '#fff' : COLORS.slate700} />
                <Text style={[styles.chipText, isActive ? styles.chipTextActive : styles.chipTextInactive]}>
                    {cat.strCategory}
                </Text>
            </TouchableOpacity>
        );
    };

    const renderRecipeCard = ({ item }) => {
        const fav = isFavorite(item.idMeal);
        return (
            <TouchableOpacity
                style={styles.card}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('RecipeDetail', { mealId: item.idMeal, mealName: item.strMeal })}
            >
                <View style={styles.cardImageContainer}>
                    <Image source={{ uri: item.strMealThumb }} style={styles.cardImage} />
                    <TouchableOpacity
                        style={styles.heartButton}
                        activeOpacity={0.7}
                        onPress={() => toggleFavorite(item)}
                    >
                        <Ionicons
                            name={fav ? 'heart' : 'heart-outline'}
                            size={18}
                            color={fav ? COLORS.rose500 : COLORS.slate400}
                        />
                    </TouchableOpacity>
                </View>
                <View style={styles.cardContent}>
                    <Text style={styles.cardTitle} numberOfLines={2}>{item.strMeal}</Text>
                    <View style={styles.cardMeta}>
                        <Ionicons name="time-outline" size={14} color={COLORS.slate500} />
                        <Text style={styles.cardTime}>{item.strCategory || activeCategory}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.backgroundLight} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <View style={styles.headerLeft}>
                    <View style={styles.logoContainer}>
                        <Ionicons name="restaurant" size={20} color="#fff" />
                    </View>
                    <Text style={styles.headerTitle}>RecipeFinder</Text>
                </View>
                <TouchableOpacity style={styles.profileButton}>
                    <Image
                        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXL56SBgRZEb3knwdW-IGD9G64bbTj1R2W8PMYcu6hM8exrXlRxOk9Lvrt2oT75qDAjPRMWrQVmKG19aMnvXaV998tVo9EHoy_-tAX5iqzfbm_BYLT1NU_Z3G7qp5LlEdUSdYBJNVl8aUEVmhE6KVFITWF8sDJCXjknK8ClCRBDr8oLqA70i_cUmHBLg970wnLBdiddrTpspG7nTwVjjidOCIJybQWHcas5VjTcFroWcNpvFgAHdO2-5fcVUfaM3fw-ynnfGkkoN0t' }}
                        style={styles.profileImage}
                    />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <View style={styles.searchBar}>
                        <Ionicons name="search" size={22} color={COLORS.primary} style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search for recipes..."
                            placeholderTextColor={COLORS.slate400}
                            value={searchQuery}
                            onChangeText={handleSearch}
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => handleSearch('')}>
                                <Ionicons name="close-circle" size={20} color={COLORS.slate400} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* Categories */}
                <View style={styles.categoriesContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList}>
                        {categories.map(renderCategoryChip)}
                    </ScrollView>
                </View>

                {/* Recommended Recipes */}
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>
                            {searchQuery ? 'Search Results' : 'Recommended Recipes'}
                        </Text>
                        <Text style={styles.viewAllText}>{meals.length} found</Text>
                    </View>

                    {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={COLORS.primary} />
                            <Text style={styles.loadingText}>Loading recipes...</Text>
                        </View>
                    ) : meals.length === 0 ? (
                        <View style={styles.loadingContainer}>
                            <Ionicons name="search-outline" size={48} color={COLORS.slate400} />
                            <Text style={styles.loadingText}>No recipes found</Text>
                        </View>
                    ) : (
                        <FlatList
                            data={meals}
                            renderItem={renderRecipeCard}
                            keyExtractor={(item) => item.idMeal}
                            numColumns={2}
                            columnWrapperStyle={styles.gridRow}
                            scrollEnabled={false}
                        />
                    )}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundLight,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.padding,
        paddingBottom: 12,
        backgroundColor: COLORS.backgroundLight,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    logoContainer: {
        backgroundColor: COLORS.primary,
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.slate900,
        letterSpacing: -0.3,
    },
    profileButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primaryLight,
        borderWidth: 1,
        borderColor: COLORS.primaryBorder,
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    searchContainer: {
        paddingHorizontal: SIZES.padding,
        paddingVertical: 12,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 52,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: COLORS.slate900,
        paddingVertical: 0,
    },
    categoriesContainer: {
        paddingVertical: 8,
    },
    categoriesList: {
        paddingHorizontal: SIZES.padding,
        gap: 10,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 40,
        paddingHorizontal: 18,
        borderRadius: 9999,
        gap: 6,
    },
    chipActive: {
        backgroundColor: COLORS.primary,
    },
    chipInactive: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.slate200,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '600',
    },
    chipTextActive: {
        color: '#fff',
    },
    chipTextInactive: {
        color: COLORS.slate700,
    },
    sectionContainer: {
        paddingHorizontal: SIZES.padding,
        paddingTop: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.slate900,
    },
    viewAllText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
        gap: 12,
    },
    loadingText: {
        fontSize: 14,
        color: COLORS.slate500,
        marginTop: 4,
    },
    gridRow: {
        justifyContent: 'space-between',
        marginBottom: SIZES.cardGap,
    },
    card: {
        width: CARD_WIDTH,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.slate100,
    },
    cardImageContainer: {
        height: 150,
        width: '100%',
        position: 'relative',
    },
    cardImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    heartButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.9)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    cardContent: {
        padding: 12,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.slate900,
        lineHeight: 18,
    },
    cardMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 6,
    },
    cardTime: {
        fontSize: 12,
        color: COLORS.slate500,
    },
});
