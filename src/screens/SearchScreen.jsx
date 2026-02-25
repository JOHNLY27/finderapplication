import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    FlatList,
    Image,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
    Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme.jsx';
import { searchMeals } from '../services/api.jsx';

const { width } = Dimensions.get('window');

export default function SearchScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async () => {
        if (!query.trim()) return;
        setLoading(true);
        setHasSearched(true);
        const data = await searchMeals(query.trim());
        setResults(data);
        setLoading(false);
    };

    const renderResultCard = ({ item }) => (
        <TouchableOpacity
            style={styles.resultCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Home', { screen: 'RecipeDetail', params: { mealId: item.idMeal } })}
        >
            <Image source={{ uri: item.strMealThumb }} style={styles.resultImage} />
            <View style={styles.resultInfo}>
                <Text style={styles.resultTitle} numberOfLines={2}>{item.strMeal}</Text>
                <Text style={styles.resultMeta}>{item.strCategory || 'Recipe'} • {item.strArea || 'Global'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.slate400} />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.backgroundLight} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <Text style={styles.headerTitle}>Search Recipes</Text>
            </View>

            {/* Search Input */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={22} color={COLORS.primary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Type a meal name..."
                        placeholderTextColor={COLORS.slate400}
                        value={query}
                        onChangeText={setQuery}
                        onSubmitEditing={handleSearch}
                        returnKeyType="search"
                    />
                    {query.length > 0 && (
                        <TouchableOpacity onPress={() => { setQuery(''); setResults([]); setHasSearched(false); }}>
                            <Ionicons name="close-circle" size={20} color={COLORS.slate400} />
                        </TouchableOpacity>
                    )}
                </View>
                <TouchableOpacity style={styles.searchButton} onPress={handleSearch} activeOpacity={0.8}>
                    <Text style={styles.searchButtonText}>Search</Text>
                </TouchableOpacity>
            </View>

            {/* Results */}
            {loading ? (
                <View style={styles.centerContent}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                    <Text style={styles.helperText}>Searching...</Text>
                </View>
            ) : !hasSearched ? (
                <View style={styles.centerContent}>
                    <Ionicons name="search-outline" size={64} color={COLORS.primaryBorder} />
                    <Text style={styles.emptyTitle}>Find Your Next Dish</Text>
                    <Text style={styles.helperText}>Search by meal name to discover recipes from around the world</Text>
                </View>
            ) : results.length === 0 ? (
                <View style={styles.centerContent}>
                    <Ionicons name="sad-outline" size={64} color={COLORS.primaryBorder} />
                    <Text style={styles.emptyTitle}>No Results</Text>
                    <Text style={styles.helperText}>Try a different search term</Text>
                </View>
            ) : (
                <FlatList
                    data={results}
                    renderItem={renderResultCard}
                    keyExtractor={(item) => item.idMeal}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundLight,
    },
    header: {
        paddingHorizontal: 24,
        paddingBottom: 12,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.slate900,
    },
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        paddingBottom: 16,
        gap: 10,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        paddingHorizontal: 14,
        height: 52,
        gap: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: COLORS.slate900,
        paddingVertical: 0,
    },
    searchButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        paddingHorizontal: 20,
        height: 52,
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchButtonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 15,
    },
    centerContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
        gap: 8,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.slate900,
        marginTop: 8,
    },
    helperText: {
        fontSize: 14,
        color: COLORS.slate500,
        textAlign: 'center',
        lineHeight: 20,
    },
    listContainer: {
        paddingHorizontal: 24,
        paddingBottom: 24,
        gap: 12,
    },
    resultCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 12,
        gap: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 2,
        elevation: 1,
        borderWidth: 1,
        borderColor: COLORS.slate100,
    },
    resultImage: {
        width: 64,
        height: 64,
        borderRadius: 12,
    },
    resultInfo: {
        flex: 1,
    },
    resultTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.slate900,
        lineHeight: 20,
    },
    resultMeta: {
        fontSize: 13,
        color: COLORS.slate500,
        marginTop: 4,
    },
});
