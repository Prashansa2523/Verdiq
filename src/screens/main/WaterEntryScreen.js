
import React, { useState } from 'react';
import { Text, StyleSheet, ScrollView } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { calculateWaterRisk } from '../../services/carbonCalculator';
import { theme } from '../../styles/theme';

const WaterEntryScreen = ({ navigation }) => {
    const [location, setLocation] = useState('');
    const [dailyUsage, setDailyUsage] = useState('');
    const [householdSize, setHouseholdSize] = useState('');

    const handleCalculate = () => {
        const risk = calculateWaterRisk({
            location,
            dailyUsage,
            householdSize: householdSize || 1
        });
        alert(`Estimated Water Risk Score: ${risk}/100`);
        navigation.goBack();
    };

    return (
        <ScreenWrapper>
            <Text style={styles.title}>Water Risk Predictor</Text>
            <ScrollView>
                <InputField
                    label="Location (City)"
                    value={location}
                    onChangeText={setLocation}
                    placeholder="e.g. Bengaluru"
                />
                <InputField
                    label="Daily Water Usage (Liters)"
                    value={dailyUsage}
                    onChangeText={setDailyUsage}
                    keyboardType="numeric"
                    placeholder="e.g. 500"
                />
                <InputField
                    label="Household Size"
                    value={householdSize}
                    onChangeText={setHouseholdSize}
                    keyboardType="numeric"
                    placeholder="e.g. 4"
                />

                <CustomButton title="Calculate Risk" onPress={handleCalculate} />
                <CustomButton title="Cancel" type="outline" onPress={() => navigation.goBack()} />
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    title: {
        ...theme.typography.h1,
        fontSize: 24,
        marginBottom: theme.spacing.l,
        color: theme.colors.secondary,
    }
});

export default WaterEntryScreen;
