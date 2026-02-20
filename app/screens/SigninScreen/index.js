import React, { useState, useRef, useEffect } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Image,
    Text,
    useColorScheme,
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { appImages } from '../../theme/images.theme';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { setUserAuthStatus } from '../../redux/slice/user.slice';


const SigninScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const onSigninHandler = () => {
        navigation.navigate('LoginScreen');
        //dispatch(setUserAuthStatus('AUTHORIZED'));
        //navigation.navigate('HomeTabNavigation', { screen: 'HomeScreen' });

    }

    const onRegisterHandler = () => {
        navigation.navigate('SignupScreen');
    }

    return (
        <View style={styles.container}>
            <View style={styles.contentGroup}>
                <Image
                    source={appImages.logo}
                    style={styles.logo}
                />
                <Text style={styles.title}>Welcome to EMBAAR</Text>

                <LinearGradient
                    colors={['#E3E3E3', '#B0B0B0', '#E3E3E3']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ marginVertical: 8 }}
                >
                    <View style={styles.bar}></View>
                </LinearGradient>
                <Text style={styles.subTitle}>Instantly send money to your contacts, anytime, anywhere</Text>
            </View>
            <View style={styles.buttonGroup}>
                <TouchableOpacity onPress={() => onSigninHandler()} style={styles.signBtn}>
                    <Text style={styles.signBtnText}>Sign In</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onRegisterHandler()} style={styles.registerBtn}>
                    <Text style={styles.registerBtnText}>Register</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingHorizontal: 30,
    },
    contentGroup: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 254,
        height: 215,
        flexShrink: 0,
        marginBottom: 70,
        resizeMode: 'contain'
    },
    title: {
        color: '#00000',
        fontFamily: 'PlusJakartaSans-Bold',
        fontSize: 20,
        lineHeight: 29,
    },
    bar: {
        width: 120,
        height: 1,
    },
    subTitle: {
        color: '#8B939D',
        fontFamily: 'PlusJakartaSans-Medium',
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 27,
    },
    buttonGroup: {
        width: '100%',
        paddingBottom: 50,
    },
    signBtn: {
        width: '100%',
        height: 48,
        backgroundColor: '#880808',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        marginBottom: 20,
    },
    signBtnText: {
        color: '#ffffff',
        fontSize: 15,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    registerBtn: {
        width: '100%',
        height: 48,
        backgroundColor: '#000000',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
    },
    registerBtnText: {
        color: '#ffffff',
        fontSize: 15,
        fontFamily: 'PlusJakartaSans-Bold',
    }

});

export default SigninScreen;