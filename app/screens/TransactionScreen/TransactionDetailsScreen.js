import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import { appImages } from '../../theme/images.theme';
import HeaderBar from '../../components/HeaderBar';
import { useDispatch, useSelector } from 'react-redux';
import { getTransactionDetailsThunk } from '../../redux/thunks/payment.thunk';
import GlobalLoading from '../../components/GlobalLoading';

const TransactionDetailsScreen = ({ route }) => {

    const { id, type } = route.params ?? { id: '', type: 'Successful' };

    const token = useSelector(state => state.userReducer.token);

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(false);

    const transactionDetails = useSelector(state => state.paymentReducer.transactionDetails);

    useEffect(() => {
        if (id) {
            fetchTransactionDetails();
        }
        return () => {
            //dispatch(removeTransactionList());
        };
    }, []);


    const fetchTransactionDetails = async () => {
        setIsLoading(true);
        try {
            const response = await dispatch(getTransactionDetailsThunk({ id: id })).unwrap();
            if (response.status == 200) {
                setIsLoading(false);
            }
        } catch (error) {
            setIsLoading(false);
            console.error('Failed  card list:', error);
            errorMessage('Error', error);
        }
    };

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

    const onBackHandler = () => {
        navigation.goBack();
    }
    return (
        <View style={styles.container}>
            {/* {console.log('transactionDetails...', transactionDetails)} */}
            <HeaderBar
                title="Transactions Details"
                onBackHandler={() => onBackHandler()}
            />
            <View style={styles.contentView}>
                <View style={styles.successView}>
                    <Image
                        source={appImages.check}
                        style={styles.checkImg}
                    />
                    <Text style={styles.transactionTitle}>Transaction {type ? type : 'Successful'}</Text>
                    {/* <Text style={styles.transactionDate}>02:12 PM on 20 Aug 2024</Text> */}
                </View>
                <View style={styles.transactionDeyails}>
                    <Text style={styles.paidText}>Paid to</Text>
                    <View style={styles.contactCardView}>
                        <View style={styles.profileView}>
                            <Text style={styles.profileText}>{getFirstLetters(transactionDetails?.paid_to?.contact_name)}</Text>
                        </View>
                        <View style={styles.userContentView}>
                            <View style={styles.userNameView}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.userNameText}>{transactionDetails?.paid_to?.contact_name}</Text>
                                </View>
                                <View
                                    style={styles.changeBtn}>
                                    <Text style={styles.priceValueText}>${transactionDetails?.paid_to?.transfers_amount}</Text>
                                </View>
                            </View>

                            <View style={styles.userDetails}>
                                <Text style={styles.userDetailsText}>{transactionDetails?.paid_to?.contact_phone_number}</Text>
                                <View style={styles.dotView}></View>
                                <Text style={styles.userDetailsText}>{transactionDetails?.paid_to?.contact_email}</Text>
                            </View>
                        </View>
                    </View>
                    <Text style={styles.paidText}>Transfer Details</Text>
                    <View style={styles.transferDetailsView}>
                        <View style={styles.transferDetailsItem}>
                            <Text style={styles.transferLftText}>Transfer ID</Text>
                            <Text style={styles.transferRightText}>#{transactionDetails?.transfer_details?.order_id}</Text>
                        </View>
                        <View style={styles.transferDetailsItem}>
                            <Text style={styles.transferLftText}>Transfer Amount</Text>
                            <Text style={styles.transferRightText}><FontIcon name="gbp" size={13} color={"#000000"} />{transactionDetails?.transfer_details?.transfer_amount}</Text>
                        </View>
                        <View style={styles.transferDetailsItem}>
                            <Text style={styles.transferLftText}>Platform Free</Text>
                            <Text style={styles.transferRightText}><FontIcon name="gbp" size={13} color={"#000000"} />{transactionDetails?.transfer_details?.plateform_fees}</Text>
                        </View>
                    </View>
                    <View style={styles.totalAmountView}>
                        <Text style={styles.totalAmountLabel}>Total Amount</Text>
                        <Text style={styles.totalAmountValue}><FontIcon name="gbp" size={13} color={"#000000"} />{transactionDetails?.transfer_details?.total_amount}</Text>
                    </View>
                </View>
                {/* <View style={styles.debiteView}>
                    <Text style={styles.paidText}>Debited From</Text>
                    <View style={styles.debiteCardView}>
                        <View style={styles.HomeIconView}>
                            <Image
                                source={appImages.home}
                                style={styles.homeIcon}
                            />
                        </View>
                        <View style={styles.userContentView}>
                            <View style={styles.userNameView}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.userNameText}>XXXX XXXX XXXX XX12</Text>
                                </View>
                                <View
                                    style={styles.changeBtn}>
                                    <Text style={styles.priceValueText}>$500.00</Text>
                                </View>
                            </View>

                            <View style={styles.userDetails}>
                                <Text style={styles.userDetailsText}>VISA</Text>
                                <View style={styles.dotView}></View>
                                <Text style={styles.userDetailsText}>HDFC Card</Text>
                            </View>
                        </View>
                    </View>
                </View> */}
            </View>
            <GlobalLoading isLoading={isLoading} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    contentView: {
        paddingHorizontal: 16,
    },
    successView: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
    },
    checkImg: {
        width: 32,
        height: 32
    },
    transactionTitle: {
        color: '#000000',
        fontSize: 18,
        textAlign: 'center',
        fontFamily: 'PlusJakartaSans-Bold',
        paddingTop: 6,
        paddingBottom: 4
    },
    transactionDate: {
        color: '#8B939D',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    transactionDeyails: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
        padding: 12,
        marginTop: 24,
    },
    contactCardView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#E3E3E3',
        borderStyle: 'dashed',
        paddingVertical: 12,
        marginTop: 4,
        marginBottom: 16,
    },
    profileView: {
        width: 44,
        height: 44,
        backgroundColor: '#005183',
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
    priceValueText: {
        color: '#000000',
        fontSize: 13,
        fontFamily: 'PlusJakartaSans-Bold',
        lineHeight: 18,
        letterSpacing: -0.13,
    },
    paidText: {
        color: '#000000',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Bold',
        lineHeight: 20,
    },
    transferDetailsView: {
        borderBottomWidth: 1,
        borderColor: '#E3E3E3',
        paddingBottom: 14,
    },
    transferDetailsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 14,
    },
    transferLftText: {
        color: '#8B939D',
        lineHeight: 17.55,
        fontSize: 13,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    transferRightText: {
        color: '#000000',
        lineHeight: 21.45,
        fontSize: 13,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    totalAmountView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    totalAmountLabel: {
        color: '#000000',
        fontSize: 13,
        lineHeight: 21.45,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    totalAmountValue: {
        color: '#000000',
        fontSize: 13,
        lineHeight: 21.45,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    debiteView: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
        padding: 12,
        marginTop: 12,
    },
    homeIcon: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
    HomeIconView: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#880808',
        borderRadius: 50,
    },
    debiteCardView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingBottom: 0,
        marginTop: 4,
    }
});

export default TransactionDetailsScreen;
