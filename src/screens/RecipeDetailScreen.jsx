import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme.jsx';
import { fetchMealDetail, parseMealIngredients, parseMealInstructions } from '../services/api.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function RecipeDetailScreen({ route, navigation }) {
    const insets = useSafeAreaInsets();
    const { mealId } = route.params;
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();

    const [meal, setMeal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [checkedIngredients, setCheckedIngredients] = useState([]);

    useEffect(() => {
        loadMealDetail();
    }, [mealId]);

    const loadMealDetail = async () => {
        setLoading(true);
        const data = await fetchMealDetail(mealId);
        setMeal(data);
        setLoading(false);
    };

    const toggleIngredient = (index) => {
        setCheckedIngredients((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };

    const toggleFav = () => {
        if (!meal) return;
        if (isFavorite(meal.idMeal)) {
            removeFavorite(meal.idMeal);
        } else {
            addFavorite({
                idMeal: meal.idMeal,
                strMeal: meal.strMeal,
                strMealThumb: meal.strMealThumb,
                strCategory: meal.strCategory,
                strArea: meal.strArea,
            });
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.centerContent]}>
                <StatusBar barStyle="dark-content" backgroundColor={COLORS.backgroundLight} />
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading recipe...</Text>
            </View>
        );
    }

    if (!meal) {
        return (
            <View style={[styles.container, styles.centerContent]}>
                <StatusBar barStyle="dark-content" backgroundColor={COLORS.backgroundLight} />
                <Ionicons name="alert-circle-outline" size={48} color={COLORS.slate400} />
                <Text style={styles.loadingText}>Recipe not found</Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={{ color: COLORS.primary, fontWeight: '700', marginTop: 12 }}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const ingredients = parseMealIngredients(meal);
    const instructions = parseMealInstructions(meal);
    const fav = isFavorite(meal.idMeal);
    const bottomBarHeight = 56 + (Platform.OS === 'ios' ? insets.bottom : 16);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: bottomBarHeight + 20 }}
            >
                {/* Hero Image */}
                <View style={styles.heroContainer}>
                    <Image source={{ uri: meal.strMealThumb }} style={styles.heroImage} />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.6)']}
                        style={styles.heroGradient}
                    />
                    <View style={[styles.topNav, { top: insets.top + 10 }]}>
                        <TouchableOpacity style={styles.navButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
                            <Ionicons name="arrow-back" size={22} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.navButton} onPress={toggleFav} activeOpacity={0.7}>
                            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={22} color={fav ? COLORS.rose500 : '#fff'} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Content Card */}
                <View style={styles.contentCard}>
                    <Text style={styles.categoryLabel}>{(meal.strCategory || '').toUpperCase()}</Text>
                    <Text style={styles.title}>{meal.strMeal}</Text>

                    {/* Metadata Grid */}
                    <View style={styles.metaGrid}>
                        <View style={styles.metaItem}>
                            <Ionicons name="restaurant-outline" size={22} color={COLORS.primary} />
                            <Text style={styles.metaLabel}>Category</Text>
                            <Text style={styles.metaValue}>{meal.strCategory}</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Ionicons name="globe-outline" size={22} color={COLORS.primary} />
                            <Text style={styles.metaLabel}>Cuisine</Text>
                            <Text style={styles.metaValue}>{meal.strArea || 'N/A'}</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Ionicons name="list-outline" size={22} color={COLORS.primary} />
                            <Text style={styles.metaLabel}>Items</Text>
                            <Text style={styles.metaValue}>{ingredients.length}</Text>
                        </View>
                    </View>

                    {/* Ingredients */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Ingredients</Text>
                            <Text style={styles.sectionCount}>{ingredients.length} items</Text>
                        </View>
                        {ingredients.map((ingredient, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.ingredientRow}
                                onPress={() => toggleIngredient(index)}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.checkbox, checkedIngredients.includes(index) && styles.checkboxChecked]}>
                                    {checkedIngredients.includes(index) && (
                                        <Ionicons name="checkmark" size={14} color="#fff" />
                                    )}
                                </View>
                                <Text style={[styles.ingredientText, checkedIngredients.includes(index) && styles.ingredientChecked]}>
                                    {ingredient}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Instructions */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Instructions</Text>
                        {instructions.map((instruction, index) => (
                            <View key={index} style={styles.instructionRow}>
                                <View style={styles.stepBadge}>
                                    <Text style={styles.stepNumber}>{index + 1}</Text>
                                </View>
                                <Text style={styles.instructionText}>{instruction}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Bar */}
            <View style={[styles.bottomBar, { paddingBottom: Platform.OS === 'ios' ? insets.bottom : 16 }]}>
                <TouchableOpacity style={styles.cookButton} activeOpacity={0.8}>
                    <Ionicons name="checkmark-circle" size={22} color="#fff" />
                    <Text style={styles.cookButtonText}>Mark as Cooked</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.shareButton} activeOpacity={0.7}>
                    <Ionicons name="share-outline" size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.backgroundLight },
    centerContent: { alignItems: 'center', justifyContent: 'center', gap: 8 },
    loadingText: { fontSize: 14, color: COLORS.slate500, marginTop: 8 },
    heroContainer: { height: 320, width: '100%', position: 'relative' },
    heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    heroGradient: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '60%' },
    topNav: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
    navButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
    contentCard: { marginTop: -24, borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: COLORS.backgroundLight, paddingHorizontal: 20, paddingTop: 28 },
    categoryLabel: { color: COLORS.primary, fontWeight: '600', fontSize: 13, letterSpacing: 1.5 },
    title: { fontSize: 28, fontWeight: '700', color: COLORS.slate900, marginTop: 6, lineHeight: 34 },
    metaGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24, gap: 10 },
    metaItem: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 16, paddingHorizontal: 4, borderRadius: 16, borderWidth: 1, borderColor: COLORS.primaryBorder, backgroundColor: COLORS.primaryLight, gap: 6 },
    metaLabel: { fontSize: 11, color: COLORS.slate500, textAlign: 'center' },
    metaValue: { fontSize: 14, fontWeight: '700', color: COLORS.slate900, textAlign: 'center' },
    section: { marginTop: 28 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
    sectionTitle: { fontSize: 20, fontWeight: '700', color: COLORS.slate900, marginBottom: 16 },
    sectionCount: { fontSize: 14, color: COLORS.slate500, marginBottom: 16 },
    ingredientRow: { flexDirection: 'row', alignItems: 'center', padding: 14, backgroundColor: COLORS.slate100, borderRadius: 12, marginBottom: 10, gap: 12 },
    checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: COLORS.slate200, alignItems: 'center', justifyContent: 'center' },
    checkboxChecked: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    ingredientText: { fontSize: 16, color: COLORS.slate900, flex: 1 },
    ingredientChecked: { textDecorationLine: 'line-through', color: COLORS.slate400 },
    instructionRow: { flexDirection: 'row', marginBottom: 20, gap: 14, alignItems: 'flex-start' },
    stepBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
    stepNumber: { color: '#fff', fontWeight: '700', fontSize: 14 },
    instructionText: { flex: 1, fontSize: 16, color: COLORS.slate900, lineHeight: 24 },
    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: COLORS.slate200, gap: 12 },
    cookButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: 16, gap: 8, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
    cookButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
    shareButton: { width: 56, height: 56, borderRadius: 16, borderWidth: 2, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
});
