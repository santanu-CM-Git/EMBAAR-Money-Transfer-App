import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import HeaderBar from '../../components/HeaderBar';
import SelectDatePicker from '../../components/SelectDatePicker';
import { updatePersonalDetailsThunk } from '../../redux/thunks/user.thunk';
import GlobalLoading from '../../components/GlobalLoading';
import moment from 'moment';
import {
    errorMessage,
    successMessage
} from '../../services/toast.service';

const containerHeight = Dimensions.get('window').height - 64;

const PersonalInfoScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const userDetails = useSelector(state => state.userReducer.userDetails);

    const today = new Date();
    const minDate = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate()); // 100 years ago
    const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate()); // 18 years ago
    const [isLoading, setIsLoading] = useState(false);

    let personalErrorObj = {
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        dob: '',
        country: '',
    };
    const [personalError, setPersonalError] = useState(personalErrorObj);
    const [personalInfo, setPersonalInfo] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        dob: '',
        country: '',
    });

    useEffect(() => {
        if (userDetails) {
            setPersonalInfo({
                ...personalInfo,
                name: userDetails.full_name,
                dob: new Date(userDetails.date_of_birth),
            });
        }
    }, [userDetails]);


    const onSubmitHandler = () => {
        let personalHasError = false;
        let perErrorObj = { ...personalErrorObj };

        if (personalInfo.name === '') {
            perErrorObj.name = 'Full Name is required';
            personalHasError = true;
        }
        if (personalInfo.dob === '') {
            perErrorObj.dob = 'Date of Birth is required';
            personalHasError = true;
        }
        if (personalHasError) {
            setPersonalError(perErrorObj);
            return;
        } else {
            setPersonalError(personalErrorObj);
        }
        const upadetPersonalInfoData = {
            full_name: personalInfo.name,
            dob: moment(personalInfo.dob).format('YYYY-MM-DD'),
        }
        handlePersonalInfo(upadetPersonalInfoData);

    }

    const handlePersonalInfo = (data) => {
        setIsLoading(true);
        dispatch(updatePersonalDetailsThunk(data))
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
                title="Update Personal Information"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <ScrollView style={styles.scrollView}>
                <View style={styles.contentView}>
                    <View style={styles.inputContainer}>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Full Name <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Your Full Name"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setPersonalInfo({ ...personalInfo, name: text })}
                                value={personalInfo.name} />
                            {personalError.name && <Text style={styles.errorText}>{personalError.name}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Date of Birth <Text style={styles.textRed}>*</Text></Text>
                            <View style={{ height: 48 }}>
                                <SelectDatePicker
                                    value={personalInfo.dob}
                                    onChangeHandler={(date) => setPersonalInfo({ ...personalInfo, dob: date })}
                                    minimumDate={minDate}
                                    maximumDate={maxDate}
                                />
                            </View>

                            {personalError.dob && <Text style={styles.errorText}>{personalError.dob}</Text>}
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

export default PersonalInfoScreen;
