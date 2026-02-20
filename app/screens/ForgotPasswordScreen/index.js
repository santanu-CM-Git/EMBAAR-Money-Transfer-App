import React, { useState, useRef, useEffect } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    useColorScheme,
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { forgotPasswordThunk } from '../../redux/thunks/user.thunk';
import GlobalLoading from '../../components/GlobalLoading';
import { errorMessage, successMessage } from '../../services/toast.service';

const ForgotPasswordScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const [loading, setLoading] = useState('');
    const [email, setEmail] = useState('');
    const [isVerify, setIsVerify] = useState(true);

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const onForgotPasswordHandler = async () => {
        try {
            setLoading(true);
            const response = await dispatch(forgotPasswordThunk({ email })).unwrap();
            if (response.status == 200) {
                successMessage('Success', 'A password reset link has been sent to your email.');
                navigation.goBack();
            }
        } catch (error) {
            console.error('Failed to send password reset email:', error);
            errorMessage('Error', error?.message || 'Failed to send password reset link. Please try again later.');
        } finally {
            setLoading(false); // Hide loader
        }
    };

    const onEmailHandler = (text) => {
        setEmail(text);
        if (validateEmail(text)) {
            setIsVerify(false);
        } else {
            setIsVerify(true);
        }

    }

    return (
        <View style={styles.container}>

            <View style={styles.headerContainer}>
                <Text style={styles.title}>Forgot Password</Text>
                <Text style={styles.subtitle}>Let's get you in EMBAAR</Text>
            </View>
            <View style={styles.contentView}>
                <View style={styles.inputView}>
                    {/* <Text style={styles.lableText}>Email</Text> */}
                    <TextInput
                        style={styles.inputText}
                        placeholder="example@gmail.com"
                        placeholderTextColor="#8B939D"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        onChangeText={text => onEmailHandler(text)}
                        value={email} />
                </View>
                <View style={styles.loginBtnView}>
                    <TouchableOpacity
                        disabled={isVerify}
                        onPress={() => onForgotPasswordHandler()}
                        style={[styles.loginBtn, { backgroundColor: isVerify ? '#8B939D' : '#880808' }]}>
                        <Text style={styles.loginBtnText}>Submit</Text>
                    </TouchableOpacity>
                </View>
                <GlobalLoading isLoading={loading} />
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
    headerContainer: {
        marginBottom: 40,
    },
    title: {
        color: '#000000',
        fontSize: 24,
        lineHeight: 35,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    subtitle: {
        color: '#8B939D',
        fontSize: 13,
        lineHeight: 22,
        fontFamily: 'PlusJakartaSans-Regular',
    },
    inputView: {
        marginBottom: 16,
    },
    lableText: {
        color: '#000000',
        fontSize: 14,
        paddingBottom: 10,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    inputText: {
        height: 48,
        color: "#8B939D",
        backgroundColor: "#fff",
        borderRadius: 8,
        paddingHorizontal: 16,
        borderColor: '#DAE0EA',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    textRed: {
        color: '#E1293B',
    },
    forgotText: {
        textAlign: 'center',
        color: '#7F8896',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    loginBtnView: {
        flexDirection: 'column',
        justifyContent: 'flex-end',
    },
    loginBtn: {
        width: '100%',
        height: 48,
        // backgroundColor: '#880808',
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
    errorText: {
        color: '#E1293B',
        fontSize: 12,
    },
    contentView: {
        // paddingHorizontal: 16,
        marginTop: 24,
    }
});
export default ForgotPasswordScreen;