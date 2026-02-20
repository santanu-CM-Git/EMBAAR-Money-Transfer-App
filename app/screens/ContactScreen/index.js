import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, FlatList, Dimensions } from 'react-native';
import { useNavigation, useFocusEffect, useNavigationState } from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import ContactCard from '../../components/ContactCard';
import HeaderBar from '../../components/HeaderBar';
import { useDispatch, useSelector } from 'react-redux';
import { errorMessage, successMessage, loadingMessage } from '../../services/toast.service';
import GlobalLoading from '../../components/GlobalLoading';
import { removeCardList } from '../../redux/slice/contact.slice';
import { getContactListThunk, searchContactThunk } from '../../redux/thunks/contact.thunk';
import { getDemoData, shouldUseDemoData } from '../../utils/demoData.util';

const { width, height } = Dimensions.get('window');

const ContactScreen = ({ route }) => {

    const { type } = route.params ?? { type: false };

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const navigationState = useNavigationState((state) => state);
    const prevRouteKey = useRef(null);

    const contactListRedux = useSelector(state => state.contactReducer.contactList);
    const contactList = contactListRedux && contactListRedux.length > 0 
        ? contactListRedux 
        : (shouldUseDemoData() ? getDemoData('contacts') : []);

    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);

    useFocusEffect(
        useCallback(() => {
            const currentRoute = navigationState.routes[navigationState.index];
            const isBackNavigation = prevRouteKey.current === currentRoute.key;
            prevRouteKey.current = currentRoute.key;
            if (!isBackNavigation) {
                getContactList();
                setSearch('');
            }

            return () => {
                dispatch(removeCardList());
            };
        }, [navigationState])
    );

    useEffect(() => {
        const delaySearch = setTimeout(async () => {
            if (search) {
                setLoading(true);
                try {
                    const response = await dispatch(searchContactThunk({ search: search })).unwrap();
                } catch (error) {
                    setLoading(false);
                    // In demo mode, silently use demo data instead of showing error
                    if (!shouldUseDemoData()) {
                        const errorMessageText = error?.message || 'An unknown error occurred.';
                        errorMessage('Error', errorMessageText);
                    }
                } finally {
                    setLoading(false);
                }
            }
        }, 1000); // 1 second debounce delay

        return () => clearTimeout(delaySearch); // Cleanup timeout when search term changes or component unmounts
    }, [search]);


    const getContactList = async () => {
        setLoading(true);
        try {
            const response = await dispatch(getContactListThunk()).unwrap();
            if (response.status == 200) {
                setLoading(false);
            }
            } catch (error) {
                setLoading(false);
                // In demo mode, silently use demo data instead of showing error
                if (!shouldUseDemoData()) {
                    const errorMessageText = error?.message || 'An unknown error occurred.';
                    errorMessage('Error', errorMessageText);
                }
            }
    };


    const onCreateHandler = () => {
        navigation.navigate('ContactListPage', {type});
        //navigation.navigate('CheckoutScreen');
    }

    const onContactHandler = (item) => {
        if (type) {
            navigation.navigate('RequestMoneyScreen', { data: item });
        } else {
            navigation.navigate('PaymentScreen', { data: item });
        }
    }

    const onBackHandler = () => {
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <HeaderBar
                title="Contacts"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <View style={styles.contactContainer}>
                <View style={styles.searchView}>
                    <View style={styles.searchIconView}>
                        <FeatherIcon name="search" size={20} color={'#8B939D'} />
                    </View>
                    <TextInput
                        style={styles.inputText}
                        placeholder="Number,email,phone number"
                        placeholderTextColor="#8B939D"
                        onChangeText={text => setSearch(text)}
                        value={search} />
                </View>
                <View style={styles.myContactView}>
                    {/* <Text style={styles.myContactTitle}>My Contacts</Text> */}
                    <View>
                        {/* {console.log('contactList...',contactList)} */}
                        <FlatList
                            data={contactList}
                            keyExtractor={(item, index) => item.id ? item.id.toString() : `key-${index}`} // Unique key for each item
                            renderItem={({ item, index }) => (
                                <TouchableOpacity onPress={() => onContactHandler(item)}>
                                    <ContactCard
                                        data={item}
                                        lastItem={contactList.length - 1 === index}
                                    />
                                </TouchableOpacity>
                            )}
                            ListEmptyComponent={ // This component renders when the data array is empty
                                <View style={styles.nodataContainer}>
                                    <Text style={styles.nodataText}>No contacts found.</Text>
                                </View>
                            }
                            style={{}}
                            showsVerticalScrollIndicator={false}
                        />

                    </View>
                </View>
            </View>
            <View style={styles.saveBtnView}>
                <TouchableOpacity
                    style={styles.saveBtn}
                    onPress={() => onCreateHandler()}
                ><Text style={styles.saveBtnText}>Create a Contact</Text></TouchableOpacity>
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
    contactContainer: {
        paddingTop: 16,
        paddingHorizontal: 16,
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
    inputText: {
        flex: 1,
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
        color: '#8B939D'
    },
    searchView: {
        flexDirection: 'row',
        alignContent: 'center',
        height: 48,
        borderColor: '#DAE0EA',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderRadius: 50,
        paddingHorizontal: 16,
    },
    searchIconView: {
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 4,
    },
    myContactView: {
        padding: 20,
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
        backgroundColor: '#ffffff',
        marginTop: 16,
        minHeight: height/1.75,
    },
    myContactTitle: {
        color: '#000000',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Bold',
        marginBottom: 16,
    },
    nodataContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 100
    },
    nodataText: {
        fontSize: 13,
        color: '#8B939D',
        fontFamily: 'PlusJakartaSans-Bold',
    }
});

export default ContactScreen;
