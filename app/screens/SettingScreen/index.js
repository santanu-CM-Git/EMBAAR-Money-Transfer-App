import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { userLogoutThunk, userDeleteAccountThunk } from '../../redux/thunks/user.thunk';
import HeaderBar from '../../components/HeaderBar';
import { appImages } from '../../theme/images.theme';
import GlobalLoading from '../../components/GlobalLoading';
import { manualLogout, resetLogout } from '../../utils/logout.util';

const SettingScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(false);

    const onBackHandler = () => {
        navigation.goBack();
    }
    const onAboutHandler = () => {
        navigation.navigate('AboutUsScreen');
    }
    const onPrivacyPolicyHandler = () => {
        navigation.navigate('PrivacyPolicyScreen');
    }
    const onTermsConditionHandler = () => {
        navigation.navigate('TermsConditionScreen');
    }

    const onDeleteAccountHandler = async () => {
        Alert.alert(
            "Confirm Deletion",
            "Are you sure you want to delete your account?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const response = await dispatch(userDeleteAccountThunk()).unwrap();
                            console.log('res.....', response);
                            if (response.status === 200) {
                                resetLogout();
                            }
                        } catch (error) {
                            console.error("Account deletion failed:", error);
                            Alert.alert(
                                "Error",
                                "An error occurred while deleting your account. Please try again."
                            );
                        }
                    },
                },
            ]
        );
    };


    const onLogoutHandler = async () => {
        Alert.alert(
            "Confirm Logout",
            "Are you sure you want to log out?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {
                        setLoading(true);
                        try {
                            const response = await dispatch(userLogoutThunk()).unwrap();
                            if (response.status === 200) {
                                manualLogout();
                                setLoading(false);
                            }
                        } catch (error) {
                            console.error("Logout failed:", error);
                            Alert.alert(
                                "Error",
                                "An error occurred while logging out. Please try again."
                            );
                        }
                    },
                },
            ]
        );
    };


    return (
        <View style={styles.container}>
            <HeaderBar
                title="Settings"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <View style={styles.settingContainer}>

                <View style={styles.settingView}>

                    <TouchableOpacity
                        onPress={() => onAboutHandler()}
                        style={styles.itemBtnView}>
                        <View>
                            <Image source={appImages.aboutIcon} style={styles.settingImg} />
                        </View>
                        <View style={styles.titleView}>
                            <Text style={styles.titleText}>About Us</Text>
                        </View>
                        <View>
                            <Image source={appImages.rightArrow} style={styles.arrowImgIcon} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => onPrivacyPolicyHandler()}
                        style={styles.itemBtnView}>
                        <View>
                            <Image source={appImages.privacyIcon} style={styles.settingImg} />
                        </View>
                        <View style={styles.titleView}>
                            <Text style={styles.titleText}>Terms of Service</Text>
                        </View>
                        <View>
                            <Image source={appImages.rightArrow} style={styles.arrowImgIcon} />
                        </View>
                    </TouchableOpacity>

                    {/* <TouchableOpacity
                        onPress={() => onTermsConditionHandler()}
                        style={styles.itemBtnView}>
                        <View>
                            <Image source={appImages.conditionsIcon} style={styles.settingImg} />
                        </View>
                        <View style={styles.titleView}>
                            <Text style={styles.titleText}>Terms of Service</Text>
                        </View>
                        <View>
                            <Image source={appImages.rightArrow} style={styles.arrowImgIcon} />
                        </View>
                    </TouchableOpacity> */}
                    <TouchableOpacity
                        onPress={() => onLogoutHandler()}
                        style={[styles.itemBtnView, { borderColor: '#ffffff' }]}>
                        <View>
                            <Image source={appImages.logoutIcon} style={styles.settingImg} />
                        </View>
                        <View style={styles.titleView}>
                            <Text style={styles.titleText}>Log Out</Text>
                        </View>
                        <View>
                            <Image source={appImages.rightArrow} style={styles.arrowImgIcon} />
                        </View>
                    </TouchableOpacity>

                </View>

                <View>
                    <TouchableOpacity
                        onPress={() => onDeleteAccountHandler()}
                        style={styles.deleteBtn}>
                        <Text style={styles.deleteBtnText}>Delete My Account</Text>
                    </TouchableOpacity>
                </View>

            </View>
            <GlobalLoading isLoading={loading} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    settingContainer: {
        padding: 16,
    },
    settingView: {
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
    settingImg: {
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
    deleteBtn: {
        borderWidth: 1,
        borderColor: '#E1293B',
        borderRadius: 8,
        paddingVertical: 14,
        marginTop: 24,
    },
    deleteBtnText: {
        textAlign: 'center',
        color: '#E1293B',
        fontSize: 15,
        lineHeight: 20,
        fontFamily: 'PlusJakartaSans-Bold',
    }
});

export default SettingScreen;
