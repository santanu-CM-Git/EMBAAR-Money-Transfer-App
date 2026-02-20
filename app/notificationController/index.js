import React, { useEffect } from 'react';
import { PermissionsAndroid, Platform, Alert } from 'react-native';
import PushNotification from 'react-native-push-notification';
import messaging from '@react-native-firebase/messaging';
import PushNotificationIOS from '@react-native-community/push-notification-ios';


const LocalNotification = () => {
    const key = Date.now().toString();

    if (Platform.OS === 'android') {
        PushNotification.createChannel(
            {
                channelId: key, // (required)
                channelName: "Local message", // (required)
                channelDescription: "Notification for Local message",
                importance: 4, // (optional)
                vibrate: true, // (optional)
            },
            (created) => console.log(`createChannel returned '${created}'`)
        );
    }

};

// Remote (Firebase) Notification Handler
const RemoteNotification = () => {

    useEffect(() => {
        // Request permissions for push notifications on iOS
        if (Platform.OS === 'ios') {
            messaging()
                .requestPermission()
                .then((authStatus) => {
                    const enabled =
                        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
                        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
                    if (enabled) {
                        console.log('Notification permission enabled');
                    }
                });
        }

        // Get the device token for FCM
        messaging()
            .getToken()
            .then((token) => {
                console.log('FCM Token:', token);
            });

        // Handle foreground push notifications
        const unsubscribeOnNotification = messaging().onMessage(async (remoteMessage) => {
            // Alert.alert('New Notification!', remoteMessage.notification.body);

            // Create a unique channel for each notification type
            const channelId = Date.now().toString();
            PushNotification.createChannel(
                {
                    channelId, // Unique channel ID for each notification
                    channelName: "remote message",
                    channelDescription: "Notification for remote message",
                    importance: 4,
                    vibrate: true,
                },
                (created) => console.log(`createChannel returned '${created}'`)
            );

            PushNotification.localNotification({
                channelId, // The channel ID from createChannel
                title: remoteMessage.notification.title,
                message: remoteMessage.notification.body,
            });
        });

        // Handle background push notifications
        const unsubscribeOnNotificationOpenedApp = messaging().onNotificationOpenedApp(
            (remoteMessage) => {
                Alert.alert('Notification Opened!', remoteMessage.notification.body);
            }
        );

        // Handle the notification if the app is opened from a terminated state
        messaging()
            .getInitialNotification()
            .then((remoteMessage) => {
                if (remoteMessage) {
                    Alert.alert('Notification launched app', remoteMessage.notification.body);
                }
            });

        return () => {
            unsubscribeOnNotification();
            unsubscribeOnNotificationOpenedApp();
        };
    }, []);

    return null;
};

const onRemoteNotification = (notification) => {
    const isClicked = notification.getData().userInteraction === 1;

    if (isClicked) {
        // Navigate user to another screen
    } else {
        // Do something else with push notification
    }
    // Use the appropriate result based on what you needed to do for this notification
    const result = PushNotificationIOS.FetchResult.NoData;
    notification.finish(result);
};

const AppNotifications = () => {
    useEffect(() => {
        // Initialize local notification
        LocalNotification();
    }, []);

    useEffect(() => {
        const type = 'notification';
        if (Platform.OS === 'ios') {
            PushNotificationIOS.addEventListener(type, onRemoteNotification);
        }
        return () => {
            if (Platform.OS === 'ios') { PushNotificationIOS.removeEventListener(type); }
        };
    });

    return (
        <>
            <RemoteNotification />
        </>
    );
};

export default AppNotifications;
