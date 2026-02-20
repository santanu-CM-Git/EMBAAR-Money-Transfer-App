import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TurboModuleRegistry, SafeAreaView } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import HTMLView from 'react-native-htmlview';
import HeaderBar from '../../components/HeaderBar';
import { getPortfolioDetailsThunk, getPrivacyPolicyDetailsThunk } from '../../redux/thunks/master.thunk';
import GlobalLoading from '../../components/GlobalLoading';
import WebView from 'react-native-webview';
import Config from 'react-native-config';

const OtherServicesScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const [isLoading, setIsLoading] = useState(false);



    const onBackHandler = () => {
        navigation.goBack();
    }

    return (

        <SafeAreaView style={styles.container}>
            <HeaderBar
                title="Other Services"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <WebView
                source={{ uri: `${Config.OTHER_SERVICES}` }}
                onLoadStart={() => setIsLoading(true)}
                onLoadEnd={() => setIsLoading(false)}
                style={{backgroundColor: 'rgba(233,236,239, 1)'}}
            />
            <GlobalLoading isLoading={isLoading} />
        </SafeAreaView>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(233,236,239, 1)',
        zIndex: 1,
    },
});


export default OtherServicesScreen;
