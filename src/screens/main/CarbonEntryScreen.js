
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { calculateCarbonFootprint } from '../../services/carbonCalculator';

const CarbonEntryScreen = ({ navigation }) => {
    const [distance, setDistance] = useState('');

    const handleCalculate = () => {
        const emission = calculateCarbonFootprint({ travelType: 'car', distance });
        alert(`Estimated Emission: ${emission.toFixed(2)} kg CO2`);
        navigation.goBack();
    };

    return (
        <ScreenWrapper>
            <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Log Carbon Activity</Text>
            <InputField
                label="Trip Distance (km)"
                value={distance}
                onChangeText={setDistance}
                keyboardType="numeric"
                placeholder="e.g. 15"
            />
            <CustomButton title="Calculate & Save" onPress={handleCalculate} />
            <CustomButton title="Cancel" type="outline" onPress={() => navigation.goBack()} />
        </ScreenWrapper>
    );
};

export default CarbonEntryScreen;
