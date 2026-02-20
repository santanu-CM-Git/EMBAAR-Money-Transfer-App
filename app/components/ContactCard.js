//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';



// create a component
const ContactCard = (props) => {

    const getFirstLetters = (fullName) => {
        if (!fullName || typeof fullName !== 'string') {
            return '';
        }
        const nameParts = fullName.trim().split(' ');
        const firstLetter = nameParts[0]?.charAt(0).toUpperCase() || '';
        const lastLetter = nameParts.length > 1 ? nameParts[1].charAt(0).toUpperCase() : '';
    
        const initials = `${firstLetter}${lastLetter}`.trim();
        return initials;
    };

    const getRandomColor = () => {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    };

    return (
        <View style={[styles.container, props.lastItem ? styles.lastItemStyle : null]}>
            <View style={[styles.profileView, { backgroundColor: getRandomColor() }]}>
                <Text style={styles.profileText}>{getFirstLetters(props.data?.full_name)}</Text>
            </View>
            <View style={styles.userContentView}>
                <Text style={styles.userNameText}>{props.data?.full_name}</Text>
                <View style={styles.userDetails}>
                    <Text style={styles.userDetailsText}>{props.data?.phone_number}</Text>
                    <View style={styles.dotView}></View>
                    <Text style={styles.userDetailsText}>{props.data?.email}</Text>
                </View>
            </View>
        </View>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderStyle:'dashed',
        marginBottom:16,
        borderColor:'#E3E3E3',
    },
    lastItemStyle:{
        borderColor:'#ffffff',
        paddingBottom:0,
        marginBottom:0,
    },
    profileView: {
        width: 44,
        height: 44,
        backgroundColor: 'gray',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
    },
    profileText: {
        color: '#ffffff',
        fontSize: 16,
        fontFamily: 'PlusJakartaSans-SemiBold',
        lineHeight:21,
    },
    userContentView: {
        paddingLeft: 12,
    },
    userNameText: {
        color: '#363F4B',
        fontSize: 15,
        lineHeight: 22,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    userDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    userDetailsText: {
        fontSize: 12,
        fontFamily: 'PlusJakartaSans-Medium',
        color: '#8B939D',
    },
    dotView: {
        width: 3, height: 3,
        borderRadius: 50,
        backgroundColor: '#8B939D',
        marginHorizontal: 6
    }
});

//make this component available to the app
export default ContactCard;
