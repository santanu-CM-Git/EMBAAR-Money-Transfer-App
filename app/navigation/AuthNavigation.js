import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
// import {lightTheme} from '../theme/colors.theme';
import SigninScreen from '../screens/SigninScreen';
import SignupScreen from '../screens/SignupScreen';
import LoginScreen from '../screens/LoginScreen';
import SuccessScreen from '../screens/SignupScreen/SuccessScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import IntroScreen from '../screens/SplashScreen/IntroScreen';



function AuthNavigation() {
    const Stack = createNativeStackNavigator();
    return (
        <>
            <StatusBar backgroundColor='#880808' />
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="IntroScreen" component={IntroScreen} />
                <Stack.Screen name="SigninScreen" component={SigninScreen} />
                <Stack.Screen name="SignupScreen" component={SignupScreen} />
                <Stack.Screen name="SuccessScreen" component={SuccessScreen} />
                <Stack.Screen
                    name="LoginScreen"
                    component={LoginScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                    <Stack.Screen
                    name="ForgotPasswordScreen"
                    component={ForgotPasswordScreen}
                    options={{ animation: 'slide_from_right' }}
                />
            </Stack.Navigator>
        </>
    );
}

export default AuthNavigation;