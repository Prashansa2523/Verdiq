
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { theme } from '../../styles/theme';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter both email and password');
            return;
        }
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error) {
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.welcomeText}>Welcome Back to</Text>
                <Text style={styles.brandText}>Verdiq</Text>
            </View>

            <View style={styles.form}>
                <InputField
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Enter your email"
                    keyboardType="email-address"
                />
                <InputField
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    secureTextEntry
                />

                <CustomButton
                    title="Login"
                    onPress={handleLogin}
                    loading={loading}
                />

                <CustomButton
                    title="Create Account"
                    type="outline"
                    onPress={() => navigation.navigate('Signup')}
                />
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
    },
    header: {
        marginBottom: theme.spacing.xl,
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 20,
        color: theme.colors.textLight,
    },
    brandText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    form: {
        width: '100%',
    },
});

export default LoginScreen;
