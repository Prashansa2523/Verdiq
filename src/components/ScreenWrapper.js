
import React from 'react';
import { StyleSheet, SafeAreaView, View, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../styles/theme';

const ScreenWrapper = ({ children, style }) => {
    return (
        <LinearGradient
            colors={theme.gradients.card} // Using a light gradient for background
            style={styles.container}
        >
            <SafeAreaView style={[styles.safeArea, style]}>
                <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
                <View style={styles.content}>
                    {children}
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        paddingTop: StatusBar.currentHeight || 0,
    },
    content: {
        flex: 1,
        padding: theme.spacing.m,
    },
});

export default ScreenWrapper;
