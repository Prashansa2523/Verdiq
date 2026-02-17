
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import ScoreCard from '../../components/ScoreCard';
import CustomButton from '../../components/CustomButton';
import { theme } from '../../styles/theme';

const DashboardScreen = ({ navigation }) => {
    // TODO: Fetch real data from Firestore
    const carbonScore = 120; // kg CO2
    const waterRisk = 45; // Moderate
    const greenScore = 750;

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.greeting}>Hello, Prashant! 👋</Text>
                <Text style={styles.subtitle}>Your Impact Overview</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <ScoreCard
                    title="Green Score"
                    score={greenScore}
                    type="success"
                />

                <ScoreCard
                    title="Carbon Footprint"
                    score={`${carbonScore} kg`}
                    type="warning"
                />

                <ScoreCard
                    title="Water Risk"
                    score={`${waterRisk}/100`}
                    type="danger"
                />

                <View style={styles.actions}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>

                    <View style={styles.row}>
                        <View style={styles.halfBtn}>
                            <CustomButton
                                title="Log Carbon"
                                onPress={() => navigation.navigate('CarbonEntry')}
                            />
                        </View>
                        <View style={styles.halfBtn}>
                            <CustomButton
                                title="Check Risk"
                                onPress={() => navigation.navigate('WaterEntry')}
                                type="outline"
                            />
                        </View>
                    </View>

                    <CustomButton
                        title="Sustainability Roadmap"
                        onPress={() => navigation.navigate('Roadmap')}
                        type="outline"
                    />

                    <CustomButton
                        title="Generate ESG Report"
                        onPress={() => navigation.navigate('Report')}
                        type="outline"
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        marginBottom: theme.spacing.l,
        marginTop: theme.spacing.m,
    },
    greeting: {
        ...theme.typography.h1,
        color: theme.colors.primary,
    },
    subtitle: {
        ...theme.typography.body,
        color: theme.colors.textLight,
    },
    actions: {
        marginTop: theme.spacing.m,
    },
    sectionTitle: {
        ...theme.typography.h2,
        fontSize: 18,
        marginBottom: theme.spacing.s,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfBtn: {
        width: '48%',
    }
});

export default DashboardScreen;
