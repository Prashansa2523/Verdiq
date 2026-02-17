
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';
import { getGeminiResponse } from '../../services/aiService';
import { theme } from '../../styles/theme';

const ChatbotScreen = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { role: 'model', text: 'Hello! I am Verdiq Assistant. How can I help you live sustainably today?' }
    ]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        const currentInput = input;
        setInput('');
        setLoading(true);

        // Mock Context - in a real app, you would fetch this from Firestore or a Context Provider
        const userContext = {
            name: 'Prashant',
            greenScore: 750,
            carbonScore: 120,
            waterRisk: 'Moderate'
        };

        try {
            // Pass userContext to the AI service
            // We use messages.slice(1) to avoid passing the initial hardcoded greeting if the API expects strict history
            const aiText = await getGeminiResponse(currentInput, messages.slice(1), userContext);
            const aiMsg = { role: 'model', text: aiText };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error. Please check your network or API key.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.title}>Verdiq Assistant</Text>
            </View>

            <ScrollView
                style={styles.chatContainer}
                contentContainerStyle={styles.chatContent}
                showsVerticalScrollIndicator={false}
            >
                {messages.map((msg, index) => (
                    <View key={index} style={[
                        styles.messageBubble,
                        msg.role === 'user' ? styles.userBubble : styles.modelBubble
                    ]}>
                        <Text style={[
                            styles.messageText,
                            msg.role === 'user' ? styles.userText : styles.modelText
                        ]}>{msg.text}</Text>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.inputArea}>
                <View style={{ flex: 1, marginRight: 10 }}>
                    <InputField
                        value={input}
                        onChangeText={setInput}
                        placeholder="Ask about sustainability..."
                    />
                </View>
                <View style={{ width: 80 }}>
                    <CustomButton title="Send" onPress={sendMessage} loading={loading} />
                </View>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        marginBottom: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        paddingBottom: theme.spacing.s,
    },
    title: {
        ...theme.typography.h2,
        color: theme.colors.primary,
    },
    chatContainer: {
        flex: 1,
        marginBottom: theme.spacing.m,
    },
    chatContent: {
        paddingBottom: theme.spacing.m,
    },
    messageBubble: {
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.l,
        maxWidth: '80%',
        marginBottom: theme.spacing.s,
    },
    userBubble: {
        backgroundColor: theme.colors.primary,
        alignSelf: 'flex-end',
        borderBottomRightRadius: 0,
    },
    modelBubble: {
        backgroundColor: theme.colors.white,
        alignSelf: 'flex-start',
        borderBottomLeftRadius: 0,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    messageText: {
        fontSize: 16,
    },
    userText: {
        color: theme.colors.white,
    },
    modelText: {
        color: theme.colors.text,
    },
    inputArea: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

export default ChatbotScreen;
