
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { theme } from '../../styles/theme';
import { LinearGradient } from 'expo-linear-gradient';

const RoadmapScreen = () => {
    const [goals, setGoals] = useState([
        { id: 1, title: 'Walk 5km this week', impact: '-1.2kg CO2', completed: true },
        { id: 2, title: 'Switch to LED bulbs', impact: '-0.5kg CO2', completed: false },
        { id: 3, title: 'Meat-free Monday', impact: '-3.3kg CO2', completed: false },
        { id: 4, title: 'Reduce shower time by 2 mins', impact: 'Save 20L Water', completed: false },
    ]);

    const toggleGoal = (id) => {
        setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
    };

    return (
        <ScreenWrapper>
            <Text style={styles.title}>30-Day Materiality Roadmap</Text>
            <Text style={styles.subtitle}>Your personalized path to sustainability</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
                {goals.map((goal) => (
                    <TouchableOpacity key={goal.id} onPress={() => toggleGoal(goal.id)} activeOpacity={0.8}>
                        <LinearGradient
                            colors={goal.completed ? ['#E8F5E9', '#C8E6C9'] : ['#FFFFFF', '#F5F5F5']}
                            style={styles.goalCard}
                        >
                            <View style={styles.goalHeader}>
                                <Text style={[styles.goalTitle, goal.completed && styles.completedText]}>
                                    {goal.title}
                                </Text>
                                {goal.completed && <Text style={styles.checkMark}>✓</Text>}
                            </View>
                            <Text style={styles.goalImpact}>{goal.impact}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    title: {
        ...theme.typography.h1,
        fontSize: 24,
        color: theme.colors.primary,
        marginBottom: theme.spacing.xs,
    },
    subtitle: {
        ...theme.typography.caption,
        fontSize: 14,
        marginBottom: theme.spacing.l,
    },
    goalCard: {
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.m,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    goalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
    },
    goalTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: theme.colors.textLight,
    },
    checkMark: {
        fontSize: 18,
        color: theme.colors.success,
        fontWeight: 'bold',
    },
    goalImpact: {
        fontSize: 14,
        color: theme.colors.secondary,
        fontWeight: '500',
    },
});

export default RoadmapScreen;
