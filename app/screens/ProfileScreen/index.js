import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, TurboModuleRegistry } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import HeaderBar from '../../components/HeaderBar';
import { appImages } from '../../theme/images.theme';
import { useSelector } from 'react-redux';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import MaterIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { getDemoData, shouldUseDemoData } from '../../utils/demoData.util';

const ProfileScreen = () => {

    const navigation = useNavigation();

    const onBackHandler = () => {
        navigation.goBack();
    }
    const onInformationHandler = () => {
        navigation.navigate('PersonalInfoScreen');
    }
    const onAddressHandler = () => {
        navigation.navigate('UpdateAddressScreen');
    }

    const recieveAmountRedux = useSelector(state => state.userReducer.recieveAmount);
    const sendAmountRedux = useSelector(state => state.userReducer.sendAmount);
    const recieveAmount = recieveAmountRedux || (shouldUseDemoData() ? getDemoData('dashboard')?.recieveAmount : '0.00');
    const sendAmount = sendAmountRedux || (shouldUseDemoData() ? getDemoData('dashboard')?.sendAmount : '0.00');

    const onMoneyHandler = (type) => {
        navigation.navigate('ContactScreen', { type: type });
    }

    return (
        <View style={styles.container}>
            <HeaderBar
                title="Profile"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <View style={{ backgroundColor: '#ffffff', padding: 20, }}>
                <View style={styles.totalBlnView}>
                    <View style={styles.paymentView}>
                        <Text style={styles.totalText}>Credit Balance</Text>
                        <Text style={styles.totalPaymentText}><FontIcon name="gbp" size={28} color={'#000000'} /> {recieveAmount}</Text>
                    </View>
                    <View style={styles.paymentCardView}>
                        <Text style={[styles.totalText, { color: '#E50707' }]}>Debit Balance</Text>
                        <Text style={styles.totalPaymentText}><FontIcon name="gbp" size={28} color={'#000000'} /> {sendAmount}</Text>
                    </View>
                </View>
                {/* <View style={styles.transferBtnGroup}>
                    <TouchableOpacity
                        onPress={() => onMoneyHandler(false)}
                        style={styles.transferBtn}>
                        <Text style={styles.transferBtnText}>Transfer Money</Text>
                        <MaterIcons name="arrow-top-right" size={18} color={'#ffffff'} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onMoneyHandler(true)}
                        style={styles.requestBtn}>
                        <Text style={styles.requestText}>Request Money</Text>
                        <MaterIcons name="arrow-bottom-left" size={18} color={'#000000'} />
                    </TouchableOpacity>
                </View> */}
            </View>


            <View style={styles.profileContainer}>

                <View style={styles.profileView}>

                    <TouchableOpacity
                        onPress={() => onInformationHandler()}
                        style={styles.itemBtnView}>
                        <View>
                            <Image source={appImages.accountIcon} style={styles.profileImg} />
                        </View>
                        <View style={styles.titleView}>
                            <Text style={styles.titleText}>Update Personal Information</Text>
                        </View>
                        <View>
                            <Image source={appImages.rightArrow} style={styles.arrowImgIcon} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => onAddressHandler()}
                        style={[styles.itemBtnView, { borderColor: '#ffffff' }]}>
                        <View>
                            <Image source={appImages.locationIcon} style={styles.profileImg} />
                        </View>
                        <View style={styles.titleView}>
                            <Text style={styles.titleText}>Update Address</Text>
                        </View>
                        <View>
                            <Image source={appImages.rightArrow} style={styles.arrowImgIcon} />
                        </View>
                    </TouchableOpacity>


                </View>



            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    profileContainer: {
        padding: 16,
    },
    profileView: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginTop: 12,
    },
    itemBtnView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: '#E3E3E3',
        paddingVertical: 12,
    },
    profileImg: {
        width: 24,
        height: 24
    },
    titleView: {
        flex: 1
    },
    arrowImgIcon: {
        width: 16,
        height: 16
    },
    titleText: {
        color: '#000000',
        fontSize: 14,
        lineHeight: 20,
        fontFamily: 'PlusJakartaSans-SemiBold',
        paddingLeft: 16
    },

    totalBlnView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
    },
    totalText: {
        color: '#1CAB04',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Regular',
    },
    paymentView: {
        width: '50%',
        borderRightWidth: 1,
        borderColor: '#E3E3E3'
    },
    paymentCardView: {
        flex: 1,
    },
    totalPaymentText: {
        color: '#000000',
        fontSize: 28,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    transferBtnGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
        marginTop: 20,
    },
    transferBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#007AFF',
        borderRadius: 50,
        height: 40,
    },
    requestBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#A4A5B2',
        borderRadius: 50,
        height: 40,
    },
    transferBtnText: {
        color: '#ffffff',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Bold',
        paddingRight: 6,
        marginTop: -4
    },
    requestText: {
        color: '#000000',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Bold',
        paddingRight: 6,
        marginTop: -4
    },

});

export default ProfileScreen;
