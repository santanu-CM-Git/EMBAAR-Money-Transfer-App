import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Platform,
    PermissionsAndroid,
    Alert,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
    TextInput,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Contacts from 'react-native-contacts';
import { openSettings } from 'react-native-permissions';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import HeaderBar from '../../components/HeaderBar';
import { useSelector } from 'react-redux';

const { width, height } = Dimensions.get('window');

const ContactListPage = (props) => {
    const params = props.route?.params;

    const [contacts, setContacts] = useState([]);
    const [filteredContacts, setFilteredContacts] = useState([]); // State for filtered contacts
    const [searchQuery, setSearchQuery] = useState(''); // State for search input
    const [hasPermission, setHasPermission] = useState(null); // null: not checked, false: denied, true: granted
    const scale = useSharedValue(1); // For button animation
    const navigation = useNavigation();
    const contactList = useSelector((state) => state.contactReducer.contactList);

    useEffect(() => {
        checkContactsPermission();
    }, []);

    // Recheck permissions when the screen is focused
    useFocusEffect(
        useCallback(() => {
            checkContactsPermission();
        }, [])
    );

    // Filter contacts whenever searchQuery or contacts change
    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredContacts(contacts);
        } else {
            const query = searchQuery.toLowerCase().trim();
            const filtered = contacts.filter(
                (contact) =>
                    (contact.givenName?.toLowerCase() || '').includes(query) ||
                    (contact.familyName?.toLowerCase() || '').includes(query) ||
                    (contact.phoneNumbers[0]?.number || '')
                        .toLowerCase()
                        .replace(/\s+/g, '')
                        .includes(query)
            );
            setFilteredContacts(filtered);
        }
    }, [searchQuery, contacts]);

    const checkContactsPermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.check(
                    PermissionsAndroid.PERMISSIONS.READ_CONTACTS
                );
                setHasPermission(granted);
                if (granted) {
                    getContacts();
                }
            } catch (error) {
                console.warn('Android permission check error:', error);
                setHasPermission(false);
            }
        } else {
            try {
                const permission = await Contacts.checkPermission();
                console.log('iOS permission status:', permission);
                const isAuthorized = permission === 'authorized';
                setHasPermission(isAuthorized);
                if (isAuthorized) {
                    getContacts();
                }
            } catch (error) {
                console.warn('iOS permission check error:', error);
                setHasPermission(false);
            }
        }
    };

    const requestContactsPermission = async () => {
        scale.value = withSpring(0.95, {}, () => {
            scale.value = withSpring(1);
        });

        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
                    {
                        title: 'Contacts Permission',
                        message: 'This app needs access to your contacts to display them in the app.',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    }
                );
                const isGranted = granted === PermissionsAndroid.RESULTS.GRANTED;
                setHasPermission(isGranted);
                if (isGranted) {
                    getContacts();
                } else {
                    showSettingsAlert();
                }
            } catch (error) {
                console.warn('Android permission request error:', error);
                setHasPermission(false);
                showSettingsAlert();
            }
        } else {
            try {
                const permission = await Contacts.requestPermission();
                console.log('iOS permission request result:', permission);
                const isAuthorized = permission === 'authorized';
                setHasPermission(isAuthorized);
                if (isAuthorized) {
                    getContacts();
                } else {
                    showSettingsAlert();
                }
            } catch (error) {
                console.warn('iOS permission request error:', error);
                setHasPermission(false);
                showSettingsAlert();
            }
        }
    };

    const showSettingsAlert = () => {
        Alert.alert(
            'Permission Denied',
            'Please enable contacts access in settings to view your contacts.',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Open Settings',
                    onPress: () =>
                        openSettings().catch((error) =>
                            console.warn('Cannot open settings:', error)
                        ),
                },
            ],
            { cancelable: true }
        );
    };

    const getContacts = async () => {
        try {
            const contactList = await Contacts.getAll();
            setContacts(contactList);
            setFilteredContacts(contactList); // Initialize filtered contacts
        } catch (error) {
            console.error('Error fetching contacts:', error);
            Alert.alert('Error', 'Failed to fetch contacts.');
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.contactContainer}>
            <View style={styles.contactContent}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {item.givenName ? item.givenName[0].toUpperCase() : '?'}
                    </Text>
                </View>
                <View style={styles.contactInfo}>
                    <Text
                        style={styles.contactName}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                    >
                        {item.givenName || 'Unknown'} {item.familyName || ''}
                    </Text>
                    {item.phoneNumbers.length > 0 && (
                        <Text
                            style={styles.contactPhone}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {item.phoneNumbers[0].number}
                        </Text>
                    )}
                </View>
                {contactList.findIndex(
                    (_) =>
                        _.phone_number ===
                        (item.phoneNumbers[0]?.number || '').replace(/[^0-9]/g, '')
                ) === -1 ? (
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => {
                            navigation.navigate('CreateContactScreen', {
                                phone: item.phoneNumbers[0]?.number,
                                name: `${item.givenName || 'Unknown'} ${item.familyName || ''}`,
                            });
                        }}
                    >
                        <Text style={styles.addIcon}>＋</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        style={[styles.addButton, { backgroundColor: '#000' }]}
                        onPress={() => {
                            if (params?.type) {
                                navigation.navigate('RequestMoneyScreen', {
                                    data: contactList.find(
                                        (_) =>
                                            _.phone_number ===
                                            (item.phoneNumbers[0]?.number || '').replace(/[^0-9]/g, '')
                                    ),
                                });
                            } else {
                                navigation.navigate('PaymentScreen', {
                                    data: contactList.find(
                                        (_) =>
                                            _.phone_number ===
                                            (item.phoneNumbers[0]?.number || '').replace(/[^0-9]/g, '')
                                    ),
                                });
                            }
                        }}
                    >
                        <Icon name="wallet" size={20} color="#fff" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <SafeAreaView style={styles.container}>
            <HeaderBar
                title="My Contacts"
                onBackHandler={() => navigation.goBack()}
                onNextHandler={() => { }}
            />
            {hasPermission === false || hasPermission === null ? (
                <View style={styles.permissionContainer}>
                    <Icon name="contacts" size={width * 0.15} color="#880808" />
                    <Text style={styles.permissionText}>
                        To continue, we need access to your contacts to display them. We’ll also check if this phone number is already associated with an existing account.
                    </Text>
                    <TouchableOpacity
                        onPress={requestContactsPermission}
                        style={styles.button}
                    >
                        <Text style={styles.buttonText}>Continue</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.listContainer}>
                    <View style={styles.searchContainer}>
                        <Icon
                            name="search"
                            size={width * 0.06}
                            color="#666"
                            style={styles.searchIcon}
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search contacts..."
                            placeholderTextColor="#999"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>
                    <FlatList
                        data={filteredContacts} // Use filtered contacts
                        renderItem={renderItem}
                        keyExtractor={(item) => item.recordID}
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Icon
                                    name="contacts"
                                    size={width * 0.15}
                                    color="#880808"
                                />
                                <Text style={styles.emptyText}>
                                    {searchQuery
                                        ? 'No contacts match your search.'
                                        : 'No contacts found.'}
                                </Text>
                            </View>
                        }
                        contentContainerStyle={styles.listContent}
                    />
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    listContainer: {
        flex: 1,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: width * 0.05,
        marginVertical: height * 0.015,
        borderRadius: 12,
        paddingHorizontal: width * 0.03,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    searchIcon: {
        marginRight: width * 0.02,
    },
    searchInput: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#333',
        paddingVertical: height * 0.015,
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: width * 0.06,
        paddingVertical: height * 0.03,
    },
    permissionText: {
        fontSize: width * 0.045,
        color: '#333',
        textAlign: 'center',
        marginVertical: height * 0.03,
        lineHeight: width * 0.06,
        paddingHorizontal: width * 0.04,
    },
    button: {
        borderRadius: 30,
        overflow: 'visible',
        backgroundColor: '#880808',
        padding: 15,
    },
    buttonText: {
        fontSize: width * 0.042,
        color: '#fff',
        fontWeight: '600',
        textAlign: 'center',
    },
    listContent: {
        paddingHorizontal: width * 0.05,
        paddingVertical: height * 0.02,
        flexGrow: 1,
    },
    contactContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: width * 0.04,
        marginVertical: height * 0.008,
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1.5 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        minHeight: height * 0.08,
        flex: 1,
        backgroundColor: '#fff',
    },
    contactContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatar: {
        width: width * 0.11,
        height: width * 0.11,
        borderRadius: width * 0.055,
        backgroundColor: '#880808',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: width * 0.035,
    },
    avatarText: {
        fontSize: width * 0.055,
        color: '#fff',
        fontWeight: '700',
    },
    contactInfo: {
        flex: 1,
        flexShrink: 1,
    },
    contactName: {
        fontSize: width * 0.042,
        fontWeight: '600',
        color: '#333',
    },
    contactPhone: {
        fontSize: width * 0.035,
        color: '#666',
        marginTop: height * 0.005,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: height * 0.06,
    },
    emptyText: {
        fontSize: width * 0.04,
        color: '#666',
        textAlign: 'center',
        marginTop: height * 0.025,
    },
    addButton: {
        padding: 8,
        backgroundColor: '#880808',
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addIcon: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default ContactListPage;