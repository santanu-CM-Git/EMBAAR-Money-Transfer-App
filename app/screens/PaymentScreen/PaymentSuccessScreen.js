import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const PaymentSuccessScreen = () => {

    const navigation = useNavigation();

    useEffect(() => {
        const timeout = setTimeout(() => {
            navigation.replace('HomeTabNavigation');
        }, 3000);

        return () => clearTimeout(timeout);
    }, [navigation]);

    return (
        <View style={styles.container}>
            <FeatherIcon name="check-circle" size={40} color={'#ffffff'} />
            <Text style={styles.successText}>Payment Success</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#880808',
    },
    successText: {
        color: '#ffffff',
        fontSize: 18,
        fontFamily: 'PlusJakartaSans-Medium',
    }
});

export default PaymentSuccessScreen;
