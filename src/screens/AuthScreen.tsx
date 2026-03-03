import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type AuthNav = NativeStackNavigationProp<RootStackParamList, 'Auth'>;

export default function AuthScreen() {
    const navigation = useNavigation<AuthNav>();
    const [tab, setTab] = useState<'signin' | 'signup'>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignIn = () => {
        if (!email || !password) { Alert.alert('Error', 'Please fill in all fields'); return; }
        // For now, skip directly to Home
        navigation.replace('Home');
    };

    const handleSignUp = () => {
        if (!email || !password || !firstName) { Alert.alert('Error', 'Please fill in all fields'); return; }
        Alert.alert('Success', 'Account created! Please sign in.', [{ text: 'OK', onPress: () => setTab('signin') }]);
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <Text style={styles.heartIcon}>❤️</Text>
                    <Text style={styles.headerTitle}>AI Cancer Prediction</Text>
                    <Text style={styles.headerSub}>Access your personalized cancer risk assessment</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.tabRow}>
                        <TouchableOpacity style={[styles.tab, tab === 'signin' && styles.tabActive]} onPress={() => setTab('signin')}>
                            <Text style={[styles.tabText, tab === 'signin' && styles.tabTextActive]}>Sign In</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.tab, tab === 'signup' && styles.tabActive]} onPress={() => setTab('signup')}>
                            <Text style={[styles.tabText, tab === 'signup' && styles.tabTextActive]}>Sign Up</Text>
                        </TouchableOpacity>
                    </View>

                    {tab === 'signin' ? (
                        <View style={styles.form}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput style={styles.input} placeholder="Enter your email" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
                            <Text style={styles.label}>Password</Text>
                            <TextInput style={styles.input} placeholder="Enter your password" secureTextEntry value={password} onChangeText={setPassword} />
                            <TouchableOpacity style={styles.primaryBtn} onPress={handleSignIn}>
                                <Text style={styles.primaryBtnText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.form}>
                            <View style={styles.row}>
                                <View style={styles.halfCol}>
                                    <Text style={styles.label}>First Name</Text>
                                    <TextInput style={styles.input} placeholder="First name" value={firstName} onChangeText={setFirstName} />
                                </View>
                                <View style={styles.halfCol}>
                                    <Text style={styles.label}>Last Name</Text>
                                    <TextInput style={styles.input} placeholder="Last name" value={lastName} onChangeText={setLastName} />
                                </View>
                            </View>
                            <Text style={styles.label}>Email</Text>
                            <TextInput style={styles.input} placeholder="Enter your email" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
                            <Text style={styles.label}>Password</Text>
                            <TextInput style={styles.input} placeholder="Create a password" secureTextEntry value={password} onChangeText={setPassword} />
                            <TouchableOpacity style={styles.primaryBtn} onPress={handleSignUp}>
                                <Text style={styles.primaryBtnText}>{loading ? 'Creating...' : 'Create Account'}</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#eef2ff' },
    scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    header: { alignItems: 'center', marginBottom: 32 },
    heartIcon: { fontSize: 36, marginBottom: 8 },
    headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#1e293b' },
    headerSub: { fontSize: 14, color: '#64748b', marginTop: 4, textAlign: 'center' },
    card: { backgroundColor: '#fff', borderRadius: 20, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 4 },
    tabRow: { flexDirection: 'row', marginBottom: 20, backgroundColor: '#f1f5f9', borderRadius: 10, padding: 4 },
    tab: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
    tabActive: { backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
    tabText: { fontSize: 15, fontWeight: '500', color: '#94a3b8' },
    tabTextActive: { color: '#1e293b', fontWeight: '600' },
    form: { gap: 12 },
    label: { fontSize: 14, fontWeight: '500', color: '#475569', marginBottom: 4 },
    input: { backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 10, padding: 14, fontSize: 15, color: '#0f172a' },
    primaryBtn: { backgroundColor: '#4f46e5', borderRadius: 10, padding: 16, alignItems: 'center', marginTop: 8 },
    primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    row: { flexDirection: 'row', gap: 12 },
    halfCol: { flex: 1 },
});
