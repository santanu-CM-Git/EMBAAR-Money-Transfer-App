import React, { Component } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';

const ImportantLinkCard = (props) => {
    return (
        <TouchableOpacity
            onPress={() => props.onPressHandler()}
            style={[styles.container, {  borderColor: props.borderColor }]}>
            <ImageBackground 
            source={props.bgimage}
            style={{width: '100%', height: '100%',}}
            >
            <View style={{ padding: 12, flexDirection: props.idx % 2 === 0 ? 'row' : 'row-reverse', }}>
                <View style={{ justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row', gap: 15, width: '60%', marginTop: 10}}>
                    <View style={styles.cardImgView}>
                        <Image
                            source={props.image}
                            style={styles.cardImg}
                        />
                    </View>
                    <View style={{flex: 1}}>
                        <Text style={[styles.title]}>{props.title}</Text>
                        <Text style={styles.subtitle}>{props.desc}</Text>
                    </View>
                </View>
            </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderWidth: 0,
        // padding: 12,
        borderRadius: 10,
        height: 132,
        overflow: 'hidden'
    },
    cardImgView: {
        width: 40,
        height: 40,
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
        marginBottom: 12,
    },
    cardImg: {
        width: 24,
        height: 24
    },
    title: {
        color: '#000000',
        fontSize: 16,
        fontFamily: 'PlusJakartaSans-Bold',
        marginBottom: 8,
    },
    subtitle: {
        color: '#5B5B5B',
        fontSize: 12,
        lineHeight: 14,
        letterSpacing: 0.1,
        fontFamily: 'PlusJakartaSans-Regular',
    }
});

export default ImportantLinkCard;
