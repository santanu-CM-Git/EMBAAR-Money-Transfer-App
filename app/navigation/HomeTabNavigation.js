import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ContactScreen from '../screens/ContactScreen';
import SettingScreen from '../screens/SettingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import HomeTabBar from '../components/HomeTabBar';

const HomeTabNavigation = () => {
    const Tab = createBottomTabNavigator();
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: 'transparent',
                    borderTopWidth: 0,
                    position: 'absolute',  
                    left: 50,
                    right: 50,
                    bottom: 20,
                    height: 100,
                },
            }}
            tabBar={props => <HomeTabBar {...props} />}
            >
            <Tab.Screen name="HomeScreen" component={HomeScreen} />
            <Tab.Screen name="ContactScreen" component={ContactScreen} />
            <Tab.Screen name="SettingScreen" component={SettingScreen} />
            <Tab.Screen name="ProfileScreen" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#2c3e50',
    },
});

export default HomeTabNavigation;
