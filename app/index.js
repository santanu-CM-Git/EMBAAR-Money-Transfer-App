import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, StatusBar, StyleSheet, Alert } from 'react-native';
import { NavigationContainer, Theme } from '@react-navigation/native';
import FlashMessage from 'react-native-flash-message';
import NetInfo from '@react-native-community/netinfo';
import NoInternet from './components/NoInternet';
import Navigation from './navigation';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import messaging from '@react-native-firebase/messaging';
import RemoteNotification from './notificationController';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';


const App = () => {
    const [isInternetAvailable, setIsInternetAvailable] = useState(true);
  

    async function requestUserPermission() {
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;
      
        if (enabled) {
          console.log('Authorization status:', authStatus);
        }
      }

    useEffect(() => {
        requestUserPermission();
        const unsubscribe = NetInfo.addEventListener(state => {
            setIsInternetAvailable(state.isConnected);
        });
        return () => {
            unsubscribe();
        };
    }, []);

    return (
        <>
        <SafeAreaProvider>
        <CustomStatusBar backgroundColor={'#880808'} barStyle={'light-content'} />
        <SafeAreaView style={styles.container}>
            <NoInternet isInternetAvailable={isInternetAvailable} />
            <Provider store={store}>
                <NavigationContainer>
                      <RemoteNotification />
                    <Navigation />
                </NavigationContainer>
                <FlashMessage position="top" />
            </Provider>
        </SafeAreaView>
        </SafeAreaProvider>
        </>
    );
};


const CustomStatusBar = ({backgroundColor, barStyle}) => {
    const insets = useSafeAreaInsets();
    return (
      <View style={{height: insets.top, backgroundColor}}>
        <StatusBar
          animated={true}
          barStyle={barStyle}
          backgroundColor={backgroundColor}
        />
      </View>
    );
  };


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default App;
