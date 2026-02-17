
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '../styles/theme';
import { LinearGradient } from 'expo-linear-gradient';

const CustomButton = ({ title, onPress, loading, type = 'primary', disabled }) => {
    const isPrimary = type === 'primary';

    if (isPrimary) {
        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={disabled || loading}
                activeOpacity={0.8}
            >
                <LinearGradient
                    colors={theme.gradients.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.button, disabled && styles.disabled]}
                >
                    {loading ? (
                        <ActivityIndicator color={theme.colors.white} />
                    ) : (
                        <Text style={styles.textPrimary}>{title}</Text>
                    )}
                </LinearGradient>
            </TouchableOpacity>
        )
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.button,
                styles.buttonOutline,
                disabled && styles.disabled,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={theme.colors.primary} />
            ) : (
                <Text style={styles.textOutline}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: theme.borderRadius.m,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: theme.spacing.s,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    buttonOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
    disabled: {
        opacity: 0.6,
    },
    textPrimary: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    textOutline: {
        color: theme.colors.primary,
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default CustomButton;
