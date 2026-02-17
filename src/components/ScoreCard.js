
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';
import { LinearGradient } from 'expo-linear-gradient';

const ScoreCard = ({ title, score, type = 'neutral', icon }) => {
    let gradientColors = theme.gradients.card;
    let textColor = theme.colors.text;

    if (type === 'success') {
        gradientColors = ['#E8F5E9', '#C8E6C9'];
        textColor = theme.colors.success;
    } else if (type === 'warning') {
        gradientColors = ['#FFFDE7', '#FFF9C4'];
        textColor = theme.colors.warning;
    } else if (type === 'danger') {
        gradientColors = ['#FFEBEE', '#FFCDD2'];
        textColor = theme.colors.error;
    }

    return (
        <LinearGradient colors={gradientColors} style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                {/* Icon placeholder */}
            </View>
            <Text style={[styles.score, { color: textColor }]}>{score}</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: theme.borderRadius.l,
        padding: theme.spacing.m,
        marginBottom: theme.spacing.m,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.s,
    },
    title: {
        fontSize: 16,
        color: theme.colors.textLight,
        fontWeight: '600',
    },
    score: {
        fontSize: 28,
        fontWeight: 'bold',
    },
});

export default ScoreCard;
