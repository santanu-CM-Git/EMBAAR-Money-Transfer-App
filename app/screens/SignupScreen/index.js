import React, { useState, useRef, useEffect } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Image,
    Text,
    useColorScheme,
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    BackHandler,
    PermissionsAndroid,
    Platform,
    Button,
    Alert
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import AntIcon from 'react-native-vector-icons/AntDesign';
import messaging from '@react-native-firebase/messaging';
import { launchImageLibrary } from 'react-native-image-picker';
import { appImages } from '../../theme/images.theme';
import SelectDropdown from '../../components/SelectDropdown';
import SelectDatePicker from '../../components/SelectDatePicker';
import { getCountryListThunk, getSecurityQuestionListOneThunk, getSecurityQuestionListTwoThunk, getDocumentTypeListThunk } from '../../redux/thunks/master.thunk';
import { userRegisterCredentialsThunk } from '../../redux/thunks/user.thunk';
import { removeCountryList, removeQuestionListOneList, removeQuestionListTwoList, removeDocumentTypeList } from '../../redux/slice/master.slice';
import GlobalLoading from '../../components/GlobalLoading';
import HeaderBar from '../../components/HeaderBar';
import {
    errorMessage,
    successMessage
} from '../../services/toast.service';

const SignupScreen = () => {

    const dispatch = useDispatch();
    const navigation = useNavigation();

    const countryList = useSelector(state => state.masterReducer.countryList);
    const questionListOneList = useSelector(state => state.masterReducer.questionListOne);
    const questionListTwoList = useSelector(state => state.masterReducer.questionListTwo);
    const documentTypeList = useSelector(state => state.masterReducer.documentTypeList);

    const [tabActive, setTabActive] = useState(1);
    const [imageUri, setImageUri] = useState(null);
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
        deviceToken: '',
    });

    let additionalErrorObj = {
        address: '',
        city: '',
        region: '',
        postalCode: '',
        question1: '',
        answer1: '',
        question2: '',
        answer2: '',
    };
    const [additionalError, setAdditionalError] = useState(additionalErrorObj);
    const [additionalInfo, setAdditionalInfo] = useState({
        address: '',
        city: '',
        region: '',
        postalCode: '',
        question1: '',
        answer1: '',
        question2: '',
        answer2: '',
    });

    let documentsErrorObj = {
        type: '',
        file: '',
        issue: '',
        residence: '',
        issueDate: '',
        expirationDate: '',
        docNumber: ''
    };
    const [documentsError, setDocumentsError] = useState(documentsErrorObj);
    const [documents, setDocuments] = useState({
        type: '',
        file: '',
        issue: '',
        residence: '',
        issueDate: '',
        expirationDate: '',
        docNumber: ''
    });

    useEffect(() => {
        messaging()
            .getToken()
            .then((token) => {
                setPersonalInfo({ ...personalInfo, deviceToken: token });
            });
    }, []);

    useEffect(() => {
        if (personalInfo.dob) {
            const currentDate = new Date();
            const dobDate = new Date(personalInfo.dob);
            const isSameDate =
                currentDate.toDateString() === dobDate.toDateString();

            if (isSameDate) {
                setPersonalInfo((prevInfo) => ({
                    ...prevInfo,
                    dob: minDate,
                }));
            }
        }
    }, [personalInfo.dob, minDate]);


    useEffect(() => {
        const fetchMasterData = async () => {
            try {
                await dispatch(getCountryListThunk()).unwrap();
                await dispatch(getSecurityQuestionListOneThunk()).unwrap();
                await dispatch(getSecurityQuestionListTwoThunk()).unwrap();
                await dispatch(getDocumentTypeListThunk()).unwrap();
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchMasterData();

        return () => {
            dispatch(removeCountryList());
            dispatch(removeQuestionListOneList());
            dispatch(removeQuestionListTwoList());
            dispatch(removeDocumentTypeList());
        };
    }, [dispatch]);

    const onNextHandler = () => {

        if (tabActive == 1) {
            let emailReg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
            let phoneReg = /^\d{10}$/;
            let passwordReg = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

            let personalHasError = false;
            let perErrorObj = { ...personalErrorObj };

            if (personalInfo.name === '') {
                perErrorObj.name = 'Full Name is required';
                personalHasError = true;
            }
            if (personalInfo.email == '') {
                perErrorObj.email = 'Email is required';
                personalHasError = true;
            } else if (!emailReg.test(personalInfo.email)) {
                perErrorObj.email = 'Email is Invalid';
                personalHasError = true;
            }
            if (personalInfo.phone === '') {
                perErrorObj.phone = 'Phone Number is required';
                personalHasError = true;
            } else if (!phoneReg.test(personalInfo.phone)) {
                perErrorObj.phone = 'Phone number must be exactly 10 digits';
                personalHasError = true;
            }
            if (personalInfo.password === '') {
                perErrorObj.password = 'Password is required';
                personalHasError = true;
            } else if (!passwordReg.test(personalInfo.password)) {
                perErrorObj.password = 'Password must be at least 8 characters long, contain at least one letter, one number, and one special character';
                personalHasError = true;
            }
            if (personalInfo.confirmPassword === '') {
                perErrorObj.confirmPassword = 'Confirm Password is required';
                personalHasError = true;
            } else if (personalInfo.confirmPassword !== personalInfo.password) {
                perErrorObj.confirmPassword = "Confirm Password doesn't match";
                personalHasError = true;
            }
            // if (personalInfo.dob === '') {
            //     perErrorObj.dob = 'Date of Birth is required';
            //     personalHasError = true;
            // }
            if (personalInfo.country === '') {
                perErrorObj.country = 'Country is required';
                personalHasError = true;
            }
            if (personalHasError) {
                setPersonalError(perErrorObj);
                return;
            } else {
                setPersonalError(personalErrorObj);
            }
            setTabActive(tabActive + 1);
        } else if (tabActive == 2) {
            let additionalHasError = false;
            let addErrorObj = { ...additionalErrorObj };

            if (additionalInfo.address === '') {
                addErrorObj.address = 'Address is required';
                additionalHasError = true;
            }
            if (additionalInfo.city === '') {
                addErrorObj.city = 'City is required';
                additionalHasError = true;
            }
            if (additionalInfo.region === '') {
                addErrorObj.region = 'State/Region is required';
                additionalHasError = true;
            }
            if (additionalInfo.postalCode === '') {
                addErrorObj.postalCode = 'Postal Code is required';
                additionalHasError = true;
            }
            if (additionalInfo.question1 === '') {
                addErrorObj.question1 = 'Question is required';
                additionalHasError = true;
            }
            if (additionalInfo.answer1 === '') {
                addErrorObj.answer1 = 'Answer is required';
                additionalHasError = true;
            }
            if (additionalInfo.question2 === '') {
                addErrorObj.question2 = 'Question is required';
                additionalHasError = true;
            }
            if (additionalInfo.answer2 === '') {
                addErrorObj.answer2 = 'Answer is required';
                additionalHasError = true;
            }
            if (additionalHasError) {
                setAdditionalError(addErrorObj);
                return;
            } else {
                setAdditionalError(additionalErrorObj);
            }
            setTabActive(tabActive + 1);
        } else if (tabActive == 3) {
            let documentsHasError = false;
            let docErrorObj = { ...documentsErrorObj };

            if (documents.type === '') {
                docErrorObj.type = 'Document Type is required';
                documentsHasError = true;
            }
            if (imageUri === '' || imageUri == null) {
                docErrorObj.file = 'Document image is required';
                documentsHasError = true;
            }
            if (documents.issue === '') {
                docErrorObj.issue = 'Country of Issue is required';
                documentsHasError = true;
            }
            if (documents.residence === '') {
                docErrorObj.residence = 'Country of Residence is required';
                documentsHasError = true;
            }
            if (documents.issueDate === '') {
                docErrorObj.issueDate = 'Issue date is required';
                documentsHasError = true;
            }
            if (documents.expirationDate === '') {
                docErrorObj.expirationDate = 'Expiration date is required';
                documentsHasError = true;
            }
            if (documents.docNumber === '') {
                docErrorObj.docNumber = 'Document Number date is required';
                documentsHasError = true;
            }
            if (documentsHasError) {
                setDocumentsError(docErrorObj);
                return;
            } else {
                setDocumentsError(documentsErrorObj);
            }
            // console.log('documents.file...',documents.file);
            // return
            const registrationData = {
                full_name: personalInfo.name,
                email: personalInfo.email,
                phone_number: personalInfo.phone,
                password: personalInfo.password,
                conform_password: personalInfo.confirmPassword,
                dob: moment().format('YYYY-MM-DD'),
                country_id: personalInfo.country,
                address: additionalInfo.address,
                city: additionalInfo.city,
                state: additionalInfo.region,
                postal_code: additionalInfo.postalCode,
                security_question_one_id: additionalInfo.question1,
                answer_one: additionalInfo.answer1,
                security_question_two_id: additionalInfo.question2,
                answer_two: additionalInfo.answer2,
                document_type_id: documents.type,
                document_image: documents.file,
                country_issue: documents.issue,
                country_residence: documents.residence,
                issue_date: moment(documents.issueDate).format('YYYY-MM-DD'),
                expiration_date: moment(documents.expirationDate).format('YYYY-MM-DD'),
                document_number: documents.docNumber,
                firebase_token: personalInfo.deviceToken, // Replace with dynamic token if necessary
            };
            handleRegister(registrationData);
        }
    }

    const handleRegister = (registrationData) => {
        setIsLoading(true);
        dispatch(userRegisterCredentialsThunk(registrationData))
            .unwrap()
            .then((response) => {
                if (response.status == 200) {
                    navigation.replace('SuccessScreen');
                }
                setIsLoading(false);
            })
            .catch((error) => {
                setIsLoading(false);
                //console.error('Dispatch failed:...', error.message);
                errorMessage('Error', error.message);
            });

    };

    const onBackHandler = () => {
        if (tabActive == 1) {
            navigation.goBack();
        } else {
            setTabActive(tabActive - 1);
        }
        return true;
    }

    useFocusEffect(
        React.useCallback(() => {
            BackHandler.addEventListener("hardwareBackPress", onBackHandler);
            return () => BackHandler.removeEventListener("hardwareBackPress", onBackHandler);
        }, [tabActive]) // Only update if `tabActive` changes
    );

    const requestGalleryPermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                    {
                        title: "Gallery Access Permission",
                        message: "This app needs access to your photo gallery to select a profile picture.",
                        buttonNeutral: "Ask Me Later",
                        buttonNegative: "Cancel",
                        buttonPositive: "OK",
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        }
        return true; // No need to request permissions on iOS explicitly
    };

    const chooseImage = async () => {

        const hasPermission = await requestGalleryPermission();
        if (!hasPermission) {
            console.log('Gallery permission denied');
            return;
        }
        const options = {
            mediaType: 'photo',
            quality: 1,
        };

        // Open the gallery to choose an image
        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                console.log('ImagePicker Error: ', response.errorMessage);
            } else {
                const { uri, type, fileName } = response.assets[0];
                //console.log('file..', response.assets[0]);
                setDocuments({ ...documents, file: response.assets[0] })
                setImageUri(uri);
            }
        });
    };


    return (
        <View style={styles.container}>
            <HeaderBar
                title="Create an account"
                onBackHandler={() => onBackHandler()}
            />
            <View style={styles.tabContainer}>
                <View style={styles.tabBarContainer}>
                    <View style={styles.tabItem}>
                        <View style={[styles.tabNumber, { backgroundColor: tabActive == 1 ? '#880808' : '#8B939D' }]}>
                            <Text style={styles.tabNumberText}>1</Text>
                        </View>
                    </View>
                    <View style={styles.tabItemBar}></View>
                    <View style={styles.tabItem}>
                        <View style={[styles.tabNumber, { backgroundColor: tabActive == 2 ? '#880808' : '#8B939D' }]}>
                            <Text style={styles.tabNumberText}>2</Text>
                        </View>
                    </View>
                    <View style={styles.tabItemBar}></View>
                    <View style={styles.tabItem}>
                        <View style={[styles.tabNumber, { backgroundColor: tabActive == 3 ? '#880808' : '#8B939D' }]}>
                            <Text style={styles.tabNumberText}>3</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.tabTitleContainer}>
                    <View style={styles.tabTitleView}>
                        <Text style={[styles.tabTitleText, { color: tabActive == 1 ? '#880808' : '#8B939D' }]}>Personal Info</Text>
                    </View>
                    <View style={[styles.tabTitleView, { justifyContent: 'center' }]}>
                        <Text style={[styles.tabTitleText, { color: tabActive == 2 ? '#880808' : '#8B939D' }]}>Additional Info</Text>
                    </View>
                    <View style={[styles.tabTitleView, { justifyContent: 'flex-end' }]}>
                        <Text style={[styles.tabTitleText, { color: tabActive == 3 ? '#880808' : '#8B939D' }]}>Documents</Text>
                    </View>
                </View>
            </View>
            <ScrollView style={styles.tabContentContainer}>
                {tabActive == 1 ?
                    <View>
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
                            <Text style={styles.lableText}>Email ID <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Email Id"
                                placeholderTextColor="#8B939D"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                onChangeText={text => setPersonalInfo({ ...personalInfo, email: text })}
                                value={personalInfo.email} />
                            {personalError.email && <Text style={styles.errorText}>{personalError.email}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Phone Number <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Phone Number"
                                placeholderTextColor="#8B939D"
                                keyboardType="phone-pad"
                                onChangeText={text => setPersonalInfo({ ...personalInfo, phone: text })}
                                value={personalInfo.phone} />
                            {personalError.phone && <Text style={styles.errorText}>{personalError.phone}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Password <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="********"
                                placeholderTextColor="#8B939D"
                                secureTextEntry={true}
                                onChangeText={text => setPersonalInfo({ ...personalInfo, password: text })}
                                value={personalInfo.password} />
                            {personalError.password && <Text style={styles.errorText}>{personalError.password}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Confirm Password <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="********"
                                placeholderTextColor="#8B939D"
                                secureTextEntry={true}
                                onChangeText={text => setPersonalInfo({ ...personalInfo, confirmPassword: text })}
                                value={personalInfo.confirmPassword} />
                            {personalError.confirmPassword && <Text style={styles.errorText}>{personalError.confirmPassword}</Text>}
                        </View>
                        {/* <View style={styles.inputView}>
                            <Text style={styles.lableText}>Date of Birth <Text style={styles.textRed}>*</Text></Text>
                            <SelectDatePicker
                                value={personalInfo.dob}
                                onChangeHandler={(date) => setPersonalInfo({ ...personalInfo, dob: date })}
                                minimumDate={minDate}
                                maximumDate={maxDate}
                            />
                            {personalError.dob && <Text style={styles.errorText}>{personalError.dob}</Text>}
                        </View> */}
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Country <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select Country -"
                                data={countryList}
                                value={personalInfo.country}
                                search={true}
                                position="top"
                                onChangeHandler={(item) => setPersonalInfo({ ...personalInfo, country: item.value })}
                            />
                            {personalError.country && <Text style={styles.errorText}>{personalError.country}</Text>}
                        </View>
                    </View>
                    : null}
                {tabActive == 2 ?
                    <View>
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
                            <Text style={styles.lableText}>Security Question 1 <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select Question -"
                                data={questionListOneList}
                                value={additionalInfo.question1}
                                search={false}
                                position="auto"
                                onChangeHandler={(item) => setAdditionalInfo({ ...additionalInfo, question1: item.value, answer1: '' })}
                            />
                            {additionalError.question1 && <Text style={styles.errorText}>{additionalError.question1}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Answer <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Answer"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setAdditionalInfo({ ...additionalInfo, answer1: text })}
                                value={additionalInfo.answer1} />
                            {additionalError.answer1 && <Text style={styles.errorText}>{additionalError.answer1}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Security Question 2 <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select Question -"
                                data={questionListTwoList}
                                value={additionalInfo.question2}
                                search={false}
                                position="auto"
                                onChangeHandler={(item) => setAdditionalInfo({ ...additionalInfo, question2: item.value, answer2: '' })}
                            />
                            {additionalError.question2 && <Text style={styles.errorText}>{additionalError.question2}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Answer <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Answer"
                                placeholderTextColor="#8B939D"
                                onChangeText={text => setAdditionalInfo({ ...additionalInfo, answer2: text })}
                                value={additionalInfo.answer2} />
                            {additionalError.answer2 && <Text style={styles.errorText}>{additionalError.answer2}</Text>}
                        </View>
                    </View>
                    : null}
                {tabActive == 3 ?
                    <View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Document Type <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select -"
                                data={documentTypeList}
                                value={documents.type}
                                search={false}
                                position="auto"
                                onChangeHandler={(item) => setDocuments({ ...documents, type: item.value })}
                            />
                            {documentsError.type && <Text style={styles.errorText}>{documentsError.type}</Text>}
                        </View>
                        <View style={styles.uploadContainer}>
                            <Text style={styles.lableText}>Upload Document Image <Text style={styles.textRed}>*</Text></Text>
                            {imageUri ?
                                <View style={styles.uploadImgView}>
                                    <Image source={{ uri: imageUri }} style={styles.frameImg} />
                                    <TouchableOpacity
                                        onPress={() => {
                                            setImageUri(null);
                                            setDocuments({ ...documents, file: '' });
                                        }}
                                        style={styles.removeImg}>
                                        <AntIcon name="delete" size={20} color={'#000000'} />
                                    </TouchableOpacity>
                                </View>
                                :
                                <TouchableOpacity
                                    onPress={() => chooseImage()}
                                    style={styles.uploadImgView}>
                                    <Image
                                        source={appImages.frame}
                                        style={styles.frame}
                                    />
                                    <Text style={styles.uploadDocText}>Upload Document</Text>
                                </TouchableOpacity>
                            }
                            {documentsError.file && <Text style={styles.errorText}>{documentsError.file}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Country of Issue <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select -"
                                data={countryList}
                                value={documents.issue}
                                search={true}
                                position="top"
                                onChangeHandler={(item) => setDocuments({ ...documents, issue: item.value })}
                            />
                            {documentsError.issue && <Text style={styles.errorText}>{documentsError.issue}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Country of Residence <Text style={styles.textRed}>*</Text></Text>
                            <SelectDropdown
                                placeholder="- Select -"
                                data={countryList}
                                value={documents.residence}
                                search={true}
                                position="top"
                                onChangeHandler={(item) => setDocuments({ ...documents, residence: item.value })}
                            />
                            {documentsError.residence && <Text style={styles.errorText}>{documentsError.residence}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Issue Date <Text style={styles.textRed}>*</Text></Text>
                            <SelectDatePicker
                                value={documents.issueDate}
                                onChangeHandler={(date) => setDocuments({ ...documents, issueDate: date })}
                                minimumDate={''}
                                maximumDate={''}
                            />
                            {documentsError.issueDate && <Text style={styles.errorText}>{documentsError.issueDate}</Text>}
                        </View>
                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Expiration Date <Text style={styles.textRed}>*</Text></Text>
                            <SelectDatePicker
                                value={documents.expirationDate}
                                onChangeHandler={(date) => setDocuments({ ...documents, expirationDate: date })}
                                minimumDate={''}
                                maximumDate={''}
                            />
                            {documentsError.expirationDate && <Text style={styles.errorText}>{documentsError.expirationDate}</Text>}
                        </View>

                        <View style={styles.inputView}>
                            <Text style={styles.lableText}>Document Number <Text style={styles.textRed}>*</Text></Text>
                            <TextInput
                                style={styles.inputText}
                                placeholder="Number"
                                placeholderTextColor="#8B939D"
                                keyboardType="phone-pad"
                                onChangeText={text => setDocuments({ ...documents, docNumber: text })}
                                value={documents.docNumber} />
                            {documentsError.docNumber && <Text style={styles.errorText}>{documentsError.docNumber}</Text>}
                        </View>

                    </View>
                    : null}
                <View style={styles.saveBtnView}>
                    <TouchableOpacity
                        style={styles.saveBtn}
                        onPress={() => onNextHandler()}
                    ><Text style={styles.saveBtnText}>{tabActive == 3 ? "Submit" : "Save & Next"}</Text></TouchableOpacity>
                </View>
            </ScrollView>
            <GlobalLoading isLoading={isLoading} />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    headerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#880808',
        height: 64,
        paddingHorizontal: 16,
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 18,
        paddingLeft: 12,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    tabContainer: {
        paddingVertical: 20,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#DAE0EA',
    },
    tabBarContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 20,
    },
    tabItem: {
        //position: 'relative',
    },
    tabNumber: {
        width: 20,
        height: 20,
        //backgroundColor: '#8B939D',
        borderRadius: 50,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
    },
    tabItemBar: {
        flex: 1,
        height: 1,
        backgroundColor: '#8B939D'
    },
    tabTitleContainer: {
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'space-between',
    },
    tabTitleView: {
        flex: 1,
        flexDirection: 'row',
    },
    tabTitleText: {
        color: '#8B939D',
        fontSize: 12,
        paddingTop: 6,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    tabNumberText: {
        color: '#ffffff',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-SemiBold',
        marginTop: -2,
    },
    tabContentContainer: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 16,
        flexDirection: 'column',
    },
    saveBtnView: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-end',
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
    personalPickerBtn: {
        width: 50,  // Increase width for testing
        height: 48,
        flexDirection: 'row',
        justifyContent: 'center', // Horizontal centering in a row direction
        alignItems: 'center',     // Vertical centering
        position: 'absolute',
        top: 0,
        right: 0,
    },
    uploadContainer: {
        width: '100%',
        marginBottom: 16,
    },
    uploadImgView: {
        height: 160,
        borderWidth: 1,
        borderColor: '#DAE0EA',
        borderStyle: 'dashed',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff'
    },
    frame: {
        width: 30,
        height: 30,
    },
    uploadDocText: {
        textAlign: 'center',
        color: '#8B939D',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
        paddingTop: 5,
    },
    frameImg: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    removeImg: {
        position: 'absolute',
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        top: 0,
        right: 0,
    },
    errorText: {
        color: '#E1293B',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Regular',
    }

});

export default SignupScreen;