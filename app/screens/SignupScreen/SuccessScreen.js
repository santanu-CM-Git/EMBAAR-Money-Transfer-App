import React, { useState, useRef, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { appImages } from '../../theme/images.theme';
import { useDispatch, useSelector } from 'react-redux';

const SuccessScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const onStartHandler = () => {
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <View style={styles.registrationView}>
                <Image
                    source={appImages.signupSuccess}
                    style={styles.successImg}
                />
                <Text style={styles.title}>Registration Successful!</Text>
                <Text style={styles.subtitle}>It may take upto 48 hours to verify documents. We appreciate your patience</Text>
            </View>

            <View>
                <TouchableOpacity
                    onPress={() => onStartHandler()}
                    style={styles.loginBtn}>
                    <Text style={styles.loginBtnText}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        paddingHorizontal: 16,
        paddingTop: 24,
    },
    registrationView: {
        flex: 1,
        paddingTop: 100,
    },
    title: {
        fontSize: 18,
        textAlign: 'center',
        color: '#000000',
        fontFamily: 'PlusJakartaSans-Bold',
        paddingTop: 50,
    },
    subtitle: {
        paddingTop: 8,
        fontSize: 13,
        textAlign: 'center',
        color: '#8B939D',
        fontFamily: 'PlusJakartaSans-Regular',
        lineHeight: 22,
    },
    loginBtn: {
        width: '100%',
        height: 48,
        backgroundColor: '#880808',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        marginBottom: 40,
    },
    loginBtnText: {
        color: '#ffffff',
        fontSize: 15,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    successImg: {
        width: '100%',
        height: 185,
        resizeMode: 'contain'
    }

});
export default SuccessScreen;