
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { theme } from '../../styles/theme';

const SignupScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        if (!name || !email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: name });

            // Initialize User Data in Firestore
            await setDoc(doc(db, "users", user.uid), {
                userId: user.uid,
                name: name,
                email: email,
                createdAt: new Date(),
                carbonScore: 0,
                waterScore: 0,
                greenScore: 0
            });

        } catch (error) {
            Alert.alert('Signup Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.welcomeText}>Join the movement</Text>
                <Text style={styles.brandText}>Verdiq</Text>
            </View>

            <View style={styles.form}>
                <InputField
                    label="Full Name"
                    value={name}
                    onChangeText={setName}
                    placeholder="Enter your name"
                />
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
                    placeholder="Create a password"
                    secureTextEntry
                />

                <CustomButton
                    title="Sign Up"
                    onPress={handleSignup}
                    loading={loading}
                />

                <CustomButton
                    title="Back to Login"
                    type="outline"
                    onPress={() => navigation.goBack()}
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

export default SignupScreen;
