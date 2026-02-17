
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase';
import ScreenWrapper from '../../components/ScreenWrapper';
import CustomButton from '../../components/CustomButton';
import { theme } from '../../styles/theme';

const Badge = ({ title, earned, emoji }) => (
    <View style={[styles.badge, !earned && styles.badgeLocked]}>
        <Text style={styles.badgeEmoji}>{earned ? emoji : '🔒'}</Text>
        <Text style={styles.badgeText}>{title}</Text>
    </View>
);

const ProfileScreen = () => {
    const handleLogout = () => {
        signOut(auth);
    };

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.title}>Your Profile</Text>
                <Text style={styles.subtitle}>Prashant</Text>
            </View>

            <Text style={styles.sectionTitle}>Achievements 🏆</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.badgesContainer}>
                <Badge title="Eco Starter" earned={true} emoji="🌱" />
                <Badge title="Water Saver" earned={true} emoji="💧" />
                <Badge title="Carbon Net Zero" earned={false} emoji="🌍" />
                <Badge title="Green Hero" earned={false} emoji="🦸" />
            </ScrollView>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>12</Text>
                    <Text style={styles.statLabel}>Logs</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>Top 10%</Text>
                    <Text style={styles.statLabel}>Rank</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>750</Text>
                    <Text style={styles.statLabel}>Green Score</Text>
                </View>
            </View>

            <View style={styles.logoutContainer}>
                <CustomButton title="Logout" onPress={handleLogout} type="outline" />
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        marginBottom: theme.spacing.l,
        alignItems: 'center',
    },
    title: {
        ...theme.typography.h1,
        fontSize: 24,
    },
    subtitle: {
        ...theme.typography.body,
        fontSize: 18,
        color: theme.colors.textLight,
    },
    sectionTitle: {
        ...theme.typography.h2,
        fontSize: 18,
        marginBottom: theme.spacing.m,
    },
    badgesContainer: {
        flexDirection: 'row',
        marginBottom: theme.spacing.l,
    },
    badge: {
        backgroundColor: '#fff',
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.l,
        alignItems: 'center',
        marginRight: theme.spacing.m,
        width: 100,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    badgeLocked: {
        backgroundColor: '#f5f5f5',
        opacity: 0.6,
    },
    badgeEmoji: {
        fontSize: 32,
        marginBottom: theme.spacing.xs,
    },
    badgeText: {
        fontSize: 12,
        textAlign: 'center',
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.l,
    },
    statBox: {
        backgroundColor: theme.colors.white,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        width: '30%',
        alignItems: 'center',
        elevation: 1,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    statLabel: {
        fontSize: 12,
        color: theme.colors.textLight,
    },
    logoutContainer: {
        marginTop: 'auto',
    }
});

export default ProfileScreen;
