import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme.jsx';

export default function PlanScreen() {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <Ionicons name="list-outline" size={64} color={COLORS.primaryBorder} />
            <Text style={styles.title}>Meal Plan</Text>
            <Text style={styles.subtitle}>Organize your weekly meals</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundLight,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.slate900,
        marginTop: 8,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.slate500,
    },
});
