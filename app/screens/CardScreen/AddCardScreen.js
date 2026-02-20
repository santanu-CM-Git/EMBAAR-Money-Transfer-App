import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import HeaderBar from '../../components/HeaderBar';
import { useDispatch, useSelector } from 'react-redux';
import { errorMessage, successMessage, loadingMessage } from '../../services/toast.service';
import GlobalLoading from '../../components/GlobalLoading';
import { addMyCardThunk } from '../../redux/thunks/payment.thunk';

const containerHeight = Dimensions.get('window').height - 64;

const AddCardScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [cardInfo, setCardInfo] = useState({
        number: '',
        month: '',
        year: '',
        cvc: ''
    });

    const onSubmitHandler = async () => {
        setLoading(true);
        try {
            const response = await dispatch(addMyCardThunk({
                card_number: cardInfo.number,
                expiry_date: cardInfo.month + '/' + cardInfo.year,
                cvc_number: cardInfo.cvc,
            })).unwrap();
            if (response.status == 200) {
                setLoading(false);
                successMessage('Success', response.message);
                navigation.goBack();
            }
            console.log('Card added successfully:', response);
        } catch (error) {
            setLoading(false);
            console.error('Failed to add card:', error);
            errorMessage('Error', error);
        }
    };


    const onBackHandler = () => {
        navigation.goBack();
    }

    const isDisabled = !(cardInfo.number && cardInfo.month && cardInfo.year && cardInfo.cvc);

    return (
        <View style={styles.container}>
            <HeaderBar
                title="Add New Card"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <ScrollView style={styles.scrollView}>
                <View style={styles.contentView}>
                    <View style={styles.inputContainer}>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Card Number <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Card Number"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setCardInfo({ ...cardInfo, number: text })}
                                value={cardInfo.number}
                                keyboardType="numeric"
                            />
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Expiry Date <Text style={styles.textRed}>*</Text></Text>
                            <View style={styles.exDateView}>
                                <View style={styles.dateView}>
                                    <TextInput
                                        style={styles.inputText}
                                        placeholder="MM"
                                        placeholderTextColor="#8B939D"
                                        onChangeText={text => setCardInfo({ ...cardInfo, month: text })}
                                        value={cardInfo.month}
                                        maxLength={2}
                                        keyboardType="numeric"
                                    />
                                </View>
                                <View style={styles.dateView}>
                                    <TextInput
                                        style={styles.inputText}
                                        placeholder="YY"
                                        placeholderTextColor="#8B939D"
                                        onChangeText={text => setCardInfo({ ...cardInfo, year: text })}
                                        value={cardInfo.year}
                                        maxLength={2}
                                        keyboardType="numeric"
                                    />
                                </View>
                            </View>

                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>CVC <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="CVC"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setCardInfo({ ...cardInfo, cvc: text })}
                                value={cardInfo.cvc}
                                keyboardType="numeric"
                            />
                        </View>

                    </View>
                    <View>
                        <TouchableOpacity
                            disabled={isDisabled}
                            style={[styles.saveBtn, { backgroundColor: isDisabled ? '#818181' : '#880808' }]}
                            onPress={() => onSubmitHandler()}
                        ><Text style={styles.saveBtnText}>Save Card</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
            <GlobalLoading isLoading={loading} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    scrollView: {
        flex: 1,
    },
    contentView: {
        height: containerHeight,
        padding: 16,
    },
    inputContainer: {
        flex: 1,
    },
    inputView: {
        width: "100%",
        marginBottom: 16,
    },
    lableText: {
        color: '#000000',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-SemiBold',
        paddingBottom: 10,
    },
    inputText: {
        height: 48,
        color: "#8B939D",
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
    saveBtn: {
        width: '100%',
        height: 48,
        backgroundColor: '#880808',
        marginBottom: 40,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    saveBtnText: {
        color: '#ffffff',
        fontSize: 15,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    errorText: {
        color: '#E1293B',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Regular',
    },
    exDateView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
    },
    dateView: {
        flex: 1,
    }
});

export default AddCardScreen;
