import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import PredictionScreen from '../screens/PredictionScreen';
import ResultsScreen from '../screens/ResultsScreen';
import HospitalFinderScreen from '../screens/HospitalFinderScreen';
import AuthScreen from '../screens/AuthScreen';
import AppointmentScreen from '../screens/AppointmentScreen';
import { PredictionResult } from '../types/healthcare';

export type RootStackParamList = {
    Auth: undefined;
    Home: undefined;
    Prediction: undefined;
    Results: { predictionResult: PredictionResult };
    HospitalFinder: { cancerType?: string };
    Appointment: { hospitalId: string, hospitalName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Auth"
                screenOptions={{
                    headerStyle: { backgroundColor: '#ffffff' },
                    headerTintColor: '#0f172a',
                    headerTitleStyle: { fontWeight: '600' },
                    headerShadowVisible: false,
                    contentStyle: { backgroundColor: '#f0f4ff' },
                }}
            >
                <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Prediction" component={PredictionScreen} options={{ title: 'Health Assessment' }} />
                <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'AI Results' }} />
                <Stack.Screen name="HospitalFinder" component={HospitalFinderScreen} options={{ title: 'Find Hospitals' }} />
                <Stack.Screen name="Appointment" component={AppointmentScreen} options={{ title: 'Book Appointment' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
