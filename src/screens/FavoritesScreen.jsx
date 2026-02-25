import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function FavoritesScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const { favorites, removeFavorite } = useFavorites();

    const renderFavoriteCard = (item) => (
        <TouchableOpacity
            key={item.idMeal}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Home', { screen: 'RecipeDetail', params: { mealId: item.idMeal } })}
        >
            <View style={styles.cardImageContainer}>
                <Image source={{ uri: item.strMealThumb }} style={styles.cardImage} />
            </View>
            <View style={styles.cardContent}>
                <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle} numberOfLines={1}>{item.strMeal}</Text>
                    <Text style={styles.cardMeta}>{item.strCategory || 'Recipe'} • {item.strArea || 'Global'}</Text>
                </View>
                <View style={styles.cardBottom}>
                    <View style={styles.tagContainer}>
                        <Text style={styles.tagText}>{item.strCategory || 'Saved'}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.removeButton}
                        activeOpacity={0.7}
                        onPress={() => removeFavorite(item.idMeal)}
                    >
                        <Ionicons name="heart-dislike" size={20} color={COLORS.rose500} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.backgroundLight} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <View style={styles.headerLeft}>
                    <Ionicons name="heart" size={24} color={COLORS.primary} />
                    <Text style={styles.headerTitle}>My Favorites</Text>
                </View>
                <Text style={styles.countBadge}>{favorites.length}</Text>
            </View>

            {favorites.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="heart-outline" size={64} color={COLORS.primaryBorder} />
                    <Text style={styles.emptyTitle}>No Favorites Yet</Text>
                    <Text style={styles.emptySubtitle}>Tap the heart icon on any recipe to save it here</Text>
                </View>
            ) : (
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                >
                    {favorites.map(renderFavoriteCard)}
                </ScrollView>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingBottom: 16,
        backgroundColor: COLORS.backgroundLight,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.primaryBorder,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.slate900,
        letterSpacing: -0.3,
    },
    countBadge: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary,
        backgroundColor: COLORS.primaryLight,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 9999,
        overflow: 'hidden',
    },
    emptyContainer: {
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
        marginTop: 12,
    },
    emptySubtitle: {
        fontSize: 14,
        color: COLORS.slate500,
        textAlign: 'center',
        lineHeight: 20,
    },
    listContainer: {
        padding: 16,
        gap: 14,
        paddingBottom: 24,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 12,
        gap: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
        borderWidth: 1,
        borderColor: 'rgba(243,145,18,0.05)',
    },
    cardImageContainer: {
        width: 90,
        height: 90,
        borderRadius: 12,
        overflow: 'hidden',
    },
    cardImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    cardContent: {
        flex: 1,
        justifyContent: 'space-between',
        paddingVertical: 2,
    },
    cardInfo: {},
    cardTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.slate900,
        lineHeight: 22,
    },
    cardMeta: {
        fontSize: 13,
        color: COLORS.slate500,
        marginTop: 4,
    },
    cardBottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 6,
    },
    tagContainer: {
        backgroundColor: COLORS.primaryLight,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 9999,
    },
    tagText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.primary,
    },
    removeButton: {
        padding: 6,
    },
});
