import React, { useState, useEffect } from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity,
    ActivityIndicator, Linking, Platform, RefreshControl, TextInput
} from 'react-native';
import * as Location from 'expo-location';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { HOSPITALS, Hospital } from '../data/hospitals';
import { haversineDistance } from '../utils/distance';

type HospitalWithDist = Hospital & { distanceKm: number };

export default function HospitalFinderScreen() {
    const route = useRoute<any>();
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const cancerType: string = route.params?.cancerType || 'Oncology';
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [locationError, setLocationError] = useState<string | null>(null);
    const [cityLabel, setCityLabel] = useState<string>('');
    const [sortedHospitals, setSortedHospitals] = useState<HospitalWithDist[]>([]);
    const [showManualPicker, setShowManualPicker] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchLocation = async () => {
        setLocationError(null);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setLocationError('Location permission denied. Showing all hospitals.');
                // Still show list sorted by name
                const fallback = HOSPITALS.map(h => ({ ...h, distanceKm: 9999 }));
                setSortedHospitals(fallback);
                setLoading(false);
                setRefreshing(false);
                return;
            }

            const { coords } = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });

            // Reverse geocode to get city name
            const [place] = await Location.reverseGeocodeAsync({
                latitude: coords.latitude,
                longitude: coords.longitude,
            });
            if (place) {
                setCityLabel([place.city, place.region].filter(Boolean).join(', '));
            }

            // Compute distances from user's REAL GPS position
            const withDist: HospitalWithDist[] = HOSPITALS.map(h => ({
                ...h,
                distanceKm: haversineDistance(coords.latitude, coords.longitude, h.latitude, h.longitude),
            })).sort((a, b) => a.distanceKm - b.distanceKm);

            setSortedHospitals(withDist);
        } catch (e: any) {
            setLocationError('Could not get location. Showing all hospitals.');
            const fallback = HOSPITALS.map(h => ({ ...h, distanceKm: 9999 }));
            setSortedHospitals(fallback);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => { fetchLocation(); }, []);

    const onRefresh = () => { setRefreshing(true); fetchLocation(); };

    const handleManualLocationApply = async () => {
        if (!searchQuery.trim()) return;
        setLoading(true);
        setShowManualPicker(false);
        try {
            const results = await Location.geocodeAsync(searchQuery);
            if (results && results.length > 0) {
                const { latitude, longitude } = results[0];
                const withDist: HospitalWithDist[] = HOSPITALS.map(h => ({
                    ...h,
                    distanceKm: haversineDistance(latitude, longitude, h.latitude, h.longitude),
                })).sort((a, b) => a.distanceKm - b.distanceKm);
                setSortedHospitals(withDist);
                setCityLabel(searchQuery);
                setLocationError(null);
            } else {
                setLocationError(`Could not find location for "${searchQuery}".`);
            }
        } catch (error) {
            setLocationError('Failed to geocode location manually.');
        } finally {
            setLoading(false);
        }
    };

    const handleCall = (phone: string) => Linking.openURL(`tel:${phone}`);
    const handleDirections = (lat: number, lon: number, name: string) => {
        const label = encodeURIComponent(name);
        const url = Platform.OS === 'ios'
            ? `maps://?ll=${lat},${lon}&q=${label}`
            : `geo:${lat},${lon}?q=${label}`;
        Linking.openURL(url);
    };

    const renderHospital = ({ item, index }: { item: HospitalWithDist; index: number }) => {
        const isNear = item.distanceKm < 50;
        return (
            <View style={[styles.card, index === 0 && styles.cardFirst]}>
                {index === 0 && (
                    <View style={styles.nearestBadge}>
                        <Text style={styles.nearestBadgeText}>📍 Nearest</Text>
                    </View>
                )}
                <View style={styles.cardHeader}>
                    <View style={styles.iconCircle}>
                        <Text style={styles.iconEmoji}>🏥</Text>
                    </View>
                    <View style={styles.cardTitleBlock}>
                        <Text style={styles.hospitalName}>{item.name}</Text>
                        <Text style={styles.hospitalAddress}>📍 {item.address}</Text>
                    </View>
                    <View style={[styles.ratingPill, { backgroundColor: item.rating >= 4.7 ? '#d1fae5' : '#fef3c7' }]}>
                        <Text style={[styles.ratingText, { color: item.rating >= 4.7 ? '#065f46' : '#92400e' }]}>
                            ⭐ {item.rating}
                        </Text>
                    </View>
                </View>

                <View style={styles.distRow}>
                    <View style={[styles.distBadge, { backgroundColor: isNear ? '#ede9fe' : '#f1f5f9' }]}>
                        <Text style={[styles.distText, { color: isNear ? '#6d28d9' : '#475569' }]}>
                            {item.distanceKm < 9000 ? `🗺️  ${item.distanceKm.toFixed(1)} km away` : '📍 Distance unavailable'}
                        </Text>
                    </View>
                </View>

                <View style={styles.specialtyWrap}>
                    {item.specialties.map((s, i) => (
                        <View key={i} style={styles.specialtyChip}>
                            <Text style={styles.specialtyText}>{s}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.actionRow}>
                    <TouchableOpacity
                        style={styles.callBtn}
                        onPress={() => handleCall(item.phone)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.callBtnText}>📞  Call Now</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.dirBtn}
                        onPress={() => handleDirections(item.latitude, item.longitude, item.name)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.dirBtnText}>🗺️  Directions</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.bookBtn}
                    onPress={() => navigation.navigate('Appointment', { hospitalId: item.id, hospitalName: item.name })}
                    activeOpacity={0.8}
                >
                    <Text style={styles.bookBtnText}>🗓️  Book Appointment</Text>
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            {/* Gradient header strip */}
            <View style={styles.headerStrip}>
                <TouchableOpacity style={styles.manualBtn} onPress={() => setShowManualPicker(!showManualPicker)}>
                    <Text style={styles.manualBtnText}>{showManualPicker ? 'Hide' : 'Select Location Manually'}</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🏥 Cancer Care Hospitals</Text>
                {cityLabel ? (
                    <Text style={styles.headerSub}>📍 Near {cityLabel}</Text>
                ) : (
                    <Text style={styles.headerSub}>Detecting your location…</Text>
                )}
                {cancerType !== 'Oncology' && (
                    <View style={styles.cancerBadge}>
                        <Text style={styles.cancerBadgeText}>🎯 {cancerType} Specialists</Text>
                    </View>
                )}
            </View>

            {showManualPicker && (
                <View style={styles.pickerContainer}>
                    <Text style={styles.searchPrompt}>Enter city, state, or zip code:</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="e.g., Chennai, Tamil Nadu"
                        placeholderTextColor="#94a3b8"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleManualLocationApply}
                        returnKeyType="search"
                    />
                    <TouchableOpacity style={styles.applyBtn} onPress={handleManualLocationApply}>
                        <Text style={styles.applyBtnText}>Search</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.applyBtn, { backgroundColor: '#4f46e5', marginTop: 12 }]}
                        onPress={() => { setShowManualPicker(false); setLoading(true); fetchLocation(); }}
                    >
                        <Text style={styles.applyBtnText}>📌 Use Current Location</Text>
                    </TouchableOpacity>
                </View>
            )}
            {locationError && (
                <View style={styles.errorBanner}>
                    <Text style={styles.errorText}>⚠️ {locationError}</Text>
                </View>
            )}

            {loading ? (
                <View style={styles.loadingWrap}>
                    <ActivityIndicator size="large" color="#6d28d9" />
                    <Text style={styles.loadingText}>Finding hospitals near you…</Text>
                </View>
            ) : (
                <FlatList
                    data={sortedHospitals}
                    keyExtractor={item => item.id}
                    renderItem={renderHospital}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#6d28d9" />
                    }
                />
            )}

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    🔒 Your location is used only to sort nearby hospitals and is never stored.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f3ff' },

    headerStrip: {
        backgroundColor: '#4f46e5',
        paddingTop: 20,
        paddingBottom: 24,
        paddingHorizontal: 20,
        alignItems: 'center',
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },
    headerTitle: { fontSize: 22, fontWeight: '800', color: '#fff', letterSpacing: 0.3 },
    headerSub: { fontSize: 14, color: '#c7d2fe', marginTop: 4 },
    cancerBadge: {
        marginTop: 10, backgroundColor: '#818cf8', borderRadius: 20,
        paddingHorizontal: 16, paddingVertical: 5,
    },
    cancerBadgeText: { color: '#fff', fontSize: 13, fontWeight: '600' },

    errorBanner: {
        backgroundColor: '#fef3c7', padding: 12, marginHorizontal: 16, marginTop: 12,
        borderRadius: 10, borderWidth: 1, borderColor: '#fde68a',
    },
    errorText: { fontSize: 13, color: '#92400e', textAlign: 'center' },

    loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingText: { marginTop: 14, fontSize: 15, color: '#6d28d9' },

    listContent: { padding: 16, gap: 14 },

    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 18,
        shadowColor: '#6d28d9',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
    },
    cardFirst: {
        borderWidth: 1.5,
        borderColor: '#818cf8',
    },
    nearestBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#ede9fe',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 3,
        marginBottom: 10,
    },
    nearestBadgeText: { fontSize: 12, color: '#6d28d9', fontWeight: '700' },

    cardHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 10 },
    iconCircle: {
        width: 46, height: 46, borderRadius: 14,
        backgroundColor: '#eef2ff', justifyContent: 'center', alignItems: 'center',
    },
    iconEmoji: { fontSize: 22 },
    cardTitleBlock: { flex: 1 },
    hospitalName: { fontSize: 16, fontWeight: '700', color: '#1e293b', lineHeight: 20 },
    hospitalAddress: { fontSize: 12, color: '#64748b', marginTop: 3, lineHeight: 16 },

    ratingPill: {
        borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4,
        alignSelf: 'flex-start',
    },
    ratingText: { fontSize: 13, fontWeight: '700' },

    distRow: { marginBottom: 12 },
    distBadge: {
        alignSelf: 'flex-start', borderRadius: 12,
        paddingHorizontal: 12, paddingVertical: 5,
    },
    distText: { fontSize: 13, fontWeight: '600' },

    specialtyWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
    specialtyChip: {
        backgroundColor: '#f0fdf4', borderRadius: 20,
        paddingHorizontal: 11, paddingVertical: 4,
        borderWidth: 1, borderColor: '#bbf7d0',
    },
    specialtyText: { fontSize: 11, color: '#166534', fontWeight: '600' },

    actionRow: { flexDirection: 'row', gap: 10 },
    manualBtn: { backgroundColor: '#6d28d9', borderRadius: 8, paddingVertical: 6, paddingHorizontal: 12, marginTop: 8 },
    manualBtnText: { color: '#fff', fontSize: 13 },
    pickerContainer: { backgroundColor: '#fff', padding: 16, marginHorizontal: 16, marginVertical: 12, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    searchPrompt: { fontSize: 13, color: '#475569', marginBottom: 8, fontWeight: '500' },
    searchInput: { backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: '#1e293b', marginBottom: 12 },
    applyBtn: { backgroundColor: '#34d399', borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
    applyBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
    callBtn: {
        flex: 1, backgroundColor: '#4f46e5', borderRadius: 12,
        paddingVertical: 12, alignItems: 'center',
    },
    callBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
    dirBtn: {
        flex: 1, backgroundColor: '#ede9fe', borderRadius: 12,
        paddingVertical: 12, alignItems: 'center',
    },
    dirBtnText: { color: '#6d28d9', fontSize: 14, fontWeight: '700' },
    bookBtn: {
        backgroundColor: '#10b981', borderRadius: 12,
        paddingVertical: 12, alignItems: 'center', marginTop: 10,
    },
    bookBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },

    footer: {
        padding: 14, backgroundColor: '#eef2ff',
        borderTopWidth: 1, borderTopColor: '#c7d2fe',
    },
    footerText: { fontSize: 12, color: '#4338ca', textAlign: 'center', lineHeight: 17 },
});
