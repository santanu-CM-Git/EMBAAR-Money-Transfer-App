import React, { useState, useRef, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    useColorScheme,
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator
} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { checkUserCredentialsThunk } from '../../redux/thunks/user.thunk';
import GlobalLoading from '../../components/GlobalLoading';

const LoginScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const userLoginLoading = useSelector(state => state.userReducer.userLoginLoading);

    let errorObj = { number: '', password: '' };
    const [error, setError] = useState(errorObj);
    const [isPassword, setIsPassword] = useState(true);

    const [state, setState] = useState({
        number: '',//6290254046
        password: '',//qweK@123
        deviceToken: '',
    })

    useEffect(() => {
        messaging()
            .getToken()
            .then((token) => {
                setState({ ...state, deviceToken: token })
            });
    }, []);

    const onLoginHandler = () => {
        let hasError = false;
        let errorObj = { ...errorObj };

        if (state.number === '') {
            errorObj.number = 'Phone number is required';
            hasError = true;
        }

        if (state.password === '') {
            errorObj.password = 'Password is required';
            hasError = true;
        }

        if (hasError) {
            setError(errorObj);
            return;
        } else {
            setError(errorObj);
        }

        dispatch(checkUserCredentialsThunk({
            phone_number: state.number,
            password: state.password,
            firebase_token: state.deviceToken,
        })).unwrap();

    }

    const handelPasswordIcon = () => {
        setIsPassword(!isPassword);
    }

    const onForgotPasswordHandler = () => {
        navigation.navigate("ForgotPasswordScreen");
    }

    return (
        <View style={styles.container}>
            <View>
                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Welcome back</Text>
                    <Text style={styles.subtitle}>Let's get you in EMBAAR</Text>
                </View>
                <View style={styles.inputView}>
                    <Text style={styles.lableText}>Phone Number <Text style={styles.textRed}>*</Text></Text>
                    <TextInput
                        style={styles.inputText}
                        placeholder="Phone Number"
                        placeholderTextColor="#8B939D"
                        keyboardType="phone-pad"
                        onChangeText={text => setState({ ...state, number: text })}
                        value={state.number} />
                    <Text style={styles.errorText}>{error.number}</Text>
                </View>
                <View style={styles.inputView}>
                    <Text style={styles.lableText}>Password <Text style={styles.textRed}>*</Text></Text>
                    <View>
                        <TextInput
                            style={styles.inputText}
                            placeholder="********"
                            secureTextEntry={isPassword}
                            placeholderTextColor="#8B939D"
                            onChangeText={text => setState({ ...state, password: text })}
                            value={state.password} />
                        <TouchableOpacity onPress={() => handelPasswordIcon()} style={styles.iconBtn}>
                            <Ionicons name={isPassword ? "eye-off-outline" : "eye-outline"} size={20} color={'#000000'} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.errorText}>{error.password}</Text>

                </View>
                <TouchableOpacity onPress={() => onForgotPasswordHandler()}>
                    <Text style={styles.forgotText}>Forgot password?</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.loginBtnView}>
                <TouchableOpacity
                    onPress={() => onLoginHandler()}
                    style={styles.loginBtn}>
                    <Text style={styles.loginBtnText}>Login</Text>
                </TouchableOpacity>
            </View>
            <GlobalLoading isLoading={userLoginLoading == 'PENDING' ? true : false} />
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
        width: "100%",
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
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-end',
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
    errorText: {
        color: '#E1293B',
        fontSize: 12,
    },
    iconBtn: {
        width: 44,
        height: 48,
        position: 'absolute',
        top: 0,
        right: 6,
        alignItems: 'center',
        justifyContent: 'center',
    }
});
export default LoginScreen;