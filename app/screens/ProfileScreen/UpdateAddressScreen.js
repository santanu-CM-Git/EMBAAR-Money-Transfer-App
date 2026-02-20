import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import HeaderBar from '../../components/HeaderBar';
import SelectDropdown from '../../components/SelectDropdown';
import { getCountryListThunk } from '../../redux/thunks/master.thunk';
import { updateAddressDetailsThunk } from '../../redux/thunks/user.thunk';
import GlobalLoading from '../../components/GlobalLoading';
import { removeCountryList } from '../../redux/slice/master.slice';
import {
    errorMessage,
    successMessage
} from '../../services/toast.service';

const containerHeight = Dimensions.get('window').height - 64;

const UpdateAddressScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const userDetails = useSelector(state => state.userReducer.userDetails);
    const countryList = useSelector(state => state.masterReducer.countryList);

    const [isLoading, setIsLoading] = useState(false);

    let additionalErrorObj = {
        address: '',
        city: '',
        region: '',
        postalCode: '',
        country: '',
    };
    const [additionalError, setAdditionalError] = useState(additionalErrorObj);
    const [additionalInfo, setAdditionalInfo] = useState({
        address: '',
        city: '',
        region: '',
        postalCode: '',
        country: '',
    });

    useEffect(() => {
        if (userDetails) {
            setAdditionalInfo({
                ...additionalInfo,
                address: userDetails.address,
                city: userDetails.city,
                region: userDetails.state,
                postalCode: userDetails.postal_code,
                country: userDetails.country_id,
            });
        }
    }, [userDetails]);

    useEffect(() => {
        dispatch(getCountryListThunk()).unwrap();
        return () => {
            dispatch(removeCountryList());
        };
    }, [dispatch]);


    const onSubmitHandler = () => {
        let additionalHasError = false;
        let addErrorObj = { ...additionalErrorObj };

        if (additionalInfo.address === '') {
            addErrorObj.address = 'Address is required';
            additionalHasError = true;
        }
        if (additionalInfo.city === '') {
            addErrorObj.city = 'City/Town is required';
            additionalHasError = true;
        }
        if (additionalInfo.region === '') {
            addErrorObj.region = 'State/Region is required';
            additionalHasError = true;
        }
        if (additionalInfo.postalCode === '') {
            addErrorObj.postalCode = 'Postal code is required';
            additionalHasError = true;
        }
        if (additionalInfo.country === '') {
            addErrorObj.country = 'Country is required';
            additionalHasError = true;
        }
        if (additionalHasError) {
            setAdditionalError(addErrorObj);
            return;
        } else {
            setAdditionalError(additionalErrorObj);
        }
        const upadetAdditionalInfoData = {
            address: additionalInfo.address,
            city: additionalInfo.city,
            state: additionalInfo.region,
            postal_code: additionalInfo.postalCode,
            country_id: additionalInfo.country,
        }
        handleAdditionalInfo(upadetAdditionalInfoData);

    }

    const handleAdditionalInfo = (data) => {
        setIsLoading(true);
        dispatch(updateAddressDetailsThunk(data))
            .unwrap()
            .then((response) => {
                if (response.status == 200) {
                    navigation.goBack();
                }
                setIsLoading(false);
            })
            .catch((error) => {
                setIsLoading(false);
                errorMessage('Error', error.message);
            });

    };

    const onBackHandler = () => {
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <HeaderBar
                title="Update Address"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <ScrollView style={styles.scrollView}>
                <View style={styles.contentView}>
                    <View style={styles.inputContainer}>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Address <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Address"
                                placeholderTextColor="#8B939D"
                                multiline={true}
                                textAlignVertical="top"
                                onChangeText={text => setAdditionalInfo({ ...additionalInfo, address: text })}
                                value={additionalInfo.address} />
                            {additionalError.address && <Text style={styles.errorText}>{additionalError.address}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>City/Town <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="City/Town"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setAdditionalInfo({ ...additionalInfo, city: text })}
                                value={additionalInfo.city} />
                            {additionalError.city && <Text style={styles.errorText}>{additionalError.city}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>State/Region <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="State/Region"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setAdditionalInfo({ ...additionalInfo, region: text })}
                                value={additionalInfo.region} />
                            {additionalError.region && <Text style={styles.errorText}>{additionalError.region}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Postal Code <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Postal Code"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setAdditionalInfo({ ...additionalInfo, postalCode: text })}
                                value={additionalInfo.postalCode} />
                            {additionalError.postalCode && <Text style={styles.errorText}>{additionalError.postalCode}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Country <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select Country -"
                                data={countryList}
                                value={additionalInfo.country}
                                search={true}
                                position="top"
                                onChangeHandler={(item) => setAdditionalInfo({ ...additionalInfo, country: item.value })}
                            />
                            {additionalError.country && <Text style={styles.errorText}>{additionalError.country}</Text>}
                        </View>
                    </View>
                    <View>
                        <TouchableOpacity
                            style={styles.saveBtn}
                            onPress={() => onSubmitHandler()}
                        ><Text style={styles.saveBtnText}>Submit</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
            <GlobalLoading isLoading={isLoading} />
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
    }
});

export default UpdateAddressScreen;
