
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import ScreenWrapper from '../../components/ScreenWrapper';
import CustomButton from '../../components/CustomButton';
import { theme } from '../../styles/theme';

const ReportScreen = () => {
    const [loading, setLoading] = useState(false);

    const generatePdf = async () => {
        setLoading(true);
        const htmlContent = `
      <html>
        <head>
          <style>
            body { font-family: 'Helvetica'; padding: 20px; color: #333; }
            h1 { color: #00C853; }
            .header { text-align: center; margin-bottom: 40px; }
            .score-box { border: 1px solid #ddd; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
            .label { font-size: 14px; color: #666; }
            .value { font-size: 24px; font-weight: bold; color: #000; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Verdiq Impact Report</h1>
            <p>Generated on ${new Date().toLocaleDateString()}</p>
          </div>
          
          <div class="score-box">
            <div class="label">Green Score</div>
            <div class="value">750</div>
          </div>
          
          <div class="score-box">
            <div class="label">Est. Monthly CO2 Emissions</div>
            <div class="value">120 kg</div>
          </div>
          
          <div class="score-box">
            <div class="label">Water Risk Area</div>
            <div class="value">Moderate</div>
          </div>

          <h3>Recommendations</h3>
          <ul>
            <li>Switch to public transport to save ~40kg CO2/month.</li>
            <li>Install low-flow aerators to reduce water usage.</li>
          </ul>
        </body>
      </html>
    `;

        try {
            const { uri } = await Print.printToFileAsync({ html: htmlContent });
            await Sharing.shareAsync(uri);
        } catch (error) {
            Alert.alert('Error', 'Could not generate report');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.title}>ESG Impact Report</Text>
                <Text style={styles.subtitle}>Generate a professional sustainability profile.</Text>
            </View>

            <CustomButton
                title="Generate PDF Report"
                onPress={generatePdf}
                loading={loading}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        marginBottom: theme.spacing.xl,
    },
    title: {
        ...theme.typography.h1,
        color: theme.colors.text,
    },
    subtitle: {
        ...theme.typography.body,
        marginTop: theme.spacing.s,
        color: theme.colors.textLight,
    },
});

export default ReportScreen;
