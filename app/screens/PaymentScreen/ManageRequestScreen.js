import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, ActivityIndicator, TextInput, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { appImages } from '../../theme/images.theme';
import FeatherIcon from 'react-native-vector-icons/Feather';
import HeaderBar from '../../components/HeaderBar';
import RequestCard from '../../components/RequestCard';
import GlobalLoading from '../../components/GlobalLoading';
import { getRequestMoneyListThunk, searchRequestMoneysListThunk } from '../../redux/thunks/payment.thunk';
import { removeRequestList } from '../../redux/slice/payment.slice';
import {
    errorMessage,
    successMessage
} from '../../services/toast.service';



const ManageRequestScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const transactionList = useSelector(state => state.paymentReducer.requestList);
    const totalRecord = useSelector(state => state.paymentReducer.totalRequestRecord);

    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [filter, setFilter] = useState(false);
    const [limit, setLimit] = useState(10);

    useEffect(() => {
        fetchTransactionList();
        // return () => {
        //     dispatch(removeRequestList());
        // };
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (search) {
                try {
                    setIsLoading(true);
                    const response = await dispatch(searchRequestMoneysListThunk({
                        page: 1,  // Increment page for next set of data
                        limit: limit,
                        search: search,
                        filter: filter ? 'asc' : 'desc',
                    })).unwrap();
                    if (response.status = 200) {
                        setPage(1);
                    }
                } catch (error) {
                    console.log('Failed to fetch card list:', error);
                    const errorMessageText = error?.message || 'An unknown error occurred.';

                    errorMessage('Error', errorMessageText);
                } finally {
                    setIsLoading(false);
                }
            }
        }, 1000);

        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    const handleLoadMore = useCallback(async () => {
        if (transactionList.length >= totalRecord || loadingMore) return;
        setLoadingMore(true);
        try {
            const response = await dispatch(getRequestMoneyListThunk({
                page: page + 1,
                limit: limit,
                search: search,
                filter: filter ? 'asc' : 'desc',
            })).unwrap();

            if (response.status === 200) {
                setPage(prevPage => prevPage + 1);
            }
        } catch (error) {
            console.log('Failed to load more transactions:', error);
            errorMessage('Error', error?.message || 'An unknown error occurred.');
        } finally {
            setLoadingMore(false);
        }
    }, [loadingMore, page]);


    const fetchTransactionList = async () => {
        setIsLoading(true);
        try {
            const response = await dispatch(
                getRequestMoneyListThunk({
                    page: page,
                    limit: limit,
                    search: search,
                    filter: filter ? 'asc' : 'desc',
                })
            ).unwrap();
            if (response.status === 200) {
                setIsLoading(false);
            }
            // console.log(response);
            
        } catch (error) {
            setIsLoading(false);
            console.log('Failed card list:', error);
            const errorMsg = error.message || 'An unknown error occurred';
            errorMessage('Error', errorMsg);
        }
    };


    const onSearchHandler = (text) => {
        setSearch(text);
    };

    const onTransactionDetailsHandler = (item) => {
        navigation.navigate('TransactionDetailsScreen', { id: item.transaction_primary_id, type: 'Requested' });
    }

    const sortingHandler = async (sort) => {
        setFilter(sort);
        setIsLoading(true);
        try {
            const response = await dispatch(
                getRequestMoneyListThunk({
                    page: page,
                    limit: limit,
                    search: search,
                    filter: sort ? 'asc' : 'desc',
                })
            ).unwrap();
            if (response.status === 200) {
                setIsLoading(false);
            }
        } catch (error) {
            setIsLoading(false);
            console.log('Failed card list:', error);
            const errorMsg = error.message || 'An unknown error occurred';
            errorMessage('Error', errorMsg);
        }
    };

    const onBackHandler = () => {
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <HeaderBar
                title="Manage Request"
                onBackHandler={() => onBackHandler()}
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
                        onChangeText={text => onSearchHandler(text)}
                        value={search} />
                </View>
                <View style={styles.resentHeaderBar}>
                    <Text style={styles.resetTitle}>Recent Request</Text>
                    <TouchableOpacity
                        onPress={() => sortingHandler(!filter)}
                        style={styles.filterBtn}>
                        <Text style={styles.filterText}>Sort</Text>
                        <Image
                            source={appImages.filter}
                            style={[styles.filterIcon, {
                                transform: [
                                    { rotate: filter ? '180deg' : '0deg' }  // Rotate based on filter state
                                ]
                            }]}
                        />
                    </TouchableOpacity>
                </View>
                <View style={styles.listView}>
                    <FlatList
                        data={transactionList}
                        renderItem={({ item, index }) => (
                            <TouchableOpacity
                                onPress={() => onTransactionDetailsHandler(item)}
                                key={index}
                            >
                                <RequestCard
                                    key={index}
                                    data={item}
                                    lastItem={transactionList.length - 1 === index}
                                />
                            </TouchableOpacity>
                        )}
                        keyExtractor={(item, index) => {
                            return item.transactions_id ? item.transactions_id.toString() : `fallback-key-${index}`;
                        }}
                        showsVerticalScrollIndicator={false}
                        refreshing={refreshing}
                        onRefresh={() => { }}
                        onEndReachedThreshold={0.5}
                        onEndReached={handleLoadMore}
                        ListFooterComponent={
                            loadingMore && <ActivityIndicator size="large" color="#8B939D" />
                        }
                        ListEmptyComponent={
                            <View style={styles.nodataContainer}>
                                <Text style={styles.nodataText}>No Data Found</Text>
                            </View>
                        }
                    />
                </View>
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
    contactContainer: {
        flex: 1,
        paddingHorizontal: 16,
        marginTop: 24,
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
    inputText: {
        flex: 1,
        color: "#8B939D",
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    filterIcon: {
        width: 16,
        height: 16,
        resizeMode: 'contain'
    },
    resentHeaderBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
    },
    resetTitle: {
        color: '#000000',
        fontSize: 15,
        lineHeight: 22,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    filterBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F6F8FA',
        borderWidth: 1,
        borderColor: '#DAE0EA',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 50,
    },
    filterText: {
        color: '#000000',
        fontSize: 12,
        lineHeight: 16,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    listView: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginTop: 8,
        marginBottom: 100,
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

export default ManageRequestScreen;
