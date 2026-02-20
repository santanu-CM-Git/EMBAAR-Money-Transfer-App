import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Linking } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { StripeProvider } from '@stripe/stripe-react-native';
import { useStripe } from '@stripe/stripe-react-native';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import HeaderBar from '../../components/HeaderBar';
import GlobalLoading from '../../components/GlobalLoading';
import { useDispatch, useSelector } from 'react-redux';
import { sendMoneyThunk, postTransactionStatusThunk } from '../../redux/thunks//payment.thunk';
import {
    errorMessage,
    successMessage
} from '../../services/toast.service';

const PaymentScreen = ({ route }) => {

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { data } = route.params ?? { data: null };
    const token = useSelector(state => state.userReducer.token);


    const { initPaymentSheet, presentPaymentSheet, handleURLCallback } = useStripe();
    // Stripe publishable key removed for demo version - should be loaded from environment/config
    const [publishableKey, setPublishableKey] = useState('YOUR_STRIPE_PUBLISHABLE_KEY');
    const [loading, setLoading] = useState(false);
    const [price, setPrice] = useState('');
    const [comment, setComment] = useState('');
    const [isVerify, setIsVerify] = useState(true);

    useEffect(() => {
        setIsVerify(price ? false : true);
    }, [price]);



    const getFirstLetters = (fullName) => {
        if (!fullName || typeof fullName !== 'string') {
            return '';
        }
        const nameParts = fullName.trim().split(' ');
        const firstLetter = nameParts[0]?.charAt(0).toUpperCase() || '';
        const lastLetter = nameParts.length > 1 ? nameParts[1].charAt(0).toUpperCase() : '';

        const initials = `${firstLetter}${lastLetter}`.trim();
        return initials;
    };

    const handleChangeText = (text) => {
        let formattedText = text.replace(/[^0-9.]/g, '');
        setPrice(formattedText);
    };

    const handleBlur = () => {
        if (price && !price.includes('.')) {
            setPrice(price + '.00');
        }
    };

    const onTransactionHandler = async (data, status_code) => {
        try {
            if (!data) {
                throw new Error("Details object is null or undefined");
            }
            const response = await dispatch(postTransactionStatusThunk({
                contact_id: data.contact_id,
                transaction_id: data.transaction_id,
                transaction_status: status_code,
                trans_contact_data_id: data.trans_contact_data_id,
                payment_intent_id: data.payment_intent_id,
            })).unwrap();
            if (response && response.status === 200 && status_code == "1") {
                navigation.replace("PaymentSuccessScreen");
            }
        } catch (error) {
            errorMessage('Error', error.message);
            throw error;
        }
    };


    const fetchPaymentSheetParams = async () => {
        try {
            const response = await dispatch(sendMoneyThunk({
                contact_id: data?.id,
                transfers_amount: parseFloat(price),
                add_message: comment,
            })).unwrap();
            if (response && response.status === 200 && response.success) {

                const { client_secret, ephemeral_key, customer, transaction_data, contact_id, trans_contact_data_id, payment_intent_id } = response;

                return { client_secret, ephemeral_key, payment_intent_id, customer, contact_id, transaction_id: transaction_data.id, trans_contact_data_id };

            } else {
                throw new Error('Invalid response data');
            }
        } catch (error) {
            //console.error('Error in fetchPaymentSheetParams:', error);
            errorMessage('Error', error.message);
            throw error;
        }
    };


    const initializePaymentSheet = async () => {
        setLoading(true);
        try {
            const params = await fetchPaymentSheetParams();
            if (!params) return false;
            const { error } = await initPaymentSheet({
                customerId: params.customer,
                customerEphemeralKeySecret: params.ephemeral_key,
                paymentIntentClientSecret: params.client_secret,
                customFlow: true,
                merchantDisplayName: 'EMBAAR',
                billingDetailsCollection: 'never',
                // returnURL: 'com.cashew.app://stripe-redirect'
            });

            if (error) {
                console.error('Error initializing Payment Sheet:', error);
                return false;
            }
            return params;
        } catch (err) {
            console.error('Initialization error:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const openPaymentSheet = async (data) => {
        try {
            setLoading(true);

            const { error } = await presentPaymentSheet();
            if (error) {
                //console.log('Payment Sheet error:', error);
                await onTransactionHandler(data, '2');
            } else {
                console.log('Payment successfully completed!');
                await onTransactionHandler(data, '1');
            }
        } catch (err) {
            //console.log('Error presenting Payment Sheet:', err);
        } finally {
            setLoading(false);
        }
    };

    const onSendMoneyHandler = async () => {
        const isInitialized = await initializePaymentSheet();
        //console.log('isInitialized...', isInitialized);
        if (isInitialized) {
            await openPaymentSheet(isInitialized);
        }
    }

    const onChangeHandler = () => {
        navigation.goBack();
    }

    const onBackHandler = () => {
        navigation.goBack();
    }

    return (
        <StripeProvider publishableKey={publishableKey}>

            <View style={styles.container}>
                <HeaderBar
                    title="Send Money"
                    onBackHandler={() => onBackHandler()}
                />
                <View style={styles.contentView}>
                    <View style={styles.contactCardView}>
                        <View style={styles.profileView}>
                            <Text style={styles.profileText}>{getFirstLetters(data?.full_name)}</Text>
                        </View>
                        <View style={styles.userContentView}>
                            <View style={styles.userNameView}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.userNameText}>{data?.full_name}</Text>
                                </View>
                                <TouchableOpacity
                                    onPress={() => onChangeHandler()}
                                    style={styles.changeBtn}>
                                    <Text style={styles.changeBtnText}>Change</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.userDetails}>
                                <Text style={styles.userDetailsText}>{data?.phone_number}</Text>
                                <View style={styles.dotView}></View>
                                <Text style={styles.userDetailsText}>{data?.email}</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.sentContainer}>
                        <Text style={styles.yousentText}>You Send</Text>
                        <View style={styles.paymentFieldView}>
                            <View style={{ width: 18, marginBottom: -8 }}>
                                <Text style={styles.dollerText}><FontIcon name="gbp" size={28} color={"#000000"} /></Text>
                            </View>
                            <View style={styles.inputView}>
                                <TextInput
                                    style={styles.inputText}
                                    placeholder=""
                                    keyboardType="phone-pad"
                                    placeholderTextColor="#8B939D"
                                    onChangeText={text => handleChangeText(text)}
                                    onBlur={handleBlur}
                                    value={price} />
                            </View>
                            <View>
                                <Text style={styles.usdText}>GBP</Text>
                            </View>

                        </View>
                    </View>
                    <View>
                        <TextInput
                            style={styles.commentInput}
                            placeholder="Add a message"
                            multiline={true}
                            textAlignVertical="top"
                            placeholderTextColor="#8B939D"
                            onChangeText={text => setComment(text)}
                            value={comment} />
                    </View>
                </View>
                <View style={styles.saveBtnView}>
                    <TouchableOpacity
                        disabled={isVerify}
                        style={[styles.saveBtn, { backgroundColor: isVerify ? '#8B939D' : '#880808' }]}
                        onPress={() => onSendMoneyHandler()}
                    ><Text style={styles.saveBtnText}>Send</Text></TouchableOpacity>
                </View>
            </View>
            <GlobalLoading isLoading={loading} />
        </StripeProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    contentView: {
        marginTop: 16,
        paddingHorizontal: 16,
    },
    contactCardView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        marginBottom: 16,
        borderColor: '#EEF0F5',
        backgroundColor: '#ffffff',
        borderRadius: 8,
        padding: 12,
    },
    profileView: {
        width: 44,
        height: 44,
        backgroundColor: 'gray',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
    },
    profileText: {
        color: '#ffffff',
        fontSize: 16,
        fontFamily: 'PlusJakartaSans-SemiBold',
        lineHeight: 21,
    },
    userContentView: {
        flex: 1,
        paddingLeft: 12,
    },
    userNameView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    userNameText: {
        color: '#363F4B',
        fontSize: 15,
        lineHeight: 22,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    changeBtn: {
        backgroundColor: '#F6F8FA',
        borderRadius: 38,
        borderWidth: 1,
        borderColor: '#DAE0EA',
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    changeBtnText: {
        fontSize: 11,
        color: '#0E0E0E',
        fontFamily: 'PlusJakartaSans-SemiBold',
        lineHeight: 15,
    },
    userDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    userDetailsText: {
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Medium',
        color: '#8B939D',
    },
    dotView: {
        width: 3, height: 3,
        borderRadius: 50,
        backgroundColor: '#8B939D',
        marginHorizontal: 6
    },
    sentContainer: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        marginBottom: 16,
        borderColor: '#EEF0F5',
        backgroundColor: '#ffffff',
        borderRadius: 8,
        padding: 12,
    },
    saveBtnView: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        paddingHorizontal: 16,
    },
    saveBtn: {
        width: '100%',
        height: 48,
        //backgroundColor: '#880808',
        marginBottom: 24,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    saveBtnText: {
        color: '#ffffff',
        fontSize: 15,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    yousentText: {
        color: '#8B939D',
        fontSize: 12,
    },
    inputView: {
        flex: 1,
    },
    paymentFieldView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#E3E3E3',
        paddingBottom: 5,
        marginTop: 16,
    },
    inputText: {
        width: '100%',
        //height:60,
        fontSize: 28,
        fontFamily: 'PlusJakartaSans-Bold',
        // backgroundColor:'red',
        paddingVertical: 1,
        paddingHorizontal: 1,
    },
    dollerText: {
        color: '#000000',
        fontSize: 28,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    usdText: {
        color: '#007AFF',
        fontSize: 16,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    commentInput: {
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
        backgroundColor: '#ffffff',
        height: 80,
        fontSize: 14,
        color: '#8B939D',
        fontFamily: 'PlusJakartaSans-Medium',
        padding: 12,
        marginBottom: 24
    }
});

export default PaymentScreen;
