import React, { useEffect, useRef, useState } from 'react';
// import { useAppNavigation } from '../hooks/navigation.hook';
import { StatusBar } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeTabNavigation from './HomeTabNavigation';
import PaymentScreen from '../screens/PaymentScreen';
import CreateContactScreen from '../screens/ContactScreen/CreateContactScreen';
import PaymentSuccessScreen from '../screens/PaymentScreen/PaymentSuccessScreen';
import TransactionScreen from '../screens/TransactionScreen';
import TransactionDetailsScreen from '../screens/TransactionScreen/TransactionDetailsScreen';
import RequestMoneyScreen from '../screens/PaymentScreen/RequestMoneyScreen';
import MyCardScreen from '../screens/CardScreen';
import AddCardScreen from '../screens/CardScreen/AddCardScreen';
import DocumentSrceen from '../screens/DocumentSrceen';
import AboutUsScreen from '../screens/SettingScreen/AboutUsScreen';
import PrivacyPolicyScreen from '../screens/SettingScreen/PrivacyPolicyScreen';
import TermsConditionScreen from '../screens/SettingScreen/TermsConditionScreen';
import PersonalInfoScreen from '../screens/ProfileScreen/PersonalInfoScreen';
import UpdateAddressScreen from '../screens/ProfileScreen/UpdateAddressScreen';
import CheckoutScreen from '../screens/PaymentScreen/CheckoutScreen';
import ManageRequestScreen from '../screens/PaymentScreen/ManageRequestScreen';
import PortfolioScreen from '../screens/SettingScreen/PortfolioScreen';
import OtherServicesScreen from '../screens/SettingScreen/OtherServicesScreen';
import ExchangesRateScreen from '../screens/SettingScreen/ExchangesRateScreen';
import ContactListPage from '../screens/ContactScreen/ContactListPage';

const Stack = createNativeStackNavigator();

function UserNavigation() {

    return (
        <>
            <StatusBar backgroundColor='#880808' />
            <Stack.Navigator
                initialRouteName="HomeTabNavigation"
                screenOptions={{ headerShown: false }}>
                <Stack.Screen name="HomeTabNavigation" component={HomeTabNavigation} />
                <Stack.Screen
                    name="PaymentScreen"
                    component={PaymentScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="PaymentSuccessScreen"
                    component={PaymentSuccessScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="RequestMoneyScreen"
                    component={RequestMoneyScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="CreateContactScreen"
                    component={CreateContactScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="TransactionScreen"
                    component={TransactionScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="TransactionDetailsScreen"
                    component={TransactionDetailsScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="MyCardScreen"
                    component={MyCardScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="AddCardScreen"
                    component={AddCardScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="DocumentSrceen"
                    component={DocumentSrceen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="AboutUsScreen"
                    component={AboutUsScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="PrivacyPolicyScreen"
                    component={PrivacyPolicyScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="TermsConditionScreen"
                    component={TermsConditionScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="PortfolioScreen"
                    component={PortfolioScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                 <Stack.Screen
                    name="OtherServicesScreen"
                    component={OtherServicesScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                 <Stack.Screen
                    name="ExchangesRateScreen"
                    component={ExchangesRateScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="PersonalInfoScreen"
                    component={PersonalInfoScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="UpdateAddressScreen"
                    component={UpdateAddressScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="CheckoutScreen"
                    component={CheckoutScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="ManageRequestScreen"
                    component={ManageRequestScreen}
                    options={{ animation: 'slide_from_right' }}
                />
                <Stack.Screen
                    name="ContactListPage"
                    component={ContactListPage}
                    options={{ animation: 'slide_from_right' }}
                />
            </Stack.Navigator>
        </>
    );
}

export default UserNavigation;