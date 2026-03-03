import React, { useState } from 'react';
import {
    View, Text, StyleSheet, TextInput, TouchableOpacity,
    ScrollView, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type ApptNav = NativeStackNavigationProp<RootStackParamList, 'Appointment'>;

export default function AppointmentScreen() {
    const navigation = useNavigation<ApptNav>();
    const route = useRoute<any>();
    const hospitalName = route.params?.hospitalName || 'Selected Hospital';

    const [patientName, setPatientName] = useState('');
    const [phone, setPhone] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [loading, setLoading] = useState(false);

    const handleBooking = () => {
        if (!patientName || !phone || !date || !time) {
            Alert.alert('Incomplete', 'Please fill in all appointment details.');
            return;
        }
        setLoading(true);
        // Simulate network request
        setTimeout(() => {
            setLoading(false);
            Alert.alert(
                'Appointment Confirmed! 🎉',
                `Your appointment at ${hospitalName} is scheduled for ${date} at ${time}. Our team will contact you shortly.`,
                [{ text: 'Great!', onPress: () => navigation.goBack() }]
            );
        }, 1200);
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.headerBlock}>
                    <Text style={styles.iconEmoji}>🗓️</Text>
                    <Text style={styles.title}>Book Appointment</Text>
                    <Text style={styles.subtitle}>{hospitalName}</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Patient Full Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="John Doe"
                            placeholderTextColor="#94a3b8"
                            value={patientName}
                            onChangeText={setPatientName}
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Contact Number</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="+91 98765 43210"
                            placeholderTextColor="#94a3b8"
                            keyboardType="phone-pad"
                            value={phone}
                            onChangeText={setPhone}
                        />
                    </View>

                    <View style={styles.row}>
                        <View style={[styles.formGroup, { flex: 1 }]}>
                            <Text style={styles.label}>Preferred Date</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="DD/MM/YYYY"
                                placeholderTextColor="#94a3b8"
                                value={date}
                                onChangeText={setDate}
                            />
                        </View>
                        <View style={[styles.formGroup, { flex: 1 }]}>
                            <Text style={styles.label}>Preferred Time</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="e.g. 10:30 AM"
                                placeholderTextColor="#94a3b8"
                                value={time}
                                onChangeText={setTime}
                            />
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.disclaimerBlock}>
                        <Text style={styles.disclaimerText}>
                            Note: This is an unconfirmed request. The hospital will contact you to finalize the appointment based on doctor availability.
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={[styles.primaryBtn, loading && styles.btnDisabled]}
                        onPress={handleBooking}
                        disabled={loading}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.primaryBtnText}>
                            {loading ? 'Confirming...' : 'Confirm Appointment Request'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f3ff' },
    scroll: { padding: 20, paddingBottom: 40 },

    headerBlock: {
        alignItems: 'center',
        marginVertical: 24,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#1e293b',
        letterSpacing: -0.5,
        marginTop: 12,
    },
    subtitle: {
        fontSize: 15,
        color: '#4f46e5',
        marginTop: 6,
        fontWeight: '600',
        textAlign: 'center',
    },
    iconEmoji: { fontSize: 42 },

    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 4,
    },

    formGroup: { marginBottom: 18 },
    row: { flexDirection: 'row', gap: 14 },

    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#475569',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#f8fafc',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#1e293b',
    },

    divider: {
        height: 1,
        backgroundColor: '#f1f5f9',
        marginVertical: 16,
    },

    disclaimerBlock: {
        backgroundColor: '#fffbeb',
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#fde68a',
        marginBottom: 20,
    },
    disclaimerText: {
        fontSize: 13,
        color: '#92400e',
        lineHeight: 18,
    },

    primaryBtn: {
        backgroundColor: '#4f46e5',
        borderRadius: 14,
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: '#4f46e5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    btnDisabled: {
        backgroundColor: '#818cf8',
        shadowOpacity: 0,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
});
