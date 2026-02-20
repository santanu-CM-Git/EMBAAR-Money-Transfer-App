import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, ScrollView } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import HeaderBar from '../../components/HeaderBar';
import { appImages } from '../../theme/images.theme';
import { useDispatch, useSelector } from 'react-redux';
import { errorMessage, successMessage, loadingMessage } from '../../services/toast.service';
import GlobalLoading from '../../components/GlobalLoading';
import { getMyCardListThunk } from '../../redux/thunks/payment.thunk';
import { getDemoData, shouldUseDemoData } from '../../utils/demoData.util';

const MyCardScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const cardListRedux = useSelector(state => state.paymentReducer.cardList);
    const cardList = cardListRedux && cardListRedux.length > 0 
        ? cardListRedux 
        : (shouldUseDemoData() ? getDemoData('cards') : []);

    useEffect(() => {
        getMyCardList();
    }, []);

    const getMyCardList = async () => {
        setLoading(true);
        try {
            const response = await dispatch(getMyCardListThunk()).unwrap();
            if (response.status == 200) {
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
            // In demo mode, silently use demo data instead of showing error
            if (!shouldUseDemoData()) {
                errorMessage('Error', error?.message || 'Failed to fetch cards.');
            }
        }
    };

    const onCardHandler = () => {
        navigation.navigate('AddCardScreen');
    }

    const onBackHandler = () => {
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <HeaderBar
                title="My Card"
                rightTitle="New Card"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => onCardHandler()}
            />
            <View style={styles.cardImageView}>
                <Image
                    source={appImages.dollar}
                    style={styles.dollarImg}
                />
            </View>
            <ScrollView style={styles.cardContainer}>
                {cardList && cardList.map((item, index) => {
                    return (
                        <View key={index} style={styles.cardView}>
                            <View>
                                <Text style={styles.detailsTitle}>Card Details</Text>
                            </View>
                            <View style={styles.cardItem}>
                                <Text style={styles.labelText}>Card Number</Text>
                                <Text style={styles.valueText}>{item.card_number}</Text>
                            </View>
                            <View style={styles.cardItem}>
                                <Text style={styles.labelText}>Expiry Date</Text>
                                <Text style={styles.valueText}>{item.expiry_date}</Text>
                            </View>
                            <View style={styles.cardItem}>
                                <Text style={styles.labelText}>CVC</Text>
                                <Text style={styles.valueText}>{item.cvc_number}</Text>
                            </View>
                        </View>
                    );
                })}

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
    cardImageView: {
        marginTop: 24,
    },
    dollarImg: {
        width: '100%',
        height: 160,
        resizeMode: 'contain',
    },
    cardContainer: {
        flex: 1,
        padding: 16,
    },
    cardView: {
        backgroundColor: '#ffffff',
        padding: 12,
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
        marginBottom: 12,
    },
    detailsTitle: {
        color: '#000000',
        fontSize: 14,
        lineHeight: 20,
        fontFamily: 'PlusJakartaSans-Bold',
        paddingBottom: 5,
    },
    cardItem: {
        marginTop: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    labelText: {
        color: '#8B939D',
        fontSize: 13,
        lineHeight: 17.5,
        letterSpacing: 0.13,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    valueText: {
        color: '#000000',
        fontSize: 13,
        lineHeight: 21,
        fontFamily: 'PlusJakartaSans-SemiBold',
    }
});

export default MyCardScreen;
