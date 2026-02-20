import React, { useState, useRef, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Image
} from 'react-native';
import { appImages } from '../../theme/images.theme';
const SplashScreen = () => {


    return (
        <View style={styles.container}>

            <Image
                source={appImages.logo}
                style={styles.logo}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 254,
        height: 215,
        flexShrink: 0,
        marginBottom: 70,
        resizeMode: 'contain'
    },
});
export default SplashScreen;