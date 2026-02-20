//import liraries
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, FlatList } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { appImages } from '../../theme/images.theme';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import MaterIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import TransactionCard from '../../components/TransactionCard';
import ImportantLinkCard from '../../components/ImportantLinkCard';
import ProfileSheet from '../../components/ProfileSheet';
import GlobalLoading from '../../components/GlobalLoading';
import { getDashboardDetailsThunk, changePictureThunk } from '../../redux/thunks/user.thunk';
import {
    errorMessage,
    successMessage
} from '../../services/toast.service';
import { getContactListThunk } from '../../redux/thunks/contact.thunk';
import { getDemoData, shouldUseDemoData } from '../../utils/demoData.util';

const linkData = [
    {
        id: 1,
        title: 'Transfer Money between account',
        description: 'Manage and track your funds effortlessly',
        image: appImages.status,
        bgimage: appImages.impLink1BG,
        bgColor: '#E7F3E7',
        brColor: '#AECFAE'
    },
    {
        id: 2,
        title: 'Manage Contact',
        description: 'Manage and track your funds effortlessly',
        image: appImages.linkContact,
        bgimage: appImages.impLink2BG,
        bgColor: '#E7F1F3',
        brColor: '#AAD3DB'
    },
    // {
    //     id: 3,
    //     title: 'Scan & Pay',
    //     description: 'Manage and track your funds effortlessly',
    //     image: appImages.sendMoney,
    // bgimage: appImages.impLink3BG,
    //     bgColor: '#ECE7F3',
    //     brColor: '#CFBAED'
    // },
    // {
    //     id: 4,
    //     title: 'Manage Request',
    //     description: 'Manage and track your funds effortlessly',
    //     image: appImages.funds,
    //     bgColor: '#FFFAE7',
    //     brColor: '#DFD6B4'
    // }
];

const DATA = [
    { name: 'Portfolio', icon: appImages.portfolio_icon, URL: 'PortfolioScreen' },
    { name: 'Transfers', icon: appImages.transfers_icon, URL: 'ContactListPage' },
    { name: 'Accounts', icon: appImages.accounts_icon, URL: 'ProfileScreen' },
    { name: 'Payments', icon: appImages.payments_icon, URL: 'ContactScreen' },
    { name: 'Requests', icon: appImages.requests_icon, URL: 'ManageRequestScreen' },
    { name: 'History', icon: appImages.history_icon, URL: 'TransactionScreen' },
    { name: 'Exchanges Rate', icon: appImages.exchange_rate_icon, URL: 'ExchangesRateScreen' },
    { name: 'Other Services', icon: appImages.other_services_icon, URL: 'OtherServicesScreen' }
];


const Home = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const userName = useSelector(state => state.userReducer.userDetails?.full_name) || getDemoData('user')?.full_name;
    const profilePic = useSelector(state => state.userReducer.userDetails?.profile_pic);
    const transactionList = useSelector(state => state.userReducer.transactionList) || (shouldUseDemoData() ? getDemoData('dashboard')?.transactionList : []);
    const recieveAmount = useSelector(state => state.userReducer.recieveAmount) || (shouldUseDemoData() ? getDemoData('dashboard')?.recieveAmount : '0.00');
    const sendAmount = useSelector(state => state.userReducer.sendAmount) || (shouldUseDemoData() ? getDemoData('dashboard')?.sendAmount : '0.00');
    const tk = useSelector(state => state.userReducer.token);
    const userDetails = useSelector(state => state.userReducer.userDetails) || (shouldUseDemoData() ? getDemoData('user') : null);

    const [loading, setLoading] = useState(false);
    const [isProfile, setIsProfile] = useState(false);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);

    useEffect(() => {
        console.log('tk =>', tk);
        // console.log('userDetails...', userDetails);
    }, []);
    useFocusEffect(
        useCallback(() => {
            fetchDashboardDetails();
            getContactList();
            return () => {
                //dispatch(removeCardList());
            };
        }, [fetchDashboardDetails, dispatch])
    );

        const getContactList = async () => {
            try {
                const response = await dispatch(getContactListThunk()).unwrap();
                if (response.status == 200) {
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

    const fetchDashboardDetails = async () => {
        try {
            setLoading(true);
            const response = await dispatch(getDashboardDetailsThunk(
                {
                    page: page,
                    limit: limit
                }
            )).unwrap();
        } catch (error) {
            // In demo mode, silently use demo data instead of showing error
            if (!shouldUseDemoData()) {
                errorMessage('Error', error.message || 'Failed to fetch dashboard details.');
            }
        } finally {
            setLoading(false);
        }
    };


    const onAllTransactionHandler = () => {
        navigation.navigate('TransactionScreen');
    }
  

    const onTransactionDetailsHandler = (item) => {
        navigation.navigate('TransactionDetailsScreen', { id: item.transaction_primary_id });
    }

    const onMoneyHandler = (type) => {
        navigation.navigate('ContactScreen', { type: type });
    }

    const onLinkHandler = (id) => {
        if (id === 1) {
            navigation.navigate('TransactionScreen'); //DocumentSrceen
        } else if (id === 2) {
            navigation.navigate('ContactScreen', { type: false });
        } else if (id === 3) {
            navigation.navigate('TransactionScreen');
        } else {
            navigation.navigate('ManageRequestScreen');
        }
    }

    const onProfileHandler = () => {
        setIsProfile(true);
    }

    const onUploadFileHandler = async (file) => {
        try {
            setLoading(true);
            const response = await dispatch(changePictureThunk({ profile_pic: file })).unwrap();
            if (response.status == 200) {
                console.log('response....', response);
                successMessage('success', response?.message);
                setIsProfile(false);
            }
        } catch (error) {
            errorMessage('Error', error.message || 'Failed to fetch dashboard details.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerContaner}>
                <View style={styles.headerProfileView}>
                    <TouchableOpacity
                        onPress={() => onProfileHandler()}
                    >
                        {profilePic ?
                            <ImageWithPlaceholder
                                source={{ uri: profilePic }}
                                placeholderSource={appImages.user}
                                style={styles}
                            />

                            : <Image
                                source={appImages.user}
                                resizeMode='cover'
                                style={styles.profileImg} />}

                    </TouchableOpacity>
                    <View>
                        <Text style={styles.welcomeText}>Welcome Back</Text>
                        <Text style={styles.uernameText}>{userName}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.paymentDetailsView}>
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

                <View style={styles.transferBtnGroup}>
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
                </View>
            </View>


            <View style={{ paddingHorizontal: 16, marginTop: 20, flex: 1, marginBottom: '-1%' }}>
                <View style={{}}>
                    <FlatList
                        data={DATA}
                        numColumns={3}
                        horizontal={false}
                        renderItem={({ item }) => <ItemCard item={item} />}
                        keyExtractor={(_, i) => i}
                        showsVerticalScrollIndicator={false}
                        columnWrapperStyle={styles.linkContainerFlat}
                        ListFooterComponent={() => (
                            <ScrollView style={{marginTop: '5%'}} >

                                <View style={styles.linkContainer}>
                                    <View>
                                        <Text style={styles.importactLinkText}>Important Links</Text>
                                    </View>
                                    <View style={styles.linkItemView}>
                                        {linkData.map((item, index) => {
                                            return (
                                                <ImportantLinkCard
                                                    key={index}
                                                    onPressHandler={() => onLinkHandler(item.id)}
                                                    image={item.image}
                                                    bgimage={item.bgimage}
                                                    title={item.title}
                                                    desc={item.description}
                                                    bgColor={item.bgColor}
                                                    borderColor={item.brColor}
                                                    idx={index}
                                                />
                                            );
                                        })}

                                    </View>
                                </View>

                                {transactionList && transactionList.length > 0 ?
                                    <View style={styles.resentTransationView}>
                                        <View style={styles.resentTransationHeader}>
                                            <View>
                                                <Text style={styles.recentTransactionText}>Recent Transaction</Text>
                                            </View>
                                            {transactionList.length > 4 ?
                                                <TouchableOpacity onPress={() => onAllTransactionHandler()}>
                                                    <Text style={styles.recentseeAllText}>See All</Text>
                                                </TouchableOpacity>
                                                : null}
                                        </View>

                                        <View>

                                            {transactionList && transactionList.map((item, index) => (
                                                <TouchableOpacity
                                                    onPress={() => onTransactionDetailsHandler(item)}
                                                    key={index}
                                                >
                                                    <TransactionCard
                                                        key={index}
                                                        name={item.payment_type == 'debit' ? item.con_full_name : item.user_full_name}
                                                        datetime={item.transaction_date}
                                                        image={appImages.user}
                                                        price={item.transfers_amount}
                                                        status={item.payment_type}
                                                        profileImg={item.payment_type == 'debit' ? item.profile_pic : item.user_profile_pic}
                                                        lastItem={transactionList.length - 1 === index}
                                                    />
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    </View>
                                    : null}



                            </ScrollView>
                        )}
                    />
                </View>
            </View>


            <GlobalLoading isLoading={loading} />
            <ProfileSheet
                modalVisible={isProfile}
                profileImg={profilePic}
                uploadProfile={(file) => onUploadFileHandler(file)}
                closeHandler={() => setIsProfile(false)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    headerContaner: {
        backgroundColor: '#880808',
        paddingHorizontal: 16,
        height: 156,
    },
    headerProfileView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 15,
    },
    profileImg: {
        width: 40,
        height: 40,
        marginRight: 16,
        borderRadius: 100,
    },
    welcomeText: {
        color: '#ffffff',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Regular',
    },
    uernameText: {
        color: '#ffffff',
        fontSize: 16,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    paymentDetailsView: {
        backgroundColor: '#ffffff',
        marginHorizontal: 16,
        padding: 14,
        borderRadius: 10,
        // Shadow properties for iOS
        shadowColor: '#000', // Shadow color
        shadowOffset: { width: 0, height: 2 }, // Offset for shadow
        shadowOpacity: 0.25, // Opacity of shadow
        shadowRadius: 3.84, // Blur radius
        // Elevation for Android
        elevation: 5,
        marginTop: -80,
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
    scrollViewContainer: {
        flex: 1,
        padding: 16,
    },
    resentTransationView: {
        width: '100%',
        backgroundColor: '#ffffff',
        padding: 12,
        paddingBottom: 0,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#EEF0F5',
        marginBottom: 16,
    },
    resentTransationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    recentTransactionText: {
        color: '#000000',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Bold',
    },
    recentseeAllText: {
        color: '#746868',
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Regular',
    },
    linkContainerFlat: {
        marginBottom: 10,
        backgroundColor: '#ffffff',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#EEF0F5',
    },
    linkContainer: {
        marginBottom: 20,
        backgroundColor: '#ffffff',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#EEF0F5',
    },
    importactLinkText: {
        color: '#000000',
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Bold',
        paddingBottom: 12,
    },
    linkItemView: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
    },
    tabIconStyle: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
        marginBottom: '18%'
    },
});

export default Home;


const ImageWithPlaceholder = ({ source, placeholderSource, style }) => {
    const [loading, setLoading] = useState(true);

    return (
        <View>
            {loading && (
                <Image
                    source={placeholderSource}
                    style={style.profileImg}
                    resizeMode="cover"
                />
            )}
            <Image
                source={source}
                style={style.profileImg}
                resizeMode="cover"
                onLoadEnd={() => setLoading(false)}
            />
        </View>
    );
};

const ItemCard = ({ item }) => {

    const navigation = useNavigation();
    const onNavigateHandler = (URL='TransactionScreen') => {
        navigation.navigate(URL);
    }

    return (
        <TouchableOpacity onPress={()=> onNavigateHandler(item.URL)} style={{ width: '30%', margin: 5, padding: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF4E4', borderRadius: 10 }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Image
                    source={item.icon}
                    style={styles.tabIconStyle}
                />
                <Text style={{ textAlign: 'center', color: '#180f02', fontWeight: 'bold', fontSize: 14 }}>{item.name}</Text>
            </View>
        </TouchableOpacity>
    )
}
