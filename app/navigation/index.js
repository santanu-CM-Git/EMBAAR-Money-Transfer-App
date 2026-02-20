import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AuthNavigation from './AuthNavigation';
import UserNavigation from './UserNavigation';
import SplashScreen from '../screens/SplashScreen';
import { getUserAuthTokenFromLSThunk, checkUserTokenThunk } from '../redux/thunks/user.thunk';
import { setUserAuthStatus } from '../redux/slice/user.slice';
import { getBannerThunk } from '../redux/thunks/master.thunk';

const Navigation = () => {
    const dispatch = useDispatch();
    const userAuthStatus = useSelector(state => state.userReducer.userAuthStatus);
    const userTokenLoadingStatus = useSelector(state => state.userReducer.userTokenLoadingFromLS);

    useEffect(() => {
        dispatch(getUserAuthTokenFromLSThunk());
        dispatch(getBannerThunk()).unwrap();
    }, [dispatch]);

    // useEffect(() => {
    //     if (userAuthStatus === 'UN_AUTHORIZED' || userAuthStatus === 'AUTHORIZED') {
    //         SplashScreen.hide();
    //     }
    // }, [userAuthStatus]);


    useEffect(() => {
        if (userTokenLoadingStatus === 'SUCCESS') {
            dispatch(checkUserTokenThunk());
        } else if (userTokenLoadingStatus === 'ERROR') {
            dispatch(setUserAuthStatus('UN_AUTHORIZED'));
        }
    }, [userTokenLoadingStatus, dispatch]);

    if (userAuthStatus === 'PENDING') {
        return <SplashScreen />;
    } else if (userAuthStatus === 'UN_AUTHORIZED') {
        return <AuthNavigation />;
    } else if (userAuthStatus === 'AUTHORIZED') {
        return <UserNavigation />;
    }
};

export default Navigation;
