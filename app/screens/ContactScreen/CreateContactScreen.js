import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import HeaderBar from '../../components/HeaderBar';
import { useDispatch, useSelector } from 'react-redux';
import SelectDropdown from '../../components/SelectDropdown';
import { errorMessage, successMessage, loadingMessage } from '../../services/toast.service';
import GlobalLoading from '../../components/GlobalLoading';
import { addContactThunk } from '../../redux/thunks/contact.thunk';
import { StripeProvider, useStripe } from '@stripe/stripe-react-native';

const holderTypeList = [
    {
        label: 'Individual',
        value: 'individual'
    },
    {
        label: 'Company',
        value: 'company'
    },
]

const CreateContactScreen = (props) => {
    const { createToken } = useStripe();
    const navigation = useNavigation();
    const dispatch = useDispatch();

    console.log(props.route?.params);
    const params = props.route?.params ?? null 
    

    // Stripe publishable key removed for demo version - should be loaded from environment/config
    const [publishableKey, setPublishableKey] = useState('YOUR_STRIPE_PUBLISHABLE_KEY');

    let errorObj = {
        fullname: '',
        email: '',
        phone: '',
        accountNumber: '',
        routingNumber: '',
        country: '',
        currency: '',
        accountHolderType: '',
    };
    const [error, setError] = useState(errorObj);
    const [state, setState] = useState({
        fullname: params?.name ?? '',//debasis
        email: '',//dec@gmail.com
        phone: params?.phone ? (params.phone.replace(/\s+/g, '')) : '',//9809876545
        accountNumber: '',//00012345
        routingNumber: '',//108800
        country: 'GB',
        currency: 'gbp',
        accountHolderType: '',//individual
    });
    const [loading, setLoading] = useState(false);

    const onSaveHandler = () => {
        let emailReg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
        let phoneReg = /^\d{10}$/;
        let accountReg = /^\d{8}$/;
        let routingReg = /^\d{6}$/;
        let hasError = false;
        let hasErrorObj = { ...errorObj };

        if (state.fullname === '') {
            hasErrorObj.fullname = 'Full Name is required';
            hasError = true;
        }
        if (state.email == '') {
            hasErrorObj.email = 'Email is required';
            hasError = true;
        } else if (!emailReg.test(state.email)) {
            hasErrorObj.email = 'Email is Invalid';
            hasError = true;
        }
        if (state.phone === '') {
            hasErrorObj.phone = 'Phone Number is required';
            hasError = true;
        } else if (!phoneReg.test(state.phone)) {
            hasErrorObj.phone = 'Phone number must be exactly 10 digits';
            hasError = true;
        }
        if (state.accountNumber === '') {
            hasErrorObj.accountNumber = 'Account is required';
            hasError = true;
        } else if (!accountReg.test(state.accountNumber)) {
            hasErrorObj.accountNumber = 'Please enter a valid 8-digit UK account number.';
            hasError = true;
        }
        if (state.routingNumber === '') {
            hasErrorObj.routingNumber = 'Sort code is required';
            hasError = true;
        } else if (!routingReg.test(state.routingNumber)) {
            hasErrorObj.routingNumber = 'Please enter a valid 6-digit UK sort code.';
            hasError = true;
        }
        if (state.accountHolderType === '') {
            hasErrorObj.accountHolderType = 'Holder type is required';
            hasError = true;
        }
        if (hasError) {
            setError(hasErrorObj);
            return;
        } else {
            setError(errorObj);
        }
        //onSubmitHandler();
        handleAddBankAccount();
    }

    const handleAddBankAccount = async () => {
        setLoading(true); // Start loading

        try {
            // Step 1: Create a token for the bank account
            const { token, error } = await createToken({
                type: 'BankAccount',
                accountNumber: state.accountNumber,
                routingNumber: state.routingNumber,
                country: state.country,
                currency: state.currency,
                accountHolderName: state.fullname.trim(),
                accountHolderType: state.accountHolderType,
            });
            // console.log('token..',token)
            if (error) {
                //console.error('Error creating token:', error);
                errorMessage('Error', error.message || 'Please enter correct bank details');
                setLoading(false); // Reset loading on error
                return; // Return early if token creation fails
            }
            // Step 2: Dispatch action to add the bank account using the created token
            const response = await dispatch(addContactThunk({
                full_name: state.fullname.trim(),
                email: state.email,
                phone_number: state.phone,
                external_account: token.id,
            })).unwrap();

            // Step 3: Check if the response is successful
            if (response.status === 200) {
                setLoading(false); // Stop loading state
                successMessage('Success', response.message); // Show success message
                onBackHandler(); // Navigate back or reset
            } else {
                throw new Error(response.message || 'Unknown error occurred');
            }
        } catch (error) {
            // Handle any error that occurs during the process
            setLoading(false); // Stop loading state
            errorMessage('Error', error.message || error); // Show error message
        }
    };


    // const onSubmitHandler = async () => {
    //     setLoading(true);
    //     try {
    //         const response = await dispatch(addContactThunk({
    //             full_name: state.fullname.trim(),
    //             email: state.email,
    //             phone_number: state.phone,
    //         })).unwrap();
    //         if (response.status == 200) {
    //             setLoading(false);
    //             successMessage('Success', response.message);
    //             onBackHandler();
    //         }
    //     } catch (error) {
    //         setLoading(false);
    //         errorMessage('Error', error);
    //     }
    // };

    const onBackHandler = () => {
        navigation.goBack();
    }
    return (
        <StripeProvider publishableKey={publishableKey}>
            <View style={styles.container}>
                <HeaderBar
                    title="Create a Contact"
                    onBackHandler={() => onBackHandler()}
                />
                <ScrollView>
                    <View style={styles.inputFiledContainer}>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Full Name <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Your Full Name"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setState({ ...state, fullname: text })}
                                value={state.fullname} />
                            {error.fullname && <Text style={styles.errorText}>{error.fullname}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Email ID <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Email Id"
                                placeholderTextColor="#8B939D"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                onChangeText={text => setState({ ...state, email: text.trim() })}
                                value={state.email} />
                            {error.email && <Text style={styles.errorText}>{error.email}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Phone Number <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Phone Number"
                                placeholderTextColor="#8B939D"
                                keyboardType="phone-pad"
                                onChangeText={text => setState({ ...state, phone: text.trim() })}
                                value={state.phone} />
                            {error.phone && <Text style={styles.errorText}>{error.phone}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Account Number <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Account Number"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setState({ ...state, accountNumber: text.trim() })}
                                value={state.accountNumber} />
                            {error.accountNumber && <Text style={styles.errorText}>{error.accountNumber}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Sort Code <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Sort Code"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setState({ ...state, routingNumber: text.trim() })}
                                value={state.routingNumber} />
                            {error.routingNumber && <Text style={styles.errorText}>{error.routingNumber}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Holder Type <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select -"
                                data={holderTypeList}
                                value={state.accountHolderType}
                                search={false}
                                position="auto"
                                onChangeHandler={(item) => setState({ ...state, accountHolderType: item.value })}
                            />
                            {error.accountHolderType && <Text style={styles.errorText}>{error.accountHolderType}</Text>}
                        </View>
                    </View>
                    <View style={styles.saveBtnView}>
                        <TouchableOpacity
                            style={styles.saveBtn}
                            onPress={() => onSaveHandler()}
                        ><Text style={styles.saveBtnText}>Save Contact</Text></TouchableOpacity>
                    </View>
                    <GlobalLoading isLoading={loading} />
                </ScrollView>
            </View>
        </StripeProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    inputFiledContainer: {
        paddingHorizontal: 16,
        marginTop: 24,
    },
    inputView: {
        width: "100%",
        marginBottom: 16,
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
    lableText: {
        color: '#000000',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-SemiBold',
        paddingBottom: 10,
    },
    textRed: {
        color: '#E1293B',
    },
    saveBtnView: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-end',
        paddingHorizontal: 16,
    },
    saveBtn: {
        width: '100%',
        height: 48,
        backgroundColor: '#880808',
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
    errorText: {
        color: '#E1293B',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Regular',
    }
});

export default CreateContactScreen;
